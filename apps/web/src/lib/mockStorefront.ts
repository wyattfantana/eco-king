import type { Brand, Category, PaginationMeta, ProductFilters, StorefrontProduct } from '../hooks/useProducts';

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 20;

const categories: Category[] = [
  {
    id: 1,
    name: 'EV Equipment',
    slug: 'ev-equipment',
    description: 'Electric vehicle chargers and accessories for home and business',
    display_order: 1,
    is_active: true,
  },
  {
    id: 2,
    name: 'Eco Power',
    slug: 'eco-power',
    description: 'Solar panels, batteries, and renewable energy solutions',
    display_order: 2,
    is_active: true,
  },
  {
    id: 3,
    name: 'Smart Home',
    slug: 'smart-home',
    description: 'Energy monitoring, smart meters, and home automation',
    display_order: 3,
    is_active: true,
  },
  {
    id: 4,
    name: 'Heating & Cooling',
    slug: 'heating-cooling',
    description: 'Heat pumps, air conditioning, and climate control systems',
    display_order: 4,
    is_active: true,
  },
];

const brands: Brand[] = [
  {
    id: 1,
    name: 'Hypervolt',
    slug: 'hypervolt',
    logo_url: '/brands/hypervolt.svg',
    website_url: 'https://hypervolt.co.uk',
    display_order: 1,
    is_featured: true,
  },
  {
    id: 2,
    name: 'Ohme',
    slug: 'ohme',
    logo_url: '/brands/ohme.svg',
    website_url: 'https://ohme-ev.com',
    display_order: 2,
    is_featured: true,
  },
  {
    id: 3,
    name: 'Zappi',
    slug: 'zappi',
    logo_url: '/brands/zappi.svg',
    website_url: 'https://myenergi.com/product/zappi',
    display_order: 3,
    is_featured: true,
  },
  {
    id: 4,
    name: 'Tesla',
    slug: 'tesla',
    logo_url: '/brands/tesla.svg',
    website_url: 'https://tesla.com',
    display_order: 4,
    is_featured: true,
  },
  {
    id: 5,
    name: 'GivEnergy',
    slug: 'givenergy',
    logo_url: '/brands/givenergy.svg',
    website_url: 'https://givenergy.co.uk',
    display_order: 5,
    is_featured: true,
  },
  {
    id: 6,
    name: 'SolarEdge',
    slug: 'solaredge',
    logo_url: '/brands/solaredge.svg',
    website_url: 'https://solaredge.com',
    display_order: 6,
    is_featured: true,
  },
  {
    id: 7,
    name: 'Daikin',
    slug: 'daikin',
    logo_url: '/brands/daikin.svg',
    website_url: 'https://daikin.co.uk',
    display_order: 7,
    is_featured: true,
  },
  {
    id: 8,
    name: 'Vaillant',
    slug: 'vaillant',
    logo_url: '/brands/vaillant.svg',
    website_url: 'https://vaillant.co.uk',
    display_order: 8,
    is_featured: true,
  },
];

const baseProducts: Omit<StorefrontProduct, 'category' | 'brand' | 'created_at' | 'updated_at'>[] = [
  {
    id: 1,
    name: 'Hypervolt Home 3',
    slug: 'hypervolt-home-3',
    description: 'The Hypervolt Home 3 is a smart EV charger with 7.4kW charging capability, built-in load balancing, and solar integration. Features a sleek design with LED status indicators and comprehensive app control.',
    short_description: 'Smart 7.4kW home EV charger with solar integration',
    price_ex_vat: 499.17,
    vat_rate: 20,
    price_inc_vat: 599,
    compare_at_price: 699,
    stock_quantity: 50,
    stock_status: 'in_stock',
    category_id: 1,
    brand_id: 1,
    is_featured: true,
    is_new: true,
    warranty_years: 3,
    image_url: '/products/hypervolt-home-3.jpg',
    specifications: {
      'Power Output': '7.4kW',
      'Cable Length': '5m tethered',
      'Connectivity': 'WiFi + 4G',
      'Smart Features': 'Load balancing, Solar sync',
      'IP Rating': 'IP65',
    },
    is_active: true,
  },
  {
    id: 2,
    name: 'Ohme Home Pro',
    slug: 'ohme-home-pro',
    description: 'Ohme Home Pro offers intelligent charging that automatically finds the cheapest and greenest times to charge your EV. Compatible with all energy tariffs and featuring a compact, weather-resistant design.',
    short_description: 'Intelligent EV charger with smart tariff integration',
    price_ex_vat: 416.67,
    vat_rate: 20,
    price_inc_vat: 500,
    compare_at_price: undefined,
    stock_quantity: 35,
    stock_status: 'in_stock',
    category_id: 1,
    brand_id: 2,
    is_featured: true,
    is_new: false,
    warranty_years: 3,
    image_url: '/products/ohme-home-pro.jpg',
    specifications: {
      'Power Output': '7.4kW',
      'Cable Length': '5m or 7.5m',
      'Connectivity': 'WiFi + Cellular',
      'Smart Features': 'Tariff optimization, Schedule charging',
      'IP Rating': 'IP65',
    },
    is_active: true,
  },
  {
    id: 3,
    name: 'Zappi V2.1',
    slug: 'zappi-v2-1',
    description: 'The Zappi is a smart EV charger that can use 100% green energy from your solar PV or wind generation. Three charging modes: ECO, ECO+, and FAST for maximum flexibility.',
    short_description: 'Eco-smart charger with solar/wind integration',
    price_ex_vat: 707.5,
    vat_rate: 20,
    price_inc_vat: 849,
    compare_at_price: undefined,
    stock_quantity: 28,
    stock_status: 'in_stock',
    category_id: 1,
    brand_id: 3,
    is_featured: true,
    is_new: false,
    warranty_years: 3,
    image_url: '/products/zappi-v2.jpg',
    specifications: {
      'Power Output': '7kW (single phase) / 22kW (three phase)',
      'Cable Length': '6.5m tethered',
      'Charging Modes': 'ECO, ECO+, FAST',
      'Smart Features': 'Solar/wind diversion',
      'IP Rating': 'IP65',
    },
    is_active: true,
  },
  {
    id: 4,
    name: 'Tesla Wall Connector',
    slug: 'tesla-wall-connector',
    description: 'Official Tesla Wall Connector provides up to 44 miles of range per hour of charge. Sleek design with customizable power levels and WiFi connectivity for software updates.',
    short_description: 'Official Tesla home charging solution',
    price_ex_vat: 399.17,
    vat_rate: 20,
    price_inc_vat: 479,
    compare_at_price: 549,
    stock_quantity: 42,
    stock_status: 'in_stock',
    category_id: 1,
    brand_id: 4,
    is_featured: false,
    is_new: false,
    warranty_years: 4,
    image_url: '/products/tesla-wall-connector.jpg',
    specifications: {
      'Power Output': 'Up to 22kW',
      'Cable Length': '7.3m',
      'Connectivity': 'WiFi',
      'Compatible': 'All Tesla vehicles',
      'IP Rating': 'IP55',
    },
    is_active: true,
  },
  {
    id: 5,
    name: 'Hypervolt Home 2S',
    slug: 'hypervolt-home-2s',
    description: 'Entry-level smart charger from Hypervolt with essential features including scheduled charging and energy monitoring. Perfect for those new to EV ownership.',
    short_description: 'Affordable smart EV charger',
    price_ex_vat: 374.17,
    vat_rate: 20,
    price_inc_vat: 449,
    compare_at_price: undefined,
    stock_quantity: 60,
    stock_status: 'in_stock',
    category_id: 1,
    brand_id: 1,
    is_featured: false,
    is_new: false,
    warranty_years: 3,
    image_url: '/products/hypervolt-home-2s.jpg',
    specifications: {
      'Power Output': '7.4kW',
      'Cable Length': '5m tethered',
      'Connectivity': 'WiFi',
      'Smart Features': 'Basic scheduling',
      'IP Rating': 'IP65',
    },
    is_active: true,
  },
  {
    id: 6,
    name: 'GivEnergy 9.5kWh Battery',
    slug: 'givenergy-9-5kwh-battery',
    description: 'High-capacity home battery storage system with 9.5kWh usable capacity. Modular design allows stacking up to 3 units. Includes hybrid inverter for solar integration.',
    short_description: '9.5kWh home battery with hybrid inverter',
    price_ex_vat: 2916.67,
    vat_rate: 20,
    price_inc_vat: 3500,
    compare_at_price: 3999,
    stock_quantity: 15,
    stock_status: 'in_stock',
    category_id: 2,
    brand_id: 5,
    is_featured: true,
    is_new: true,
    warranty_years: 10,
    image_url: '/products/givenergy-battery.jpg',
    specifications: {
      Capacity: '9.5kWh',
      Inverter: '5kW Hybrid',
      Cycles: '6000+',
      Efficiency: '97.5%',
      Warranty: '10 years',
    },
    is_active: true,
  },
  {
    id: 7,
    name: 'GivEnergy All-in-One 13.5kWh',
    slug: 'givenergy-all-in-one-13-5kwh',
    description: 'Complete energy storage solution combining a 13.5kWh battery with integrated hybrid inverter. Perfect for larger homes looking for energy independence.',
    short_description: 'All-in-one 13.5kWh battery system',
    price_ex_vat: 4583.33,
    vat_rate: 20,
    price_inc_vat: 5500,
    compare_at_price: undefined,
    stock_quantity: 8,
    stock_status: 'in_stock',
    category_id: 2,
    brand_id: 5,
    is_featured: true,
    is_new: false,
    warranty_years: 10,
    image_url: '/products/givenergy-aio.jpg',
    specifications: {
      Capacity: '13.5kWh',
      Inverter: '6kW Hybrid',
      Cycles: '8000+',
      Efficiency: '97.8%',
      Warranty: '10 years',
    },
    is_active: true,
  },
  {
    id: 8,
    name: 'SolarEdge Home Hub Inverter',
    slug: 'solaredge-home-hub-inverter',
    description: 'Smart solar inverter with built-in EV charger integration and battery backup capability. Optimizes energy usage across your entire home.',
    short_description: 'Smart home energy hub inverter',
    price_ex_vat: 1666.67,
    vat_rate: 20,
    price_inc_vat: 2000,
    compare_at_price: undefined,
    stock_quantity: 20,
    stock_status: 'in_stock',
    category_id: 2,
    brand_id: 6,
    is_featured: false,
    is_new: true,
    warranty_years: 12,
    image_url: '/products/solaredge-hub.jpg',
    specifications: {
      Power: '5kW - 10kW options',
      Efficiency: '99.2%',
      Monitoring: 'Full home energy',
      'EV Ready': 'Yes',
      Backup: 'Optional battery',
    },
    is_active: true,
  },
  {
    id: 9,
    name: 'Tesla Powerwall 3',
    slug: 'tesla-powerwall-3',
    description: 'Next-generation home battery with 13.5kWh capacity and integrated inverter. Seamless whole-home backup with Storm Watch feature for weather-aware charging.',
    short_description: '13.5kWh integrated home battery',
    price_ex_vat: 5416.67,
    vat_rate: 20,
    price_inc_vat: 6500,
    compare_at_price: undefined,
    stock_quantity: 5,
    stock_status: 'low_stock',
    category_id: 2,
    brand_id: 4,
    is_featured: true,
    is_new: true,
    warranty_years: 10,
    image_url: '/products/powerwall-3.jpg',
    specifications: {
      Capacity: '13.5kWh',
      Power: '11.5kW continuous',
      Backup: 'Whole home',
      Features: 'Storm Watch, Time-based control',
      Warranty: '10 years',
    },
    is_active: true,
  },
  {
    id: 10,
    name: 'SolarEdge Power Optimizer',
    slug: 'solaredge-power-optimizer',
    description: 'Module-level power electronics that maximize energy harvest from each solar panel independently. Essential for installations with shading or complex roof layouts.',
    short_description: 'Per-panel solar power optimizer',
    price_ex_vat: 41.67,
    vat_rate: 20,
    price_inc_vat: 50,
    compare_at_price: undefined,
    stock_quantity: 200,
    stock_status: 'in_stock',
    category_id: 2,
    brand_id: 6,
    is_featured: false,
    is_new: false,
    warranty_years: 25,
    image_url: '/products/solaredge-optimizer.jpg',
    specifications: {
      'Max Input': '1000W',
      Efficiency: '99.5%',
      Monitoring: 'Panel-level',
      Compatible: 'All SolarEdge inverters',
      Warranty: '25 years',
    },
    is_active: true,
  },
  {
    id: 11,
    name: 'Myenergi Harvi',
    slug: 'myenergi-harvi',
    description: 'Wireless energy harvesting sensor that monitors your grid connection or solar generation. Works with Zappi and Eddi to optimize energy usage without complex wiring.',
    short_description: 'Wireless energy monitoring sensor',
    price_ex_vat: 74.17,
    vat_rate: 20,
    price_inc_vat: 89,
    compare_at_price: undefined,
    stock_quantity: 100,
    stock_status: 'in_stock',
    category_id: 3,
    brand_id: 3,
    is_featured: false,
    is_new: false,
    warranty_years: 3,
    image_url: '/products/myenergi-harvi.jpg',
    specifications: {
      Type: 'CT Clamp Sensor',
      Wireless: 'Yes - RF',
      Range: '100m',
      Compatible: 'Zappi, Eddi',
      Power: 'Self-harvesting',
    },
    is_active: true,
  },
  {
    id: 12,
    name: 'Myenergi Hub',
    slug: 'myenergi-hub',
    description: 'Central connectivity hub for all Myenergi devices. Enables remote monitoring, smart scheduling, and integration with the Myenergi app.',
    short_description: 'Smart hub for Myenergi ecosystem',
    price_ex_vat: 66.67,
    vat_rate: 20,
    price_inc_vat: 80,
    compare_at_price: undefined,
    stock_quantity: 75,
    stock_status: 'in_stock',
    category_id: 3,
    brand_id: 3,
    is_featured: false,
    is_new: false,
    warranty_years: 3,
    image_url: '/products/myenergi-hub.jpg',
    specifications: {
      Connectivity: 'WiFi + Ethernet',
      Devices: 'Up to 6',
      App: 'iOS/Android',
      Features: 'Remote control, Scheduling',
      Updates: 'OTA firmware',
    },
    is_active: true,
  },
  {
    id: 13,
    name: 'Hildebrand Glow Stick',
    slug: 'hildebrand-glow-stick',
    description: 'Smart meter CAD that connects directly to your SMETS2 smart meter to provide real-time energy data. Works with multiple smart home platforms.',
    short_description: 'Smart meter data bridge',
    price_ex_vat: 29.17,
    vat_rate: 20,
    price_inc_vat: 35,
    compare_at_price: undefined,
    stock_quantity: 150,
    stock_status: 'in_stock',
    category_id: 3,
    brand_id: undefined,
    is_featured: true,
    is_new: false,
    warranty_years: 2,
    image_url: '/products/glow-stick.jpg',
    specifications: {
      Compatibility: 'SMETS2 meters',
      Connectivity: 'WiFi',
      Data: 'Real-time',
      Integrations: 'Home Assistant, MQTT',
      Setup: 'Plug and play',
    },
    is_active: true,
  },
  {
    id: 14,
    name: 'Emporia Vue Gen 2',
    slug: 'emporia-vue-gen2',
    description: 'Whole-home energy monitor with 16 circuit-level sensors. Track individual appliance usage and identify energy waste with the intuitive app.',
    short_description: '16-circuit home energy monitor',
    price_ex_vat: 124.17,
    vat_rate: 20,
    price_inc_vat: 149,
    compare_at_price: 179,
    stock_quantity: 45,
    stock_status: 'in_stock',
    category_id: 3,
    brand_id: undefined,
    is_featured: true,
    is_new: true,
    warranty_years: 2,
    image_url: '/products/emporia-vue.jpg',
    specifications: {
      Circuits: '16 sensors included',
      'Update Rate': '1 second',
      App: 'iOS/Android',
      Features: 'Budget alerts, Solar tracking',
      Installation: 'DIY friendly',
    },
    is_active: true,
  },
  {
    id: 15,
    name: 'Ohme ePod',
    slug: 'ohme-epod',
    description: 'Portable smart charger that brings Ohme intelligence anywhere. Perfect for charging at locations without a home charger installed.',
    short_description: 'Portable smart EV charger',
    price_ex_vat: 333.33,
    vat_rate: 20,
    price_inc_vat: 400,
    compare_at_price: undefined,
    stock_quantity: 30,
    stock_status: 'in_stock',
    category_id: 3,
    brand_id: 2,
    is_featured: false,
    is_new: true,
    warranty_years: 2,
    image_url: '/products/ohme-epod.jpg',
    specifications: {
      Power: 'Up to 7kW',
      Socket: 'Type 2',
      Portable: 'Yes',
      'Smart Features': 'Tariff optimization',
      'App Control': 'Full',
    },
    is_active: true,
  },
  {
    id: 16,
    name: 'Daikin Altherma 3 8kW',
    slug: 'daikin-altherma-3-8kw',
    description: 'High-efficiency air source heat pump providing heating, cooling, and hot water. R-32 refrigerant for lower environmental impact with A+++ energy rating.',
    short_description: '8kW air source heat pump',
    price_ex_vat: 6666.67,
    vat_rate: 20,
    price_inc_vat: 8000,
    compare_at_price: 9500,
    stock_quantity: 8,
    stock_status: 'in_stock',
    category_id: 4,
    brand_id: 7,
    is_featured: true,
    is_new: false,
    warranty_years: 5,
    image_url: '/products/daikin-altherma.jpg',
    specifications: {
      Capacity: '8kW',
      COP: 'Up to 5.1',
      Refrigerant: 'R-32',
      Heating: 'Up to 65C water',
      Cooling: 'Yes',
      'Energy Rating': 'A+++',
    },
    is_active: true,
  },
  {
    id: 17,
    name: 'Vaillant aroTHERM plus 7kW',
    slug: 'vaillant-arotherm-plus-7kw',
    description: 'Premium air source heat pump with natural R290 refrigerant. Ultra-quiet operation with sound levels as low as 29dB. Ideal for suburban installations.',
    short_description: '7kW heat pump with natural refrigerant',
    price_ex_vat: 5833.33,
    vat_rate: 20,
    price_inc_vat: 7000,
    compare_at_price: undefined,
    stock_quantity: 6,
    stock_status: 'in_stock',
    category_id: 4,
    brand_id: 8,
    is_featured: true,
    is_new: true,
    warranty_years: 5,
    image_url: '/products/vaillant-arotherm.jpg',
    specifications: {
      Capacity: '7kW',
      COP: 'Up to 5.5',
      Refrigerant: 'R290 (Propane)',
      'Noise Level': '29-52dB',
      'Flow Temp': 'Up to 75C',
      'Energy Rating': 'A+++',
    },
    is_active: true,
  },
  {
    id: 18,
    name: 'Daikin FTXM25R Wall Unit',
    slug: 'daikin-ftxm25r-wall-unit',
    description: 'Stylish wall-mounted air conditioning unit with heating and cooling. Features 2-area intelligent eye sensor for optimized airflow and energy savings.',
    short_description: '2.5kW wall-mounted AC unit',
    price_ex_vat: 791.67,
    vat_rate: 20,
    price_inc_vat: 950,
    compare_at_price: undefined,
    stock_quantity: 25,
    stock_status: 'in_stock',
    category_id: 4,
    brand_id: 7,
    is_featured: false,
    is_new: false,
    warranty_years: 3,
    image_url: '/products/daikin-wall-unit.jpg',
    specifications: {
      Capacity: '2.5kW cooling / 3.2kW heating',
      SEER: '8.65',
      Noise: '19dB(A)',
      Features: 'Intelligent eye, Weekly timer',
      'Energy Rating': 'A+++',
    },
    is_active: true,
  },
  {
    id: 19,
    name: 'Myenergi Eddi',
    slug: 'myenergi-eddi',
    description: 'Solar power diverter that uses excess solar energy to heat your water tank. Works with any immersion heater and integrates with the Myenergi ecosystem.',
    short_description: 'Solar hot water diverter',
    price_ex_vat: 374.17,
    vat_rate: 20,
    price_inc_vat: 449,
    compare_at_price: undefined,
    stock_quantity: 35,
    stock_status: 'in_stock',
    category_id: 4,
    brand_id: 3,
    is_featured: true,
    is_new: false,
    warranty_years: 3,
    image_url: '/products/myenergi-eddi.jpg',
    specifications: {
      Power: 'Up to 3.68kW',
      Heaters: '1 or 2 zones',
      Control: 'Manual boost + timer',
      Solar: 'Automatic diversion',
      Grid: 'Optional off-peak boost',
    },
    is_active: true,
  },
  {
    id: 20,
    name: 'Mixergy 300L Smart Tank',
    slug: 'mixergy-300l-smart-tank',
    description: 'Revolutionary smart hot water tank with zone-by-zone heating. Heat only the water you need, when you need it. Perfect for heat pump and solar systems.',
    short_description: '300L smart hot water cylinder',
    price_ex_vat: 1916.67,
    vat_rate: 20,
    price_inc_vat: 2300,
    compare_at_price: 2699,
    stock_quantity: 10,
    stock_status: 'in_stock',
    category_id: 4,
    brand_id: undefined,
    is_featured: true,
    is_new: true,
    warranty_years: 10,
    image_url: '/products/mixergy-tank.jpg',
    specifications: {
      Capacity: '300L',
      Zones: '20 heating zones',
      Insulation: 'Premium foam',
      Control: 'App + learned patterns',
      Compatibility: 'Heat pumps, Solar, Grid',
    },
    is_active: true,
  },
];

const categoryById = new Map(categories.map((category) => [category.id, category]));
const brandById = new Map(brands.map((brand) => [brand.id, brand]));
const baseTimestamp = new Date('2025-01-02T09:00:00.000Z').getTime();

const products: StorefrontProduct[] = baseProducts.map((product, index) => {
  const createdAt = new Date(baseTimestamp + index * 60 * 60 * 1000).toISOString();
  const updatedAt = new Date(baseTimestamp + index * 60 * 60 * 1000).toISOString();

  return {
    ...product,
    category: product.category_id ? categoryById.get(product.category_id) : undefined,
    brand: product.brand_id ? brandById.get(product.brand_id) : undefined,
    created_at: createdAt,
    updated_at: updatedAt,
  };
});

function createPaginationMeta(page: number, limit: number, total: number): PaginationMeta {
  const totalPages = Math.ceil(total / limit);
  return {
    page,
    limit,
    total,
    totalPages,
    hasNext: page < totalPages,
    hasPrev: page > 1,
  };
}

function sortProducts(items: StorefrontProduct[], sort?: ProductFilters['sort']) {
  const nextSort = sort || 'newest';
  const sorted = [...items];

  switch (nextSort) {
    case 'price_asc':
      sorted.sort((a, b) => a.price_inc_vat - b.price_inc_vat);
      break;
    case 'price_desc':
      sorted.sort((a, b) => b.price_inc_vat - a.price_inc_vat);
      break;
    case 'name_asc':
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'name_desc':
      sorted.sort((a, b) => b.name.localeCompare(a.name));
      break;
    case 'newest':
    default:
      sorted.sort((a, b) => b.created_at.localeCompare(a.created_at));
      break;
  }

  return sorted;
}

export function getMockProducts(filters: ProductFilters = {}) {
  const page = filters.page || DEFAULT_PAGE;
  const limit = filters.limit || DEFAULT_LIMIT;
  let filtered = products.filter((product) => product.is_active);

  if (filters.category) {
    const category = categories.find((item) => item.slug === filters.category);
    filtered = category ? filtered.filter((product) => product.category_id === category.id) : [];
  }

  if (filters.brand) {
    const brand = brands.find((item) => item.slug === filters.brand);
    filtered = brand ? filtered.filter((product) => product.brand_id === brand.id) : [];
  }

  if (filters.min_price !== undefined) {
    filtered = filtered.filter((product) => product.price_inc_vat >= filters.min_price!);
  }

  if (filters.max_price !== undefined) {
    filtered = filtered.filter((product) => product.price_inc_vat <= filters.max_price!);
  }

  if (filters.in_stock) {
    filtered = filtered.filter((product) => product.stock_status !== 'out_of_stock');
  }

  const sorted = sortProducts(filtered, filters.sort);
  const start = (page - 1) * limit;
  const paged = sorted.slice(start, start + limit);

  return {
    data: paged,
    pagination: createPaginationMeta(page, limit, sorted.length),
  };
}

export function getMockFeaturedProducts(limit = 8) {
  const featured = products.filter((product) => product.is_active && product.is_featured);
  return { data: featured.slice(0, limit) };
}

export function getMockProduct(slug: string) {
  const product = products.find((item) => item.slug === slug && item.is_active);
  if (!product) {
    return null;
  }

  const related = products
    .filter((item) => item.is_active && item.category_id === product.category_id && item.id !== product.id)
    .sort((a, b) => Number(b.is_featured) - Number(a.is_featured))
    .slice(0, 3);

  return {
    data: product,
    related,
  };
}

export function getMockSearchResults(query: string, page = DEFAULT_PAGE, limit = DEFAULT_LIMIT) {
  const normalized = query.trim().toLowerCase();
  const filtered = products.filter((product) => {
    const haystack = `${product.name} ${product.description || ''} ${product.short_description || ''}`.toLowerCase();
    return product.is_active && haystack.includes(normalized);
  });
  const start = (page - 1) * limit;
  const paged = filtered.slice(start, start + limit);

  return {
    data: paged,
    pagination: createPaginationMeta(page, limit, filtered.length),
    query,
  };
}

export function getMockCategories() {
  const data = categories
    .filter((category) => category.is_active)
    .sort((a, b) => a.display_order - b.display_order || a.name.localeCompare(b.name))
    .map((category) => ({
      ...category,
      children: [],
    }));

  return { data };
}

export function getMockCategory(slug: string, page = DEFAULT_PAGE, limit = DEFAULT_LIMIT) {
  const category = categories.find((item) => item.slug === slug && item.is_active);
  if (!category) {
    return null;
  }

  const filtered = products.filter((product) => product.is_active && product.category_id === category.id);
  const start = (page - 1) * limit;
  const paged = filtered.slice(start, start + limit);

  return {
    data: {
      category,
      products: paged,
    },
    pagination: createPaginationMeta(page, limit, filtered.length),
  };
}

export function getMockBrands() {
  const data = [...brands].sort((a, b) => a.display_order - b.display_order || a.name.localeCompare(b.name));
  return { data };
}

export function getMockBrand(slug: string, page = DEFAULT_PAGE, limit = DEFAULT_LIMIT) {
  const brand = brands.find((item) => item.slug === slug);
  if (!brand) {
    return null;
  }

  const filtered = products.filter((product) => product.is_active && product.brand_id === brand.id);
  const start = (page - 1) * limit;
  const paged = filtered.slice(start, start + limit);

  return {
    data: {
      brand,
      products: paged,
    },
    pagination: createPaginationMeta(page, limit, filtered.length),
  };
}
