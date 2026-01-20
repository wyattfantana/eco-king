import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index, ManyToOne, JoinColumn } from 'typeorm';
import { Category } from './Category.js';
import { Brand } from './Brand.js';

export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock';

@Entity('storefront_products')
export class StorefrontProduct {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 255, nullable: false })
  name!: string;

  @Column({ type: 'varchar', length: 255, nullable: false, unique: true })
  @Index()
  slug!: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  short_description?: string;

  // Pricing
  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  price_ex_vat!: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 20.00 })
  vat_rate!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  price_inc_vat!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  compare_at_price?: number;

  // Stock
  @Column({ type: 'int', default: 0 })
  stock_quantity!: number;

  @Column({ type: 'varchar', length: 20, default: 'in_stock' })
  stock_status!: StockStatus;

  // Relationships
  @Column({ type: 'int', nullable: true })
  category_id?: number;

  @ManyToOne(() => Category, { nullable: true })
  @JoinColumn({ name: 'category_id' })
  category?: Category;

  @Column({ type: 'int', nullable: true })
  brand_id?: number;

  @ManyToOne(() => Brand, { nullable: true })
  @JoinColumn({ name: 'brand_id' })
  brand?: Brand;

  // Flags
  @Column({ type: 'boolean', default: false })
  is_featured!: boolean;

  @Column({ type: 'boolean', default: false })
  is_new!: boolean;

  // Product details
  @Column({ type: 'int', nullable: true })
  warranty_years?: number;

  @Column({ type: 'varchar', length: 500, nullable: true })
  image_url?: string;

  @Column({ type: 'jsonb', nullable: true })
  images?: string[];

  @Column({ type: 'jsonb', nullable: true })
  specifications?: Record<string, string>;

  @Column({ type: 'boolean', default: true })
  is_active!: boolean;

  @CreateDateColumn({ type: 'timestamp with time zone' })
  created_at!: Date;

  @UpdateDateColumn({ type: 'timestamp with time zone' })
  updated_at!: Date;
}
