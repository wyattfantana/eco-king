import { MigrationInterface, QueryRunner } from 'typeorm';

export class StorefrontSchema1737312000000 implements MigrationInterface {
  name = 'StorefrontSchema1737312000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Create categories table
    await queryRunner.query(`
      CREATE TABLE "categories" (
        "id" SERIAL PRIMARY KEY,
        "name" VARCHAR(255) NOT NULL,
        "slug" VARCHAR(255) NOT NULL UNIQUE,
        "description" TEXT,
        "parent_id" INTEGER,
        "image_url" VARCHAR(500),
        "display_order" INTEGER DEFAULT 0,
        "is_active" BOOLEAN DEFAULT true,
        "created_at" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
        "updated_at" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
        CONSTRAINT "FK_categories_parent" FOREIGN KEY ("parent_id") REFERENCES "categories"("id") ON DELETE SET NULL
      )
    `);
    await queryRunner.query(`CREATE INDEX "IDX_categories_slug" ON "categories" ("slug")`);
    await queryRunner.query(`CREATE INDEX "IDX_categories_parent_id" ON "categories" ("parent_id")`);

    // Create brands table
    await queryRunner.query(`
      CREATE TABLE "brands" (
        "id" SERIAL PRIMARY KEY,
        "name" VARCHAR(255) NOT NULL,
        "slug" VARCHAR(255) NOT NULL UNIQUE,
        "logo_url" VARCHAR(500),
        "website_url" VARCHAR(500),
        "display_order" INTEGER DEFAULT 0,
        "is_featured" BOOLEAN DEFAULT false,
        "created_at" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
        "updated_at" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
      )
    `);
    await queryRunner.query(`CREATE INDEX "IDX_brands_slug" ON "brands" ("slug")`);

    // Create storefront_products table
    await queryRunner.query(`
      CREATE TABLE "storefront_products" (
        "id" SERIAL PRIMARY KEY,
        "name" VARCHAR(255) NOT NULL,
        "slug" VARCHAR(255) NOT NULL UNIQUE,
        "description" TEXT,
        "short_description" VARCHAR(500),
        "price_ex_vat" DECIMAL(10,2) NOT NULL,
        "vat_rate" DECIMAL(5,2) DEFAULT 20.00,
        "price_inc_vat" DECIMAL(10,2) NOT NULL,
        "compare_at_price" DECIMAL(10,2),
        "stock_quantity" INTEGER DEFAULT 0,
        "stock_status" VARCHAR(20) DEFAULT 'in_stock',
        "category_id" INTEGER,
        "brand_id" INTEGER,
        "is_featured" BOOLEAN DEFAULT false,
        "is_new" BOOLEAN DEFAULT false,
        "warranty_years" INTEGER,
        "image_url" VARCHAR(500),
        "images" JSONB,
        "specifications" JSONB,
        "is_active" BOOLEAN DEFAULT true,
        "created_at" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
        "updated_at" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
        CONSTRAINT "FK_storefront_products_category" FOREIGN KEY ("category_id") REFERENCES "categories"("id") ON DELETE SET NULL,
        CONSTRAINT "FK_storefront_products_brand" FOREIGN KEY ("brand_id") REFERENCES "brands"("id") ON DELETE SET NULL
      )
    `);
    await queryRunner.query(`CREATE INDEX "IDX_storefront_products_slug" ON "storefront_products" ("slug")`);
    await queryRunner.query(`CREATE INDEX "IDX_storefront_products_category_id" ON "storefront_products" ("category_id")`);
    await queryRunner.query(`CREATE INDEX "IDX_storefront_products_brand_id" ON "storefront_products" ("brand_id")`);
    await queryRunner.query(`CREATE INDEX "IDX_storefront_products_is_featured" ON "storefront_products" ("is_featured")`);
    await queryRunner.query(`CREATE INDEX "IDX_storefront_products_is_active" ON "storefront_products" ("is_active")`);

    // Seed initial categories (EcoWizard-style)
    await queryRunner.query(`
      INSERT INTO "categories" ("name", "slug", "description", "display_order", "is_active") VALUES
      ('EV Equipment', 'ev-equipment', 'Electric vehicle chargers and accessories for home and business', 1, true),
      ('Eco Power', 'eco-power', 'Solar panels, batteries, and renewable energy solutions', 2, true),
      ('Smart Home', 'smart-home', 'Energy monitoring, smart meters, and home automation', 3, true),
      ('Heating & Cooling', 'heating-cooling', 'Heat pumps, air conditioning, and climate control systems', 4, true)
    `);

    // Seed initial brands
    await queryRunner.query(`
      INSERT INTO "brands" ("name", "slug", "logo_url", "website_url", "display_order", "is_featured") VALUES
      ('Hypervolt', 'hypervolt', '/brands/hypervolt.svg', 'https://hypervolt.co.uk', 1, true),
      ('Ohme', 'ohme', '/brands/ohme.svg', 'https://ohme-ev.com', 2, true),
      ('Zappi', 'zappi', '/brands/zappi.svg', 'https://myenergi.com/product/zappi', 3, true),
      ('Tesla', 'tesla', '/brands/tesla.svg', 'https://tesla.com', 4, true),
      ('GivEnergy', 'givenergy', '/brands/givenergy.svg', 'https://givenergy.co.uk', 5, true),
      ('SolarEdge', 'solaredge', '/brands/solaredge.svg', 'https://solaredge.com', 6, true),
      ('Daikin', 'daikin', '/brands/daikin.svg', 'https://daikin.co.uk', 7, true),
      ('Vaillant', 'vaillant', '/brands/vaillant.svg', 'https://vaillant.co.uk', 8, true)
    `);

    // Seed sample products
    await queryRunner.query(`
      INSERT INTO "storefront_products"
        ("name", "slug", "description", "short_description", "price_ex_vat", "vat_rate", "price_inc_vat", "compare_at_price", "stock_quantity", "stock_status", "category_id", "brand_id", "is_featured", "is_new", "warranty_years", "image_url", "specifications", "is_active")
      VALUES
      -- EV Equipment (category_id: 1)
      ('Hypervolt Home 3', 'hypervolt-home-3', 'The Hypervolt Home 3 is a smart EV charger with 7.4kW charging capability, built-in load balancing, and solar integration. Features a sleek design with LED status indicators and comprehensive app control.', 'Smart 7.4kW home EV charger with solar integration', 499.17, 20.00, 599.00, 699.00, 50, 'in_stock', 1, 1, true, true, 3, '/products/hypervolt-home-3.jpg', '{"Power Output": "7.4kW", "Cable Length": "5m tethered", "Connectivity": "WiFi + 4G", "Smart Features": "Load balancing, Solar sync", "IP Rating": "IP65"}', true),

      ('Ohme Home Pro', 'ohme-home-pro', 'Ohme Home Pro offers intelligent charging that automatically finds the cheapest and greenest times to charge your EV. Compatible with all energy tariffs and featuring a compact, weather-resistant design.', 'Intelligent EV charger with smart tariff integration', 416.67, 20.00, 500.00, null, 35, 'in_stock', 1, 2, true, false, 3, '/products/ohme-home-pro.jpg', '{"Power Output": "7.4kW", "Cable Length": "5m or 7.5m", "Connectivity": "WiFi + Cellular", "Smart Features": "Tariff optimization, Schedule charging", "IP Rating": "IP65"}', true),

      ('Zappi V2.1', 'zappi-v2-1', 'The Zappi is a smart EV charger that can use 100% green energy from your solar PV or wind generation. Three charging modes: ECO, ECO+, and FAST for maximum flexibility.', 'Eco-smart charger with solar/wind integration', 707.50, 20.00, 849.00, null, 28, 'in_stock', 1, 3, true, false, 3, '/products/zappi-v2.jpg', '{"Power Output": "7kW (single phase) / 22kW (three phase)", "Cable Length": "6.5m tethered", "Charging Modes": "ECO, ECO+, FAST", "Smart Features": "Solar/wind diversion", "IP Rating": "IP65"}', true),

      ('Tesla Wall Connector', 'tesla-wall-connector', 'Official Tesla Wall Connector provides up to 44 miles of range per hour of charge. Sleek design with customizable power levels and WiFi connectivity for software updates.', 'Official Tesla home charging solution', 399.17, 20.00, 479.00, 549.00, 42, 'in_stock', 1, 4, false, false, 4, '/products/tesla-wall-connector.jpg', '{"Power Output": "Up to 22kW", "Cable Length": "7.3m", "Connectivity": "WiFi", "Compatible": "All Tesla vehicles", "IP Rating": "IP55"}', true),

      ('Hypervolt Home 2S', 'hypervolt-home-2s', 'Entry-level smart charger from Hypervolt with essential features including scheduled charging and energy monitoring. Perfect for those new to EV ownership.', 'Affordable smart EV charger', 374.17, 20.00, 449.00, null, 60, 'in_stock', 1, 1, false, false, 3, '/products/hypervolt-home-2s.jpg', '{"Power Output": "7.4kW", "Cable Length": "5m tethered", "Connectivity": "WiFi", "Smart Features": "Basic scheduling", "IP Rating": "IP65"}', true),

      -- Eco Power (category_id: 2)
      ('GivEnergy 9.5kWh Battery', 'givenergy-9-5kwh-battery', 'High-capacity home battery storage system with 9.5kWh usable capacity. Modular design allows stacking up to 3 units. Includes hybrid inverter for solar integration.', '9.5kWh home battery with hybrid inverter', 2916.67, 20.00, 3500.00, 3999.00, 15, 'in_stock', 2, 5, true, true, 10, '/products/givenergy-battery.jpg', '{"Capacity": "9.5kWh", "Inverter": "5kW Hybrid", "Cycles": "6000+", "Efficiency": "97.5%", "Warranty": "10 years"}', true),

      ('GivEnergy All-in-One 13.5kWh', 'givenergy-all-in-one-13-5kwh', 'Complete energy storage solution combining a 13.5kWh battery with integrated hybrid inverter. Perfect for larger homes looking for energy independence.', 'All-in-one 13.5kWh battery system', 4583.33, 20.00, 5500.00, null, 8, 'in_stock', 2, 5, true, false, 10, '/products/givenergy-aio.jpg', '{"Capacity": "13.5kWh", "Inverter": "6kW Hybrid", "Cycles": "8000+", "Efficiency": "97.8%", "Warranty": "10 years"}', true),

      ('SolarEdge Home Hub Inverter', 'solaredge-home-hub-inverter', 'Smart solar inverter with built-in EV charger integration and battery backup capability. Optimizes energy usage across your entire home.', 'Smart home energy hub inverter', 1666.67, 20.00, 2000.00, null, 20, 'in_stock', 2, 6, false, true, 12, '/products/solaredge-hub.jpg', '{"Power": "5kW - 10kW options", "Efficiency": "99.2%", "Monitoring": "Full home energy", "EV Ready": "Yes", "Backup": "Optional battery"}', true),

      ('Tesla Powerwall 3', 'tesla-powerwall-3', 'Next-generation home battery with 13.5kWh capacity and integrated inverter. Seamless whole-home backup with Storm Watch feature for weather-aware charging.', '13.5kWh integrated home battery', 5416.67, 20.00, 6500.00, null, 5, 'low_stock', 2, 4, true, true, 10, '/products/powerwall-3.jpg', '{"Capacity": "13.5kWh", "Power": "11.5kW continuous", "Backup": "Whole home", "Features": "Storm Watch, Time-based control", "Warranty": "10 years"}', true),

      ('SolarEdge Power Optimizer', 'solaredge-power-optimizer', 'Module-level power electronics that maximize energy harvest from each solar panel independently. Essential for installations with shading or complex roof layouts.', 'Per-panel solar power optimizer', 41.67, 20.00, 50.00, null, 200, 'in_stock', 2, 6, false, false, 25, '/products/solaredge-optimizer.jpg', '{"Max Input": "1000W", "Efficiency": "99.5%", "Monitoring": "Panel-level", "Compatible": "All SolarEdge inverters", "Warranty": "25 years"}', true),

      -- Smart Home (category_id: 3)
      ('Myenergi Harvi', 'myenergi-harvi', 'Wireless energy harvesting sensor that monitors your grid connection or solar generation. Works with Zappi and Eddi to optimize energy usage without complex wiring.', 'Wireless energy monitoring sensor', 74.17, 20.00, 89.00, null, 100, 'in_stock', 3, 3, false, false, 3, '/products/myenergi-harvi.jpg', '{"Type": "CT Clamp Sensor", "Wireless": "Yes - RF", "Range": "100m", "Compatible": "Zappi, Eddi", "Power": "Self-harvesting"}', true),

      ('Myenergi Hub', 'myenergi-hub', 'Central connectivity hub for all Myenergi devices. Enables remote monitoring, smart scheduling, and integration with the Myenergi app.', 'Smart hub for Myenergi ecosystem', 66.67, 20.00, 80.00, null, 75, 'in_stock', 3, 3, false, false, 3, '/products/myenergi-hub.jpg', '{"Connectivity": "WiFi + Ethernet", "Devices": "Up to 6", "App": "iOS/Android", "Features": "Remote control, Scheduling", "Updates": "OTA firmware"}', true),

      ('Hildebrand Glow Stick', 'hildebrand-glow-stick', 'Smart meter CAD that connects directly to your SMETS2 smart meter to provide real-time energy data. Works with multiple smart home platforms.', 'Smart meter data bridge', 29.17, 20.00, 35.00, null, 150, 'in_stock', 3, null, true, false, 2, '/products/glow-stick.jpg', '{"Compatibility": "SMETS2 meters", "Connectivity": "WiFi", "Data": "Real-time", "Integrations": "Home Assistant, MQTT", "Setup": "Plug and play"}', true),

      ('Emporia Vue Gen 2', 'emporia-vue-gen2', 'Whole-home energy monitor with 16 circuit-level sensors. Track individual appliance usage and identify energy waste with the intuitive app.', '16-circuit home energy monitor', 124.17, 20.00, 149.00, 179.00, 45, 'in_stock', 3, null, true, true, 2, '/products/emporia-vue.jpg', '{"Circuits": "16 sensors included", "Update Rate": "1 second", "App": "iOS/Android", "Features": "Budget alerts, Solar tracking", "Installation": "DIY friendly"}', true),

      ('Ohme ePod', 'ohme-epod', 'Portable smart charger that brings Ohme intelligence anywhere. Perfect for charging at locations without a home charger installed.', 'Portable smart EV charger', 333.33, 20.00, 400.00, null, 30, 'in_stock', 3, 2, false, true, 2, '/products/ohme-epod.jpg', '{"Power": "Up to 7kW", "Socket": "Type 2", "Portable": "Yes", "Smart Features": "Tariff optimization", "App Control": "Full"}', true),

      -- Heating & Cooling (category_id: 4)
      ('Daikin Altherma 3 8kW', 'daikin-altherma-3-8kw', 'High-efficiency air source heat pump providing heating, cooling, and hot water. R-32 refrigerant for lower environmental impact with A+++ energy rating.', '8kW air source heat pump', 6666.67, 20.00, 8000.00, 9500.00, 8, 'in_stock', 4, 7, true, false, 5, '/products/daikin-altherma.jpg', '{"Capacity": "8kW", "COP": "Up to 5.1", "Refrigerant": "R-32", "Heating": "Up to 65°C water", "Cooling": "Yes", "Energy Rating": "A+++"}', true),

      ('Vaillant aroTHERM plus 7kW', 'vaillant-arotherm-plus-7kw', 'Premium air source heat pump with natural R290 refrigerant. Ultra-quiet operation with sound levels as low as 29dB. Ideal for suburban installations.', '7kW heat pump with natural refrigerant', 5833.33, 20.00, 7000.00, null, 6, 'in_stock', 4, 8, true, true, 5, '/products/vaillant-arotherm.jpg', '{"Capacity": "7kW", "COP": "Up to 5.5", "Refrigerant": "R290 (Propane)", "Noise Level": "29-52dB", "Flow Temp": "Up to 75°C", "Energy Rating": "A+++"}', true),

      ('Daikin FTXM25R Wall Unit', 'daikin-ftxm25r-wall-unit', 'Stylish wall-mounted air conditioning unit with heating and cooling. Features 2-area intelligent eye sensor for optimized airflow and energy savings.', '2.5kW wall-mounted AC unit', 791.67, 20.00, 950.00, null, 25, 'in_stock', 4, 7, false, false, 3, '/products/daikin-wall-unit.jpg', '{"Capacity": "2.5kW cooling / 3.2kW heating", "SEER": "8.65", "Noise": "19dB(A)", "Features": "Intelligent eye, Weekly timer", "Energy Rating": "A+++"}', true),

      ('Myenergi Eddi', 'myenergi-eddi', 'Solar power diverter that uses excess solar energy to heat your water tank. Works with any immersion heater and integrates with the Myenergi ecosystem.', 'Solar hot water diverter', 374.17, 20.00, 449.00, null, 35, 'in_stock', 4, 3, true, false, 3, '/products/myenergi-eddi.jpg', '{"Power": "Up to 3.68kW", "Heaters": "1 or 2 zones", "Control": "Manual boost + timer", "Solar": "Automatic diversion", "Grid": "Optional off-peak boost"}', true),

      ('Mixergy 300L Smart Tank', 'mixergy-300l-smart-tank', 'Revolutionary smart hot water tank with zone-by-zone heating. Heat only the water you need, when you need it. Perfect for heat pump and solar systems.', '300L smart hot water cylinder', 1916.67, 20.00, 2300.00, 2699.00, 10, 'in_stock', 4, null, true, true, 10, '/products/mixergy-tank.jpg', '{"Capacity": "300L", "Zones": "20 heating zones", "Insulation": "Premium foam", "Control": "App + learned patterns", "Compatibility": "Heat pumps, Solar, Grid"}', true)
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "storefront_products"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "brands"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "categories"`);
  }
}
