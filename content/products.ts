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
    name: "Vertical Lithium Battery",
    slug: "vertical",
    description:
      "Floor-standing vertical LiFePO4 battery systems for premium residential storage, backup power, and high-capacity solar applications.",
  },
  {
    name: "Wall Mounted Lithium Battery",
    slug: "wall-mounted",
    description:
      "Compact wall-mounted LiFePO4 batteries for residential solar storage, backup power, and space-saving installations.",
  },
  {
    name: "Rack Mounted Lithium Battery",
    slug: "rack-mounted",
    description:
      "Standard 19-inch rack-mounted lithium batteries for home storage, telecom backup, integrator projects, and cabinet-based systems.",
  },
  {
    name: "Stackable Lithium Battery",
    slug: "stackable",
    description:
      "Modular stackable battery systems designed for easy expansion, neat installation, and flexible residential energy storage.",
  },
  {
    name: "Horizontal Lithium Battery",
    slug: "horizontal",
    description:
      "Low-profile horizontal LiFePO4 batteries for floor-standing installations where stability, serviceability, and layered expansion are important.",
  },
  {
    name: "Energy Storage Cabinet",
    slug: "energy-storage-cabinet",
    description:
      "Commercial and industrial outdoor energy storage cabinets for peak shaving, backup power, solar integration, and microgrid projects.",
  },
];

export const inquiryProductModels = [
  "Vertical Lithium Battery - 10kWh",
  "Vertical Lithium Battery - 15kWh",
  "Wall Mounted Lithium Battery - 5kWh",
  "Wall Mounted Lithium Battery - 10kWh",
  "Rack Mounted Lithium Battery - 5kWh",
  "Rack Mounted Lithium Battery - 10kWh",
  "Stackable Lithium Battery - 10kWh",
  "Stackable Lithium Battery - 15kWh",
  "Horizontal Lithium Battery - 10kWh",
  "Horizontal Lithium Battery - 15kWh",
  "Energy Storage Cabinet - 112kWh",
  "Energy Storage Cabinet - 225kWh",
  "Not Sure / Need Recommendation",
];

export const products: Product[] = [
  {
    slug: "vertical-lithium-battery-10kwh",
    name: "YIMU-VL-10K",
    category: "Vertical Lithium Battery",
    categorySlug: "vertical",
    image: "/images/products/vertical-lithium-battery-front.png",
    voltage: "51.2V",
    capacity: "10.24 kWh",
    chemistry: "LiFePO4 (LFP)",
    cycleLife: "6000+ cycles @ 80% DoD",
    warranty: "10 Years",
    description:
      "A slim floor-standing vertical lithium battery designed for modern residential solar storage and dependable backup power.",
    features: [
      "Vertical floor-standing design for premium home projects",
      "Integrated smart BMS with multi-level protection",
      "Easy expansion for higher household energy demand",
      "Compatible with mainstream hybrid inverters",
      "Front-access operation and maintenance",
      "Long-life LiFePO4 cells with stable daily cycling",
    ],
    specs: [
      { label: "Nominal Voltage", value: "51.2V" },
      { label: "Nominal Capacity", value: "200Ah / 10.24kWh" },
      { label: "Chemistry", value: "LiFePO4 (LFP)" },
      { label: "Cycle Life", value: "6000+ cycles @ 80% DoD" },
      { label: "Installation", value: "Floor-standing vertical" },
      { label: "Dimensions", value: "620 x 260 x 980 mm" },
      { label: "Weight", value: "92 kg" },
      { label: "Communication", value: "CAN / RS485" },
    ],
    applications: ["Home Solar Storage", "Backup Power", "TOU Optimization"],
  },
  {
    slug: "vertical-lithium-battery-15kwh",
    name: "YIMU-VL-15K",
    category: "Vertical Lithium Battery",
    categorySlug: "vertical",
    image: "/images/products/vertical-lithium-battery-angle.png",
    voltage: "51.2V",
    capacity: "15.36 kWh",
    chemistry: "LiFePO4 (LFP)",
    cycleLife: "6000+ cycles @ 80% DoD",
    warranty: "10 Years",
    description:
      "A higher-capacity vertical lithium battery for villas, large homes, and users who need longer backup duration.",
    features: [
      "Large-capacity vertical cabinet form factor",
      "Supports parallel expansion for scalable storage",
      "Built-in BMS with real-time status monitoring",
      "Stable low-voltage platform for home ESS systems",
      "Neat indoor installation with minimal footprint",
      "Suitable for high-consumption residential sites",
    ],
    specs: [
      { label: "Nominal Voltage", value: "51.2V" },
      { label: "Nominal Capacity", value: "300Ah / 15.36kWh" },
      { label: "Chemistry", value: "LiFePO4 (LFP)" },
      { label: "Cycle Life", value: "6000+ cycles @ 80% DoD" },
      { label: "Installation", value: "Floor-standing vertical" },
      { label: "Dimensions", value: "680 x 300 x 1180 mm" },
      { label: "Weight", value: "128 kg" },
      { label: "Communication", value: "CAN / RS485 / WiFi" },
    ],
    applications: [
      "Residential ESS",
      "Backup Power",
      "TOU Optimization",
      "EV Charging Support",
    ],
  },
  {
    slug: "wall-mounted-lithium-battery-5kwh",
    name: "YIMU-WM-5K",
    category: "Wall Mounted Lithium Battery",
    categorySlug: "wall-mounted",
    image: "/images/products/wall-mounted.jpg",
    voltage: "51.2V",
    capacity: "5.12 kWh",
    chemistry: "LiFePO4 (LFP)",
    cycleLife: "6000+ cycles @ 80% DoD",
    warranty: "10 Years",
    description:
      "A compact wall mounted lithium battery for small home solar systems, essential backup loads, and distributors needing an easy-to-install model.",
    features: [
      "Compact wall-mounted design for tight spaces",
      "Wall bracket included for quick installation",
      "Built-in BMS with multiple protections",
      "IP65 rated for indoor or sheltered outdoor use",
      "CAN and RS485 communication support",
      "Parallel connection for capacity expansion",
    ],
    specs: [
      { label: "Nominal Voltage", value: "51.2V" },
      { label: "Nominal Capacity", value: "100Ah / 5.12kWh" },
      { label: "Chemistry", value: "LiFePO4 (LFP)" },
      { label: "Cycle Life", value: "6000+ cycles @ 80% DoD" },
      { label: "Dimensions", value: "650 x 420 x 120 mm" },
      { label: "Weight", value: "48 kg" },
      { label: "IP Rating", value: "IP65" },
      { label: "Communication", value: "CAN / RS485" },
    ],
    applications: ["Home Solar Storage", "Backup Power", "Small Off-Grid"],
  },
  {
    slug: "wall-mounted-lithium-battery-10kwh",
    name: "YIMU-WM-10K",
    category: "Wall Mounted Lithium Battery",
    categorySlug: "wall-mounted",
    image: "/images/products/wall-mounted.jpg",
    voltage: "51.2V",
    capacity: "10.24 kWh",
    chemistry: "LiFePO4 (LFP)",
    cycleLife: "6000+ cycles @ 80% DoD",
    warranty: "10 Years",
    description:
      "A high-density wall mounted lithium battery suited for medium residential solar storage and longer outage protection.",
    features: [
      "High energy density wall-mounted structure",
      "Slim residential appearance",
      "Intelligent BMS with balanced charging control",
      "IP65 enclosure for flexible installation",
      "Parallel expansion for larger systems",
      "Compatible with major inverter brands",
    ],
    specs: [
      { label: "Nominal Voltage", value: "51.2V" },
      { label: "Nominal Capacity", value: "200Ah / 10.24kWh" },
      { label: "Chemistry", value: "LiFePO4 (LFP)" },
      { label: "Cycle Life", value: "6000+ cycles @ 80% DoD" },
      { label: "Dimensions", value: "850 x 500 x 150 mm" },
      { label: "Weight", value: "85 kg" },
      { label: "IP Rating", value: "IP65" },
      { label: "Communication", value: "CAN / RS485" },
    ],
    applications: ["Home Solar Storage", "Backup Power", "TOU Optimization"],
  },
  {
    slug: "rack-mounted-lithium-battery-5kwh",
    name: "YIMU-RM-5K",
    category: "Rack Mounted Lithium Battery",
    categorySlug: "rack-mounted",
    image: "/images/products/rack-mounted.jpg",
    voltage: "51.2V",
    capacity: "5.12 kWh",
    chemistry: "LiFePO4 (LFP)",
    cycleLife: "6000+ cycles @ 80% DoD",
    warranty: "10 Years",
    description:
      "A standard 19-inch rack mounted lithium battery module for battery cabinets, telecom backup, and flexible integrator projects.",
    features: [
      "19-inch rack format for standard cabinets",
      "Front terminals for easy service access",
      "Stable low-voltage platform for modular systems",
      "Built-in BMS with CAN and RS485",
      "Easy parallel expansion in cabinet setups",
      "Suitable for residential and light commercial projects",
    ],
    specs: [
      { label: "Nominal Voltage", value: "51.2V" },
      { label: "Nominal Capacity", value: "100Ah / 5.12kWh" },
      { label: "Chemistry", value: "LiFePO4 (LFP)" },
      { label: "Cycle Life", value: "6000+ cycles @ 80% DoD" },
      { label: "Form Factor", value: "19-inch rack, 3U" },
      { label: "Weight", value: "45 kg" },
      { label: "IP Rating", value: "IP20" },
      { label: "Communication", value: "CAN / RS485" },
    ],
    applications: [
      "Battery Cabinet",
      "Telecom Backup",
      "Home Solar Storage",
      "Small Commercial",
    ],
  },
  {
    slug: "rack-mounted-lithium-battery-10kwh",
    name: "YIMU-RM-10K",
    category: "Rack Mounted Lithium Battery",
    categorySlug: "rack-mounted",
    image: "/images/products/rack-mounted.jpg",
    voltage: "51.2V",
    capacity: "10.24 kWh",
    chemistry: "LiFePO4 (LFP)",
    cycleLife: "6000+ cycles @ 80% DoD",
    warranty: "10 Years",
    description:
      "A higher-capacity rack mounted lithium battery built for integrators who need more storage within standard battery cabinet structures.",
    features: [
      "High-capacity rack module for cabinet projects",
      "Optimized for distributor and installer channels",
      "Scalable parallel architecture",
      "Reliable LiFePO4 chemistry for daily cycling",
      "BMS protection with system communication",
      "Cabinet-ready design for clean deployment",
    ],
    specs: [
      { label: "Nominal Voltage", value: "51.2V" },
      { label: "Nominal Capacity", value: "200Ah / 10.24kWh" },
      { label: "Chemistry", value: "LiFePO4 (LFP)" },
      { label: "Cycle Life", value: "6000+ cycles @ 80% DoD" },
      { label: "Form Factor", value: "19-inch rack, 5U" },
      { label: "Weight", value: "82 kg" },
      { label: "IP Rating", value: "IP20" },
      { label: "Communication", value: "CAN / RS485" },
    ],
    applications: ["ESS Cabinet", "Backup Power", "Solar Storage", "Integrator Projects"],
  },
  {
    slug: "stackable-lithium-battery-10kwh",
    name: "YIMU-ST-10K",
    category: "Stackable Lithium Battery",
    categorySlug: "stackable",
    image: "/images/products/stackable.jpg",
    voltage: "51.2V",
    capacity: "10.24 kWh",
    chemistry: "LiFePO4 (LFP)",
    cycleLife: "6000+ cycles @ 80% DoD",
    warranty: "10 Years",
    description:
      "A modular stackable lithium battery that balances easy installation, clean cable management, and practical expansion for residential ESS.",
    features: [
      "Tool-friendly stackable module structure",
      "Neat floor-standing installation with minimal wiring",
      "Modular expansion as household demand grows",
      "Built-in BMS with system-level protection",
      "Supports common inverter communication protocols",
      "Designed for premium residential projects",
    ],
    specs: [
      { label: "Nominal Voltage", value: "51.2V" },
      { label: "Nominal Capacity", value: "200Ah / 10.24kWh" },
      { label: "Chemistry", value: "LiFePO4 (LFP)" },
      { label: "Cycle Life", value: "6000+ cycles @ 80% DoD" },
      { label: "Module Structure", value: "Stackable low-voltage modules" },
      { label: "Weight", value: "96 kg" },
      { label: "IP Rating", value: "IP20" },
      { label: "Communication", value: "CAN / RS485" },
    ],
    applications: ["Home Solar Storage", "Backup Power", "Residential ESS"],
  },
  {
    slug: "stackable-lithium-battery-15kwh",
    name: "YIMU-ST-15K",
    category: "Stackable Lithium Battery",
    categorySlug: "stackable",
    image: "/images/products/stackable.jpg",
    voltage: "76.8V",
    capacity: "15.36 kWh",
    chemistry: "LiFePO4 (LFP)",
    cycleLife: "6000+ cycles @ 80% DoD",
    warranty: "10 Years",
    description:
      "An expandable stackable lithium battery for larger homes and installers who want a scalable battery platform with a premium appearance.",
    features: [
      "Scalable stackable architecture for larger homes",
      "Expandable capacity without replacing the full system",
      "Efficient footprint for indoor installation",
      "Integrated protection and communication control",
      "Stable daily charge and discharge performance",
      "Ideal for distributor and installer programs",
    ],
    specs: [
      { label: "Nominal Voltage", value: "76.8V" },
      { label: "Nominal Capacity", value: "200Ah / 15.36kWh" },
      { label: "Chemistry", value: "LiFePO4 (LFP)" },
      { label: "Cycle Life", value: "6000+ cycles @ 80% DoD" },
      { label: "Module Structure", value: "Expandable stackable modules" },
      { label: "Weight", value: "132 kg" },
      { label: "IP Rating", value: "IP20" },
      { label: "Communication", value: "CAN / RS485 / WiFi" },
    ],
    applications: ["Residential ESS", "Backup Power", "TOU Optimization", "Solar Self-Use"],
  },
  {
    slug: "horizontal-lithium-battery-10kwh",
    name: "YIMU-HL-10K",
    category: "Horizontal Lithium Battery",
    categorySlug: "horizontal",
    image: "/images/products/all-in-one.jpg",
    voltage: "51.2V",
    capacity: "10.24 kWh",
    chemistry: "LiFePO4 (LFP)",
    cycleLife: "6000+ cycles @ 80% DoD",
    warranty: "10 Years",
    description:
      "A horizontal lithium battery designed for low-profile floor placement, stable installation, and easy front-side maintenance access.",
    features: [
      "Horizontal floor-standing design with stable base",
      "Convenient front-access wiring and service",
      "Compact height for utility rooms and storage areas",
      "LiFePO4 cells for safe long-life operation",
      "Expandable for larger household systems",
      "Optimized for tidy indoor installations",
    ],
    specs: [
      { label: "Nominal Voltage", value: "51.2V" },
      { label: "Nominal Capacity", value: "200Ah / 10.24kWh" },
      { label: "Chemistry", value: "LiFePO4 (LFP)" },
      { label: "Cycle Life", value: "6000+ cycles @ 80% DoD" },
      { label: "Installation", value: "Floor-standing horizontal" },
      { label: "Dimensions", value: "780 x 520 x 320 mm" },
      { label: "Weight", value: "88 kg" },
      { label: "Communication", value: "CAN / RS485" },
    ],
    applications: ["Residential ESS", "Backup Power", "Solar Self-Consumption"],
  },
  {
    slug: "horizontal-lithium-battery-15kwh",
    name: "YIMU-HL-15K",
    category: "Horizontal Lithium Battery",
    categorySlug: "horizontal",
    image: "/images/products/all-in-one.jpg",
    voltage: "51.2V",
    capacity: "15.36 kWh",
    chemistry: "LiFePO4 (LFP)",
    cycleLife: "6000+ cycles @ 80% DoD",
    warranty: "10 Years",
    description:
      "A higher-capacity horizontal lithium battery for homes that need stable floor installation, longer backup time, and easy expansion.",
    features: [
      "Large-capacity horizontal cabinet structure",
      "Improved stability for floor-standing deployment",
      "Smart BMS with charge and discharge protection",
      "Flexible pairing with hybrid inverter systems",
      "Expandable configuration for higher storage demand",
      "Suitable for residential and light commercial backup",
    ],
    specs: [
      { label: "Nominal Voltage", value: "51.2V" },
      { label: "Nominal Capacity", value: "300Ah / 15.36kWh" },
      { label: "Chemistry", value: "LiFePO4 (LFP)" },
      { label: "Cycle Life", value: "6000+ cycles @ 80% DoD" },
      { label: "Installation", value: "Floor-standing horizontal" },
      { label: "Dimensions", value: "880 x 560 x 360 mm" },
      { label: "Weight", value: "122 kg" },
      { label: "Communication", value: "CAN / RS485 / WiFi" },
    ],
    applications: [
      "Home Solar Storage",
      "Backup Power",
      "TOU Optimization",
      "Hybrid ESS",
    ],
  },
  {
    slug: "energy-storage-cabinet-112kwh",
    name: "YIMU-ESC-112K",
    category: "Energy Storage Cabinet",
    categorySlug: "energy-storage-cabinet",
    image: "/images/products/dc-side.jpg",
    voltage: "716.8V",
    capacity: "112 kWh",
    chemistry: "LiFePO4 (LFP)",
    cycleLife: "6000+ cycles @ 80% DoD",
    warranty: "10 Years",
    description:
      "An outdoor energy storage cabinet for commercial solar projects, backup power, and peak shaving where dependable daily cycling is required.",
    features: [
      "Outdoor commercial energy storage cabinet design",
      "Integrated BMS and protection architecture",
      "Supports PCS, EMS, and solar integration",
      "Thermal management for stable outdoor operation",
      "Fast deployment for C&I energy projects",
      "Parallel cabinet expansion for higher capacity",
    ],
    specs: [
      { label: "System Voltage", value: "716.8V" },
      { label: "Total Capacity", value: "112 kWh" },
      { label: "Chemistry", value: "LiFePO4 (LFP)" },
      { label: "Cycle Life", value: "6000+ cycles @ 80% DoD" },
      { label: "Cooling", value: "Air cooling" },
      { label: "IP Rating", value: "IP54 / optional IP55" },
      { label: "Fire Protection", value: "Aerosol / optional gas system" },
      { label: "Communication", value: "CAN / RS485 / Ethernet" },
    ],
    applications: [
      "Commercial Solar",
      "Peak Shaving",
      "Backup Power",
      "Charging Station",
    ],
  },
  {
    slug: "energy-storage-cabinet-225kwh",
    name: "YIMU-ESC-225K",
    category: "Energy Storage Cabinet",
    categorySlug: "energy-storage-cabinet",
    image: "/images/products/bess.jpg",
    voltage: "768V / 1000V",
    capacity: "225 kWh",
    chemistry: "LiFePO4 (LFP)",
    cycleLife: "6000+ cycles @ 80% DoD",
    warranty: "10 Years",
    description:
      "A high-capacity outdoor energy storage cabinet engineered for industrial storage, microgrids, and demanding commercial applications.",
    features: [
      "High-capacity cabinet for C&I energy storage",
      "Integrated BMS, HVAC, and fire safety options",
      "Supports peak shaving and backup power strategies",
      "Designed for rapid project commissioning",
      "Expandable in parallel for larger systems",
      "Factory-tested before delivery",
    ],
    specs: [
      { label: "System Voltage", value: "768V / 1000V" },
      { label: "Total Capacity", value: "225 kWh" },
      { label: "Chemistry", value: "LiFePO4 (LFP)" },
      { label: "Cycle Life", value: "6000+ cycles @ 80% DoD" },
      { label: "Cooling", value: "Air cooling / optional liquid cooling" },
      { label: "IP Rating", value: "IP55" },
      { label: "Operating Temperature", value: "-20C to 55C" },
      { label: "Communication", value: "CAN / RS485 / Ethernet" },
    ],
    applications: [
      "Industrial Storage",
      "Microgrid",
      "Charging Infrastructure",
      "Peak Shaving",
    ],
  },
];

export function getProductsByCategory(slug: string): Product[] {
  return products.filter((product) => product.categorySlug === slug);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
