export interface Product {
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  image: string;
  voltage: string;
  capacity: string;
  chemistry: string;
  cycleLife: string;
  warranty: string;
  description: string;
  features: string[];
  specs: { label: string; value: string }[];
  applications: string[];
}

export interface ProductCategory {
  name: string;
  slug: string;
  description: string;
}

export const categories: ProductCategory[] = [
  {
    name: "Wall Mounted",
    slug: "wall-mounted",
    description: "Space-saving wall-mounted LiFePO4 batteries for home solar storage, 5-20kWh low voltage series.",
  },
  {
    name: "Stackable",
    slug: "stackable",
    description: "Modular stackable high-voltage battery systems, scalable from 15kWh to 30kWh+ for flexible home energy storage.",
  },
  {
    name: "Rack Mounted",
    slug: "rack-mounted",
    description: "Standard 19-inch rack-mounted lithium batteries, low & high voltage options from 5kWh to 200kWh.",
  },
  {
    name: "All In One",
    slug: "all-in-one",
    description: "Integrated hybrid inverter + battery energy storage systems for residential and commercial applications.",
  },
  {
    name: "DC Side",
    slug: "dc-side",
    description: "High-capacity DC-side commercial battery systems, 112kWh and 225kWh for industrial energy storage.",
  },
  {
    name: "BESS Container",
    slug: "bess",
    description: "Containerized battery energy storage systems, 500kW-1MW / 1-2MWh for utility-scale applications.",
  },
];

export const products: Product[] = [
  // Wall Mounted
  {
    slug: "wall-mounted-5kwh",
    name: "YIMU-WM-5K",
    category: "Wall Mounted",
    categorySlug: "wall-mounted",
    image: "/images/products/wall-mounted.jpg",
    voltage: "48V / 51.2V",
    capacity: "5.12 kWh",
    chemistry: "LiFePO4 (LFP)",
    cycleLife: "6000+ cycles @ 80% DoD",
    warranty: "10 Years",
    description: "Compact wall-mounted 5kWh LiFePO4 battery, perfect for small home solar systems. Easy installation with wall bracket included.",
    features: [
      "Ultra-slim design, only 120mm depth",
      "Wall bracket included for easy installation",
      "Built-in BMS with multiple protection",
      "IP65 rated for indoor/outdoor use",
      "CAN/RS485 communication",
      "Support parallel connection up to 16 units",
    ],
    specs: [
      { label: "Nominal Voltage", value: "51.2V" },
      { label: "Nominal Capacity", value: "100Ah / 5.12kWh" },
      { label: "Chemistry", value: "LiFePO4 (LFP)" },
      { label: "Cycle Life", value: "≥6000 cycles @ 80% DoD" },
      { label: "Dimensions", value: "650 × 420 × 120 mm" },
      { label: "Weight", value: "48 kg" },
      { label: "IP Rating", value: "IP65" },
      { label: "Communication", value: "CAN / RS485" },
    ],
    applications: ["Home Solar Storage", "Backup Power", "Small Off-Grid"],
  },
  {
    slug: "wall-mounted-10kwh",
    name: "YIMU-WM-10K",
    category: "Wall Mounted",
    categorySlug: "wall-mounted",
    image: "/images/products/wall-mounted.jpg",
    voltage: "48V / 51.2V",
    capacity: "10.24 kWh",
    chemistry: "LiFePO4 (LFP)",
    cycleLife: "6000+ cycles @ 80% DoD",
    warranty: "10 Years",
    description: "10kWh wall-mounted LiFePO4 battery for medium home solar storage. High energy density in a compact form factor.",
    features: [
      "High energy density design",
      "Wall bracket included for easy installation",
      "Built-in intelligent BMS",
      "IP65 rated",
      "CAN/RS485 communication",
      "Support parallel connection up to 16 units",
    ],
    specs: [
      { label: "Nominal Voltage", value: "51.2V" },
      { label: "Nominal Capacity", value: "200Ah / 10.24kWh" },
      { label: "Chemistry", value: "LiFePO4 (LFP)" },
      { label: "Cycle Life", value: "≥6000 cycles @ 80% DoD" },
      { label: "Dimensions", value: "850 × 500 × 150 mm" },
      { label: "Weight", value: "85 kg" },
      { label: "IP Rating", value: "IP65" },
      { label: "Communication", value: "CAN / RS485" },
    ],
    applications: ["Home Solar Storage", "Backup Power", "TOU Optimization"],
  },
  {
    slug: "wall-mounted-15kwh",
    name: "YIMU-WM-15K",
    category: "Wall Mounted",
    categorySlug: "wall-mounted",
    image: "/images/products/wall-mounted.jpg",
    voltage: "48V / 51.2V",
    capacity: "15.36 kWh",
    chemistry: "LiFePO4 (LFP)",
    cycleLife: "6000+ cycles @ 80% DoD",
    warranty: "10 Years",
    description: "15kWh wall-mounted battery, ideal for larger homes with higher energy consumption. Scalable to 240kWh+ with parallel connection.",
    features: [
      "Large capacity in compact design",
      "Modular parallel expansion",
      "Intelligent BMS with cell balancing",
      "IP65 rated for versatile installation",
      "Remote monitoring capable",
      "Support parallel connection up to 16 units",
    ],
    specs: [
      { label: "Nominal Voltage", value: "51.2V" },
      { label: "Nominal Capacity", value: "300Ah / 15.36kWh" },
      { label: "Chemistry", value: "LiFePO4 (LFP)" },
      { label: "Cycle Life", value: "≥6000 cycles @ 80% DoD" },
      { label: "Dimensions", value: "1000 × 550 × 180 mm" },
      { label: "Weight", value: "120 kg" },
      { label: "IP Rating", value: "IP65" },
      { label: "Communication", value: "CAN / RS485 / WiFi" },
    ],
    applications: ["Home Solar Storage", "Backup Power", "TOU Optimization", "EV Charging Support"],
  },
  // Stackable
  {
    slug: "stackable-hv-15kwh",
    name: "YIMU-ST-3S-HV",
    category: "Stackable",
    categorySlug: "stackable",
    image: "/images/products/stackable.jpg",
    voltage: "153.6V",
    capacity: "15.36 kWh",
    chemistry: "LiFePO4 (LFP)",
    cycleLife: "6000+ cycles @ 80% DoD",
    warranty: "10 Years",
    description: "High-voltage stackable battery system, 3 modules in series. Modular design allows easy capacity expansion.",
    features: [
      "High voltage design for better efficiency",
      "Stackable modular architecture",
      "Easy capacity expansion (add modules)",
      "Automatic module identification",
      "Integrated BMS per module + central control",
      "No cable clutter, plug-and-play stacking",
    ],
    specs: [
      { label: "Nominal Voltage", value: "153.6V" },
      { label: "Nominal Capacity", value: "100Ah / 15.36kWh" },
      { label: "Chemistry", value: "LiFePO4 (LFP)" },
      { label: "Cycle Life", value: "≥6000 cycles @ 80% DoD" },
      { label: "Module Qty", value: "3 modules" },
      { label: "Weight", value: "135 kg" },
      { label: "IP Rating", value: "IP20 (Indoor)" },
      { label: "Communication", value: "CAN / RS485" },
    ],
    applications: ["Home Solar Storage", "Small Commercial", "Backup Power"],
  },
  {
    slug: "stackable-hv-20kwh",
    name: "YIMU-ST-4S-HV",
    category: "Stackable",
    categorySlug: "stackable",
    image: "/images/products/stackable.jpg",
    voltage: "204.8V",
    capacity: "20.48 kWh",
    chemistry: "LiFePO4 (LFP)",
    cycleLife: "6000+ cycles @ 80% DoD",
    warranty: "10 Years",
    description: "High-voltage stackable battery, 4 modules. 20kWh base configuration, expandable to meet growing energy needs.",
    features: [
      "204.8V high voltage system",
      "4-module stackable design",
      "Hot-swappable module replacement",
      "Intelligent charge balancing",
      "LCD display for status monitoring",
      "Plug-and-play installation",
    ],
    specs: [
      { label: "Nominal Voltage", value: "204.8V" },
      { label: "Nominal Capacity", value: "100Ah / 20.48kWh" },
      { label: "Chemistry", value: "LiFePO4 (LFP)" },
      { label: "Cycle Life", value: "≥6000 cycles @ 80% DoD" },
      { label: "Module Qty", value: "4 modules" },
      { label: "Weight", value: "175 kg" },
      { label: "IP Rating", value: "IP20 (Indoor)" },
      { label: "Communication", value: "CAN / RS485 / WiFi" },
    ],
    applications: ["Home Solar Storage", "Small Commercial", "Backup Power", "EV Charging"],
  },
  // All In One
  {
    slug: "all-in-one-hybrid",
    name: "YIMU-AIO-HYBRID",
    category: "All In One",
    categorySlug: "all-in-one",
    image: "/images/products/all-in-one.jpg",
    voltage: "400V",
    capacity: "265 kWh",
    chemistry: "LiFePO4 (LFP)",
    cycleLife: "6000+ cycles @ 80% DoD",
    warranty: "10 Years",
    description: "Integrated all-in-one energy storage system with hybrid inverter. Plug-and-play solution for commercial solar storage.",
    features: [
      "All-in-one design: inverter + battery + EMS",
      "Hybrid solar + grid + generator input",
      "Seamless off-grid switching (<10ms)",
      "Remote monitoring via cloud platform",
      "Outdoor rated IP55 enclosure",
      "Scalable to multiple units",
    ],
    specs: [
      { label: "System Voltage", value: "400V" },
      { label: "Total Capacity", value: "265 kWh" },
      { label: "Inverter Power", value: "125 kW" },
      { label: "Chemistry", value: "LiFePO4 (LFP)" },
      { label: "Cycle Life", value: "≥6000 cycles" },
      { label: "Dimensions", value: "2200 × 1800 × 1200 mm" },
      { label: "IP Rating", value: "IP55" },
      { label: "Communication", value: "CAN / RS485 / Ethernet" },
    ],
    applications: ["Commercial Solar", "Micro-Grid", "Peak Shaving", "Backup Power"],
  },
];

export function getProductsByCategory(slug: string): Product[] {
  return products.filter((p) => p.categorySlug === slug);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
