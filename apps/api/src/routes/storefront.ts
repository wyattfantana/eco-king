import express from 'express';
import { AppDataSource } from '../data-source.js';
import { StorefrontProduct } from '../entities/StorefrontProduct.js';
import { Category } from '../entities/Category.js';
import { Brand } from '../entities/Brand.js';
import { ILike, In } from 'typeorm';
import { parsePaginationParams, createPaginationMeta } from '../types/pagination.js';

export const storefrontRouter = express.Router();

// GET /api/storefront/products - List products with filters
storefrontRouter.get('/products', async (req, res, next) => {
  try {
    const productRepo = AppDataSource.getRepository(StorefrontProduct);
    const { page, limit } = parsePaginationParams(req.query);
    const skip = (page - 1) * limit;

    // Build where clause
    const where: any = { is_active: true };

    // Category filter
    if (req.query.category) {
      const categoryRepo = AppDataSource.getRepository(Category);
      const category = await categoryRepo.findOne({
        where: { slug: req.query.category as string, is_active: true }
      });
      if (category) {
        where.category_id = category.id;
      }
    }

    // Brand filter
    if (req.query.brand) {
      const brandRepo = AppDataSource.getRepository(Brand);
      const brand = await brandRepo.findOne({
        where: { slug: req.query.brand as string }
      });
      if (brand) {
        where.brand_id = brand.id;
      }
    }

    // Price filters
    const queryBuilder = productRepo.createQueryBuilder('product')
      .leftJoinAndSelect('product.category', 'category')
      .leftJoinAndSelect('product.brand', 'brand')
      .where('product.is_active = :isActive', { isActive: true });

    if (where.category_id) {
      queryBuilder.andWhere('product.category_id = :categoryId', { categoryId: where.category_id });
    }
    if (where.brand_id) {
      queryBuilder.andWhere('product.brand_id = :brandId', { brandId: where.brand_id });
    }
    if (req.query.min_price) {
      queryBuilder.andWhere('product.price_inc_vat >= :minPrice', { minPrice: parseFloat(req.query.min_price as string) });
    }
    if (req.query.max_price) {
      queryBuilder.andWhere('product.price_inc_vat <= :maxPrice', { maxPrice: parseFloat(req.query.max_price as string) });
    }
    if (req.query.in_stock === 'true') {
      queryBuilder.andWhere('product.stock_status IN (:...statuses)', { statuses: ['in_stock', 'low_stock'] });
    }

    // Sorting
    const sort = req.query.sort as string || 'newest';
    switch (sort) {
      case 'price_asc':
        queryBuilder.orderBy('product.price_inc_vat', 'ASC');
        break;
      case 'price_desc':
        queryBuilder.orderBy('product.price_inc_vat', 'DESC');
        break;
      case 'name_asc':
        queryBuilder.orderBy('product.name', 'ASC');
        break;
      case 'name_desc':
        queryBuilder.orderBy('product.name', 'DESC');
        break;
      case 'newest':
      default:
        queryBuilder.orderBy('product.created_at', 'DESC');
    }

    const [products, total] = await queryBuilder
      .skip(skip)
      .take(limit)
      .getManyAndCount();

    res.json({
      data: products,
      pagination: createPaginationMeta(page, limit, total),
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/storefront/products/featured - Featured products for homepage
storefrontRouter.get('/products/featured', async (req, res, next) => {
  try {
    const productRepo = AppDataSource.getRepository(StorefrontProduct);
    const limit = Math.min(parseInt(req.query.limit as string) || 8, 20);

    const products = await productRepo.find({
      where: { is_active: true, is_featured: true },
      relations: ['category', 'brand'],
      order: { created_at: 'DESC' },
      take: limit,
    });

    res.json({ data: products });
  } catch (error) {
    next(error);
  }
});

// GET /api/storefront/products/:slug - Single product with full details
storefrontRouter.get('/products/:slug', async (req, res, next) => {
  try {
    const productRepo = AppDataSource.getRepository(StorefrontProduct);

    const product = await productRepo.findOne({
      where: { slug: req.params.slug, is_active: true },
      relations: ['category', 'brand'],
    });

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Get related products (same category, different product)
    const relatedProducts = await productRepo.find({
      where: {
        category_id: product.category_id,
        is_active: true,
      },
      relations: ['brand'],
      order: { is_featured: 'DESC', created_at: 'DESC' },
      take: 4,
    });

    res.json({
      data: product,
      related: relatedProducts.filter(p => p.id !== product.id).slice(0, 3),
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/storefront/categories - Category tree for navigation
storefrontRouter.get('/categories', async (req, res, next) => {
  try {
    const categoryRepo = AppDataSource.getRepository(Category);

    const categories = await categoryRepo.find({
      where: { is_active: true },
      order: { display_order: 'ASC', name: 'ASC' },
    });

    // Build tree structure
    const rootCategories = categories.filter(c => !c.parent_id);
    const categoriesWithChildren = rootCategories.map(parent => ({
      ...parent,
      children: categories.filter(c => c.parent_id === parent.id),
    }));

    res.json({ data: categoriesWithChildren });
  } catch (error) {
    next(error);
  }
});

// GET /api/storefront/categories/:slug - Category with its products
storefrontRouter.get('/categories/:slug', async (req, res, next) => {
  try {
    const categoryRepo = AppDataSource.getRepository(Category);
    const productRepo = AppDataSource.getRepository(StorefrontProduct);
    const { page, limit } = parsePaginationParams(req.query);
    const skip = (page - 1) * limit;

    const category = await categoryRepo.findOne({
      where: { slug: req.params.slug, is_active: true },
    });

    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }

    // Get products in this category
    const [products, total] = await productRepo.findAndCount({
      where: { category_id: category.id, is_active: true },
      relations: ['brand'],
      order: { is_featured: 'DESC', created_at: 'DESC' },
      skip,
      take: limit,
    });

    res.json({
      data: {
        category,
        products,
      },
      pagination: createPaginationMeta(page, limit, total),
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/storefront/brands - All brands
storefrontRouter.get('/brands', async (req, res, next) => {
  try {
    const brandRepo = AppDataSource.getRepository(Brand);

    const brands = await brandRepo.find({
      order: { display_order: 'ASC', name: 'ASC' },
    });

    res.json({ data: brands });
  } catch (error) {
    next(error);
  }
});

// GET /api/storefront/brands/:slug - Brand with its products
storefrontRouter.get('/brands/:slug', async (req, res, next) => {
  try {
    const brandRepo = AppDataSource.getRepository(Brand);
    const productRepo = AppDataSource.getRepository(StorefrontProduct);
    const { page, limit } = parsePaginationParams(req.query);
    const skip = (page - 1) * limit;

    const brand = await brandRepo.findOne({
      where: { slug: req.params.slug },
    });

    if (!brand) {
      return res.status(404).json({ error: 'Brand not found' });
    }

    // Get products from this brand
    const [products, total] = await productRepo.findAndCount({
      where: { brand_id: brand.id, is_active: true },
      relations: ['category'],
      order: { is_featured: 'DESC', created_at: 'DESC' },
      skip,
      take: limit,
    });

    res.json({
      data: {
        brand,
        products,
      },
      pagination: createPaginationMeta(page, limit, total),
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/storefront/search - Product search
storefrontRouter.get('/search', async (req, res, next) => {
  try {
    const q = req.query.q as string;
    if (!q || q.trim().length < 2) {
      return res.json({ data: [], pagination: createPaginationMeta(1, 20, 0) });
    }

    const productRepo = AppDataSource.getRepository(StorefrontProduct);
    const { page, limit } = parsePaginationParams(req.query);
    const skip = (page - 1) * limit;

    const searchTerm = `%${q.trim()}%`;

    const [products, total] = await productRepo
      .createQueryBuilder('product')
      .leftJoinAndSelect('product.category', 'category')
      .leftJoinAndSelect('product.brand', 'brand')
      .where('product.is_active = :isActive', { isActive: true })
      .andWhere(
        '(product.name ILIKE :search OR product.description ILIKE :search OR product.short_description ILIKE :search)',
        { search: searchTerm }
      )
      .orderBy('product.is_featured', 'DESC')
      .addOrderBy('product.name', 'ASC')
      .skip(skip)
      .take(limit)
      .getManyAndCount();

    res.json({
      data: products,
      pagination: createPaginationMeta(page, limit, total),
      query: q,
    });
  } catch (error) {
    next(error);
  }
});
