export interface BikeProduct {
  id: string;
  brand: string;
  name: string;
  tagline: string;
  parentCategory: 'electric-dirt-bikes' | 'electric-quads';
  category: 'adult-offroad' | 'road-legal' | 'kids-youth' | 'balance-bikes' | 'adult-quads' | 'youth-quads' | 'kids-quads' | 'utility-quads';
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  finance?: string;
  rating: number;
  reviewCount: number;
  topSpeed: string;
  range: string;
  motor: string;
  battery: string;
  weight: string;
  payloadCapacity: string;
  chargeTime: string;
  brakes: string;
  tires: string;
  frame: string;
  gears: string;
  image: string;
  galleryImages: string[];
  colors: {
    name: string;
    hex: string;
    bgClass: string;
  }[];
  badge?: string;
  description: string;
  highlights: string[];
  inStock: boolean;
}

export interface Accessory {
  id: string;
  name: string;
  category: 'safety' | 'power' | 'security' | 'storage' | 'tech' | 'parts';
  price: number;
  image: string;
  description: string;
  compatible: string;
}

export interface ShopCategoryItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  subcategories?: {
    id: string;
    name: string;
    slug: string;
  }[];
}

export const SHOP_PRIMARY_CATEGORIES = [
  {
    id: 'electric-dirt-bikes',
    name: 'Electric Dirt Bikes',
    slug: 'electric-dirt-bikes',
    description: 'High-performance adult off-road MX, road-legal dual-sport, and youth electric dirt bikes.',
    subcategories: [
      { id: 'adult-offroad', name: 'Adult Off-Road MX', slug: 'adult-offroad' },
      { id: 'road-legal', name: 'Road Legal Dual-Sport (L1e)', slug: 'road-legal' },
      { id: 'kids-youth', name: 'Kids & Youth Dirt Bikes', slug: 'kids-youth' },
      { id: 'balance-bikes', name: 'Electric Balance Bikes', slug: 'balance-bikes' },
    ]
  },
  {
    id: 'electric-quads',
    name: 'Electric Quads',
    slug: 'electric-quads',
    description: 'All-terrain 4-wheel electric ATVs, adult sport quads, youth models, and utility vehicles.',
    subcategories: [
      { id: 'adult-quads', name: 'Adult 4x4 & Sport Quads', slug: 'adult-quads' },
      { id: 'youth-quads', name: 'Youth Electric ATVs', slug: 'youth-quads' },
      { id: 'kids-quads', name: 'Kids Mini Quads (Ages 4-10)', slug: 'kids-quads' },
      { id: 'utility-quads', name: 'Utility & Farm Quads', slug: 'utility-quads' },
    ]
  },
  {
    id: 'brands',
    name: 'Brands',
    slug: 'brands',
    description: 'Shop genuine inventory from leading global electric motorcycle & quad manufacturers.',
    subcategories: [
      { id: 'Sur-Ron', name: 'Sur-Ron', slug: 'sur-ron' },
      { id: 'Talaria', name: 'Talaria', slug: 'talaria' },
      { id: 'Stark Varg', name: 'Stark Future', slug: 'stark-varg' },
      { id: 'KTM', name: 'KTM Freeride', slug: 'ktm' },
      { id: 'E Ride Pro', name: 'E Ride Pro', slug: 'e-ride-pro' },
      { id: 'RFN', name: 'RFN Racing', slug: 'rfn' },
      { id: 'Revvi', name: 'Revvi Bikes', slug: 'revvi' },
      { id: 'FunBikes', name: 'FunBikes', slug: 'funbikes' },
      { id: 'Razor', name: 'Razor Dirt', slug: 'razor' },
      { id: 'Eco-Rider', name: 'Eco-Rider', slug: 'eco-rider' },
      { id: 'Renegade', name: 'Renegade', slug: 'renegade' },
      { id: 'Torrot', name: 'Torrot EV', slug: 'torrot' },
    ]
  },
  {
    id: 'parts-accessories',
    name: 'Parts & Accessories',
    slug: 'parts-accessories',
    description: 'Factory replacement batteries, rapid chargers, protective riding gear, and tuning upgrades.',
    subcategories: [
      { id: 'power', name: 'Batteries & Fast Chargers', slug: 'power' },
      { id: 'parts', name: 'Sprockets, Chains & Pegs', slug: 'parts' },
      { id: 'safety', name: 'Helmets & Protective Gear', slug: 'safety' },
      { id: 'tech', name: 'Security & Tech Add-ons', slug: 'tech' },
    ]
  }
];

export const BIKE_PRODUCTS: BikeProduct[] = [
  // ==========================================
  // ELECTRIC DIRT BIKES: ADULT OFF-ROAD & ROAD LEGAL
  // ==========================================
  {
    id: "ultra-bee",
    brand: "Sur-Ron",
    name: "Ultra Bee MX 2025",
    tagline: "The Sur-Ron Ultra Bee MX 2025 is the do-it-all mid-weight electric dirt bike, delivering 11kW peak power, around 55mph and up to 50 miles of range.",
    parentCategory: "electric-dirt-bikes",
    category: "adult-offroad",
    categoryLabel: "Adult Off-Road MX",
    price: 4999,
    originalPrice: 5599,
    finance: "~£139/mo",
    rating: 4.7,
    reviewCount: 24,
    topSpeed: "55MPH",
    range: "50mi range",
    motor: "11kW High-Output PMSM Motor",
    battery: "Removable High-Drain 74V 55Ah Lithium Pack",
    weight: "85 kg",
    payloadCapacity: "130 kg (Adult)",
    chargeTime: "3.0 - 4.0 Hours",
    brakes: "Front & Rear 4-Piston Hydraulic Discs",
    tires: "19\" Front / 18\" Rear CST MX Knobbly Tyres",
    frame: "Forged Aluminium Alloy Semi-Double Cradle",
    gears: "Direct Belt-to-Chain Reduction / Multi-Mode Controller",
    image: "https://volttrail.org/images/product-ultra-bee.jpg",
    galleryImages: ["https://volttrail.org/images/product-ultra-bee.jpg"],
    colors: [
      { name: "Volt Green", hex: "#aaff00", bgClass: "bg-[#aaff00]" },
      { name: "White", hex: "#ffffff", bgClass: "bg-[#ffffff]" },
      { name: "Midnight Blue", hex: "#1a1a2e", bgClass: "bg-[#1a1a2e]" },
      { name: "Racing Red", hex: "#cc2200", bgClass: "bg-[#cc2200]" }
    ],
    badge: "New 2025/2026",
    description: "The Sur-Ron Ultra Bee MX 2025 is the do-it-all mid-weight electric dirt bike, delivering 11kW peak power, around 55mph and up to 50 miles of range. A favourite step-up for adult riders wanting full off-road capability.",
    highlights: [
      "11kW Peak Power with 440Nm Wheel Torque",
      "Full Intersect TR Suspension System",
      "Sur-Ron IoV Smart Connectivity & GPS App",
      "Full Warranty, Parts Support & Fast UK/US Dispatch"
    ],
    inStock: true
  },
  {
    id: "lbx",
    brand: "Sur-Ron",
    name: "Light Bee X (LBX)",
    tagline: "The Sur-Ron Light Bee X is the original, iconic electric dirt bike — lightweight, agile and endlessly customizable with 6kW of electric punch.",
    parentCategory: "electric-dirt-bikes",
    category: "adult-offroad",
    categoryLabel: "Adult Off-Road MX",
    price: 3699,
    originalPrice: 4143,
    finance: "~£103/mo",
    rating: 4.8,
    reviewCount: 41,
    topSpeed: "47MPH",
    range: "45-60 Miles",
    motor: "6kW High-Output PMSM Motor",
    battery: "60V 40Ah Panasonic Lithium-Ion Pack",
    weight: "50 kg",
    payloadCapacity: "100 kg",
    chargeTime: "2.5 - 3.5 Hours",
    brakes: "Hydraulic 4-Piston Discs (203mm Rotors)",
    tires: "19\" CST Off-Road Knobbly Tyres",
    frame: "Aerospace 6061 T4 & T6 Aluminium Alloy",
    gears: "Primary Belt & Heavy-Duty 420 Chain Drive",
    image: "https://volttrail.org/images/product-lbx.jpg",
    galleryImages: ["https://volttrail.org/images/product-lbx.jpg"],
    colors: [
      { name: "Volt Green", hex: "#aaff00", bgClass: "bg-[#aaff00]" },
      { name: "Black", hex: "#333333", bgClass: "bg-[#333333]" },
      { name: "Blue", hex: "#0088ff", bgClass: "bg-[#0088ff]" },
      { name: "Purple", hex: "#9900ee", bgClass: "bg-[#9900ee]" }
    ],
    badge: "Most Popular",
    description: "The Sur-Ron Light Bee X is the world's most recognized lightweight electric dirt bike. Weighing just 50kg with battery, it handles like a mountain bike with the punch of a 110cc petrol four-stroke.",
    highlights: [
      "6kW Peak Sine Wave Controller",
      "Instant 250Nm Rear Wheel Torque",
      "Fast 2.5-Hour Charge from Standard Socket",
      "Full UK Stock with Next-Day Dispatch Available"
    ],
    inStock: true
  },
  {
    id: "lbx-road",
    brand: "Sur-Ron",
    name: "Light Bee L1e – Road Legal",
    tagline: "The Sur-Ron Light Bee L1e is the road-legal (moped class) version of the Light Bee, adding mirrors, indicators and a license plate mount for road & trail riding.",
    parentCategory: "electric-dirt-bikes",
    category: "road-legal",
    categoryLabel: "Road Legal Dual-Sport (L1e)",
    price: 3899,
    originalPrice: 4367,
    finance: "~£108/mo",
    rating: 4.9,
    reviewCount: 58,
    topSpeed: "30MPH (47MPH Derestricted)",
    range: "45-60 Miles",
    motor: "6kW PMSM Sine Wave Motor",
    battery: "60V 38.5Ah Removable Lithium Pack",
    weight: "50 kg",
    payloadCapacity: "100 kg",
    chargeTime: "3.0 Hours",
    brakes: "Hydraulic 4-Piston Discs Front & Rear",
    tires: "19\" Dual-Sport Road Approved Tyres",
    frame: "Aerospace Forged Aluminium Frame",
    gears: "Direct Drive / Dual Mode (Eco / Sport)",
    image: "https://volttrail.org/images/product-lbx-road.jpg",
    galleryImages: ["https://volttrail.org/images/product-lbx-road.jpg"],
    colors: [
      { name: "Black", hex: "#333333", bgClass: "bg-[#333333]" },
      { name: "Green", hex: "#aaff00", bgClass: "bg-[#aaff00]" }
    ],
    badge: "Road Legal L1e",
    description: "The Sur-Ron Light Bee L1e is fully homologated for road use (moped class), ridden on a CBT or driving licence at 16+. Includes front LED projector headlamp, turn signals, horn, and dual mirrors.",
    highlights: [
      "Type Approved for UK & EU Road Use (L1e)",
      "Ridden on CBT or Car License (16+)",
      "Includes Full Road Homologation Kit",
      "Low Running Costs with 1p Per Mile Efficiency"
    ],
    inStock: true
  },
  {
    id: "storm-bee",
    brand: "Sur-Ron",
    name: "Storm Bee Enduro / MX",
    tagline: "The Sur-Ron Storm Bee is a full-size, 22.5kW electric enduro motorcycle with a 104V powertrain and massive torque for the most demanding terrain.",
    parentCategory: "electric-dirt-bikes",
    category: "adult-offroad",
    categoryLabel: "Adult Off-Road MX",
    price: 7499,
    originalPrice: 8399,
    finance: "~£208/mo",
    rating: 5,
    reviewCount: 75,
    topSpeed: "68MPH",
    range: "60-75 Miles",
    motor: "22.5kW High-Output Water/Air-Cooled PMSM",
    battery: "104V 55Ah High-Rate Lithium Battery",
    weight: "127 kg",
    payloadCapacity: "150 kg (Adult)",
    chargeTime: "3.5 - 4.5 Hours",
    brakes: "Oversized Front & Rear Hydraulic Multi-Piston Discs + ABS",
    tires: "21\" Front / 18\" Rear Competition Enduro Tyres",
    frame: "Aluminium Hydroformed Full-Cradle Perimeter Frame",
    gears: "Multi-Mode Controller with Reverse Gear & Traction Control",
    image: "https://volttrail.org/images/product-storm-bee.jpg",
    galleryImages: ["https://volttrail.org/images/product-storm-bee.jpg"],
    colors: [
      { name: "Volt Yellow", hex: "#ffee00", bgClass: "bg-[#ffee00]" },
      { name: "Black", hex: "#333333", bgClass: "bg-[#333333]" }
    ],
    badge: "Flagship 22.5kW",
    description: "The Sur-Ron Storm Bee is Sur-Ron's flagship full-size electric enduro motorcycle. Its 104V 22.5kW powertrain produces an astonishing 520Nm of wheel torque, easily competing with 250cc-450cc petrol bikes.",
    highlights: [
      "22.5kW Peak Power & 520Nm Wheel Torque",
      "Fast Reverse Gear & Multi-Level Traction Control",
      "Full Fast-Charger Included",
      "Full UK Warranty, Parts Support & Delivery"
    ],
    inStock: true
  },
  {
    id: "hyper-bee",
    brand: "Sur-Ron",
    name: "Hyper Bee 2025 (Youth)",
    tagline: "The Sur-Ron Hyper Bee is an all-new 2025 youth electric dirt bike, offering genuine Sur-Ron DNA, build quality and performance in a compact, accessible package.",
    parentCategory: "electric-dirt-bikes",
    category: "kids-youth",
    categoryLabel: "Kids & Youth Dirt Bike",
    price: 1899,
    originalPrice: 2127,
    finance: "~£53/mo",
    rating: 4.7,
    reviewCount: 92,
    topSpeed: "28MPH",
    range: "25-35 Miles",
    motor: "3kW High-Efficiency PMSM Motor",
    battery: "48V 24Ah Lithium-Ion Pack",
    weight: "32 kg",
    payloadCapacity: "70 kg",
    chargeTime: "2.0 - 3.0 Hours",
    brakes: "Front & Rear Hydraulic Disc Brakes",
    tires: "14\" Front / 12\" Rear MX Knobbly Tyres",
    frame: "High-Strength Alloy Composite Tube Frame",
    gears: "Direct Belt-to-Chain Drive with Dual Speed Modes",
    image: "https://volttrail.org/images/product-hyper-bee.jpg",
    galleryImages: ["https://volttrail.org/images/product-hyper-bee.jpg"],
    colors: [
      { name: "Volt Green", hex: "#aaff00", bgClass: "bg-[#aaff00]" },
      { name: "Black", hex: "#333333", bgClass: "bg-[#333333]" }
    ],
    badge: "New 2025/2026",
    description: "The Sur-Ron Hyper Bee brings Sur-Ron's race-winning engineering to younger riders aged 8-14. Features parental speed restrictor keys, lightweight alloy chassis, and quick-swap battery.",
    highlights: [
      "3kW Peak Motor with 2 Selectable Power Modes",
      "Parental Throttle Limiter for Safe Learning",
      "Ultra-Lightweight 32kg Total Weight",
      "Full 1-Year UK Warranty & Free Technical Support"
    ],
    inStock: true
  },
  {
    id: "talaria-sting-r",
    brand: "Talaria",
    name: "Sting R MX4 – Off Road",
    tagline: "The Talaria Sting R MX4 is an 8kW powerhouse with a gearbox transmission, delivering unmatched low-end torque and reliability.",
    parentCategory: "electric-dirt-bikes",
    category: "adult-offroad",
    categoryLabel: "Adult Off-Road MX",
    price: 3995,
    originalPrice: 4474,
    finance: "~£111/mo",
    rating: 4.8,
    reviewCount: 24,
    topSpeed: "53MPH",
    range: "53mi range",
    motor: "8kW High-Output PMSM Motor",
    battery: "60V 45Ah LG Lithium Pack",
    weight: "66 kg",
    payloadCapacity: "120 kg",
    chargeTime: "3.0 - 4.0 Hours",
    brakes: "Front & Rear 4-Piston Hydraulic Discs",
    tires: "19\" Front / 19\" Rear High-Traction Off-Road Tyres",
    frame: "Forged 6061 T6 Aluminium Alloy",
    gears: "Enclosed Oil-Bathed Gearbox Drive",
    image: "https://volttrail.org/images/product-talaria-sting-r.jpg",
    galleryImages: ["https://volttrail.org/images/product-talaria-sting-r.jpg"],
    colors: [
      { name: "Sting Gold", hex: "#d4af37", bgClass: "bg-[#d4af37]" },
      { name: "Black", hex: "#333333", bgClass: "bg-[#333333]" }
    ],
    badge: "In Stock UK",
    description: "The Talaria Sting R MX4 is renowned for its sealed oil-bathed gearbox instead of a primary belt, delivering 8kW of punch and 45Nm torque at the motor shaft.",
    highlights: [
      "8kW Peak Power with Sealed Gearbox Drive",
      "60V 45Ah LG 21700 Battery Pack",
      "Regenerative Braking on Deceleration",
      "Full UK Warranty, Parts Support & Fast Dispatch"
    ],
    inStock: true
  },
  {
    id: "talaria-sting-road",
    brand: "Talaria",
    name: "Sting L1e – Road Legal",
    tagline: "The Talaria Sting L1e is the road-legal (moped class) version of the Sting, delivering all the advantages of the gearbox drive on the street.",
    parentCategory: "electric-dirt-bikes",
    category: "road-legal",
    categoryLabel: "Road Legal Dual-Sport (L1e)",
    price: 4195,
    originalPrice: 4698,
    finance: "~£117/mo",
    rating: 4.9,
    reviewCount: 41,
    topSpeed: "30MPH (50MPH Derestricted)",
    range: "45-60 Miles",
    motor: "6kW PMSM Motor with Enclosed Gearbox",
    battery: "60V 38Ah LG Lithium Pack",
    weight: "66 kg",
    payloadCapacity: "120 kg",
    chargeTime: "3.0 Hours",
    brakes: "Hydraulic Multi-Piston Disc Brakes",
    tires: "19\" Dual-Sport Road Approved Tyres",
    frame: "Aerospace Forged Aluminium Frame",
    gears: "Oil-Bathed Gearbox Reduction",
    image: "https://volttrail.org/images/product-talaria-sting-road.jpg",
    galleryImages: ["https://volttrail.org/images/product-talaria-sting-road.jpg"],
    colors: [
      { name: "Amber", hex: "#ffaa00", bgClass: "bg-[#ffaa00]" },
      { name: "Black", hex: "#333333", bgClass: "bg-[#333333]" }
    ],
    badge: "Road Legal L1e",
    description: "The Talaria Sting L1e brings road legality to the popular Talaria platform. Approved for 16+ riders on a CBT or driving licence with mirrors, indicators, horn, and license plate holder.",
    highlights: [
      "Road Legal Homologated L1e Motorcycle",
      "Enclosed Sealed Gearbox (Zero Belt Snapping)",
      "TFT Multi-Functional Colour Display",
      "Full UK Support & Fast Delivery"
    ],
    inStock: true
  },
  {
    id: "talaria-mx5",
    brand: "Talaria",
    name: "Sting MX5 Pro – 72V 13.5kW",
    tagline: "The Talaria Sting MX5 Pro is a 72V, 13.5kW monster with 500Nm torque, 19in front / 16in rear wheels and upgraded suspension.",
    parentCategory: "electric-dirt-bikes",
    category: "adult-offroad",
    categoryLabel: "Adult Off-Road MX",
    price: 4995,
    originalPrice: 5594,
    finance: "~£139/mo",
    rating: 5,
    reviewCount: 58,
    topSpeed: "59MPH",
    range: "65mi range",
    motor: "13.5kW High-Output PMSM Motor",
    battery: "72V 40Ah High-Drain Lithium Pack",
    weight: "72 kg",
    payloadCapacity: "130 kg (Adult)",
    chargeTime: "3.0 - 4.0 Hours",
    brakes: "Upgraded Oversized 4-Piston Hydraulic Discs",
    tires: "19\" Front / 16\" Rear Heavy-Duty MX Tyres",
    frame: "Reinforced 6061 Forged Alloy Frame",
    gears: "Enclosed Oil-Bathed Gearbox Drive",
    image: "https://volttrail.org/images/product-talaria-mx5.jpg",
    galleryImages: ["https://volttrail.org/images/product-talaria-mx5.jpg"],
    colors: [
      { name: "Sting Gold", hex: "#d4af37", bgClass: "bg-[#d4af37]" },
      { name: "Black", hex: "#333333", bgClass: "bg-[#333333]" }
    ],
    badge: "New 2025/2026",
    description: "The Talaria Sting MX5 Pro is a massive upgrade over the MX4, featuring a 72V 13.5kW powertrain, 500Nm wheel torque, redesigned suspension and reinforced swingarm.",
    highlights: [
      "13.5kW Peak Power on 72V Architecture",
      "500Nm Instant Wheel Torque",
      "Heavy-Duty Adjustable Inverted Front Forks",
      "Full UK Warranty, Parts Support & Fast Dispatch"
    ],
    inStock: true
  },
  {
    id: "talaria-x3",
    brand: "Talaria",
    name: "Talaria X3 (XXX)",
    tagline: "The Talaria X3 (XXX) is an affordable, ultra-compact electric dirt bike for street, trail and stunt riding, with up to 5.5kW and 50 miles of range.",
    parentCategory: "electric-dirt-bikes",
    category: "adult-offroad",
    categoryLabel: "Adult Off-Road MX",
    price: 3195,
    originalPrice: 3578,
    finance: "~£89/mo",
    rating: 4.7,
    reviewCount: 75,
    topSpeed: "47MPH",
    range: "50mi range",
    motor: "5.5kW High-Output PMSM Motor",
    battery: "60V 40Ah LG Lithium Pack",
    weight: "58 kg",
    payloadCapacity: "100 kg",
    chargeTime: "2.5 - 3.5 Hours",
    brakes: "Hydraulic 4-Piston Discs",
    tires: "17\" Supermoto or 19\" Off-Road Tyres",
    frame: "Ultra-Compact Aluminium Alloy Frame",
    gears: "Direct Belt & Chain Hybrid Drive",
    image: "https://volttrail.org/images/product-talaria-x3.jpg",
    galleryImages: ["https://volttrail.org/images/product-talaria-x3.jpg"],
    colors: [
      { name: "Volt Green", hex: "#aaff00", bgClass: "bg-[#aaff00]" },
      { name: "Black", hex: "#333333", bgClass: "bg-[#333333]" }
    ],
    badge: "Best Value",
    description: "The Talaria X3 (XXX) is an ultra-compact, agile machine built for street cruising, urban commuting, and trail riding. Exceptional power-to-weight ratio.",
    highlights: [
      "5.5kW High-Output Motor",
      "Super Lightweight 58kg Curb Weight",
      "NFC Key Card Ignition Security",
      "Full UK Stock & Nationwide Delivery"
    ],
    inStock: true
  },
  {
    id: "talaria-komodo",
    brand: "Talaria",
    name: "Komodo TL6000",
    tagline: "The Talaria Komodo TL6000 is an upcoming full-size electric enduro bike from Talaria, with a high-voltage powertrain and competition-grade chassis.",
    parentCategory: "electric-dirt-bikes",
    category: "adult-offroad",
    categoryLabel: "Adult Off-Road MX",
    price: 6995,
    originalPrice: 7834,
    finance: "~£194/mo",
    rating: 4.8,
    reviewCount: 92,
    topSpeed: "65MPH",
    range: "60-70 Miles",
    motor: "18kW High-Output PMSM Motor",
    battery: "84V 45Ah High-Rate Lithium Battery",
    weight: "95 kg",
    payloadCapacity: "140 kg (Adult)",
    chargeTime: "3.0 - 4.0 Hours",
    brakes: "Front & Rear Competition Hydraulic Multi-Piston Discs",
    tires: "21\" Front / 18\" Rear Enduro Tyres",
    frame: "Aerospace Forged Aluminium & Hydroformed Alloy",
    gears: "Multi-Mode Torque Controller with Gearbox Drive",
    image: "https://volttrail.org/images/product-talaria-komodo.jpg",
    galleryImages: ["https://volttrail.org/images/product-talaria-komodo.jpg"],
    colors: [
      { name: "Amber", hex: "#ffaa00", bgClass: "bg-[#ffaa00]" },
      { name: "Black", hex: "#333333", bgClass: "bg-[#333333]" }
    ],
    badge: "Coming Soon / Pre-Order",
    description: "The Talaria Komodo TL6000 is Talaria's full-size challenger to the Sur-Ron Storm Bee and Stark Varg, boasting 18kW of power, 84V architecture and race suspension.",
    highlights: [
      "18kW High-Output Motor System",
      "Full-Size 21/18 Enduro Geometry",
      "Oil-Bathed Gearbox Reliability",
      "UK Parts Support & Factory Backing"
    ],
    inStock: true
  },
  {
    id: "stark-mx",
    brand: "Stark Varg",
    name: "Varg MX 1.2 (80HP)",
    tagline: "The Stark Varg MX 1.2 is the world's most powerful electric motocross bike, with up to 80HP, a 7.2kWh battery and KYB suspension.",
    parentCategory: "electric-dirt-bikes",
    category: "adult-offroad",
    categoryLabel: "Adult Off-Road MX",
    price: 10990,
    originalPrice: 12308,
    finance: "~£305/mo",
    rating: 4.9,
    reviewCount: 24,
    topSpeed: "70+ MPH",
    range: "Up to 6 Hours Trail / Full MX Moto",
    motor: "60kW (80HP) Carbon-Sleeve PMSM Motor",
    battery: "7.2kWh Magnesium Honeycomb Lithium Pack",
    weight: "110 kg",
    payloadCapacity: "150 kg (Adult)",
    chargeTime: "1.5 - 2.0 Hours (Fast Charger)",
    brakes: "Brembo Hydraulic Discs with Hand/Foot Rear Brake Option",
    tires: "Pirelli MX32 Mid Soft Competition Tyres",
    frame: "Carbon Fibre Tubular Backbone & Forged Aluminium Subframe",
    gears: "Direct Drive / 100+ Customisable Ride Modes via Waterproof Android Display",
    image: "https://volttrail.org/images/product-stark-mx.jpg",
    galleryImages: ["https://volttrail.org/images/product-stark-mx.jpg"],
    colors: [
      { name: "Stark Volt", hex: "#aaff00", bgClass: "bg-[#aaff00]" },
      { name: "Stark Red", hex: "#cc2200", bgClass: "bg-[#cc2200]" },
      { name: "Forest Grey", hex: "#444444", bgClass: "bg-[#444444]" }
    ],
    badge: "80HP Monster",
    description: "The Stark Varg MX 1.2 is the undisputed benchmark in electric motocross, offering 80HP, 938Nm of rear wheel torque, and customizable power curves from a 125cc 2-stroke to a 450cc 4-stroke.",
    highlights: [
      "80HP Peak Power & 938Nm Torque",
      "KYB Closed-Cartridge Suspension with 310mm Travel",
      "Waterproof Stark Android Flight Computer",
      "UK Authorised Dispatch with Full Setup"
    ],
    inStock: true
  },
  {
    id: "stark-ex",
    brand: "Stark Varg",
    name: "Varg EX – Road Legal Enduro",
    tagline: "The Stark Varg EX is the road-legal version of the Varg, adding UK road approval and an 18in rear wheel for enduro use, with up to 80HP of fully adjustable electric power.",
    parentCategory: "electric-dirt-bikes",
    category: "road-legal",
    categoryLabel: "Road Legal Dual-Sport (L1e)",
    price: 11290,
    originalPrice: 12645,
    finance: "~£314/mo",
    rating: 5,
    reviewCount: 41,
    topSpeed: "70+ MPH",
    range: "73mi range (Enduro & Street)",
    motor: "60kW (80HP) PMSM Motor",
    battery: "7.2kWh Integrated Magnesium Pack",
    weight: "112 kg",
    payloadCapacity: "150 kg (Adult)",
    chargeTime: "2.0 Hours",
    brakes: "Brembo High-Performance Hydraulic Discs",
    tires: "18\" Rear / 21\" Front Michelin Enduro Tyres",
    frame: "Carbon Fibre & Aerospace Alloy Frame",
    gears: "Direct Drive / Smartphone App Mapping",
    image: "https://volttrail.org/images/product-stark-ex.jpg",
    galleryImages: ["https://volttrail.org/images/product-stark-ex.jpg"],
    colors: [
      { name: "Stark Volt", hex: "#aaff00", bgClass: "bg-[#aaff00]" },
      { name: "Stealth Black", hex: "#222222", bgClass: "bg-[#222222]" }
    ],
    badge: "80HP Road Legal",
    description: "The Stark Varg EX is the ultimate road-legal dual-sport and enduro weapon, combining 80HP electric power with full street-legal road lighting and an 18in rear enduro rim.",
    highlights: [
      "Road-Legal Enduro Homologation",
      "80HP Adjustable Power & 73-Mile Range",
      "18in Rear Wheel for Maximum Traction",
      "Full UK Warranty, Parts Support & Fast Dispatch"
    ],
    inStock: true
  },
  {
    id: "ktm-sxe5",
    brand: "KTM",
    name: "SX-E 5 Youth MX",
    tagline: "The KTM SX-E 5 is an advanced all-electric youth motocross bike with 5kW peak power, a 907Wh battery and fully adjustable WP Xact suspension.",
    parentCategory: "electric-dirt-bikes",
    category: "kids-youth",
    categoryLabel: "Kids & Youth Dirt Bike",
    price: 4999,
    originalPrice: 5599,
    finance: "~£139/mo",
    rating: 4.7,
    reviewCount: 58,
    topSpeed: "25 MPH",
    range: "Up to 2 Hours Riding",
    motor: "5kW High-Output PMSM Motor",
    battery: "907Wh Lithium-Ion Pack",
    weight: "40 kg",
    payloadCapacity: "65 kg",
    chargeTime: "1.5 Hours",
    brakes: "Formula Hydraulic Disc Brakes",
    tires: "12\" Front / 10\" Rear Maxxis MX Tyres",
    frame: "Chromoly Steel Double-Cradle Frame",
    gears: "Direct Drive / 6 Selectable Ride Modes",
    image: "https://volttrail.org/images/product-ktm-sxe5.jpg",
    galleryImages: ["https://volttrail.org/images/product-ktm-sxe5.jpg"],
    colors: [
      { name: "KTM Factory Orange", hex: "#ff6600", bgClass: "bg-[#ff6600]" }
    ],
    badge: "KTM Ready to Race",
    description: "The KTM SX-E 5 is an authentic READY TO RACE youth electric motocross bike. Equipped with WP Xact air suspension and adjustable seat height, it grows with your junior racer.",
    highlights: [
      "5kW Peak Motor with 6 Ride Modes",
      "WP Xact 35mm Air Forks Suspension",
      "Adjustable Seat Height (615mm to 665mm)",
      "Official KTM UK Dealer Backing & Warranty"
    ],
    inStock: true
  },
  {
    id: "ktm-sxe3",
    brand: "KTM",
    name: "SX-E 3 Youth MX",
    tagline: "The KTM SX-E 3 is the ideal electric mini-crosser for thrill-seeking juniors, with a 3.8kW motor and 648Wh battery.",
    parentCategory: "electric-dirt-bikes",
    category: "kids-youth",
    categoryLabel: "Kids & Youth Dirt Bike",
    price: 4399,
    originalPrice: 4927,
    finance: "~£122/mo",
    rating: 4.8,
    reviewCount: 75,
    topSpeed: "20 MPH",
    range: "Up to 2 Hours Riding",
    motor: "3.8kW PMSM Motor",
    battery: "648Wh Lithium-Ion Pack",
    weight: "39 kg",
    payloadCapacity: "60 kg",
    chargeTime: "1.5 Hours",
    brakes: "Front & Rear Hydraulic Discs",
    tires: "10\" Front & Rear Knobbly Tyres",
    frame: "High-Strength Steel Frame",
    gears: "Direct Drive / 6 Ride Modes",
    image: "https://volttrail.org/images/product-ktm-sxe3.jpg",
    galleryImages: ["https://volttrail.org/images/product-ktm-sxe3.jpg"],
    colors: [
      { name: "KTM Orange", hex: "#ff6600", bgClass: "bg-[#ff6600]" }
    ],
    badge: "Junior MX",
    description: "The KTM SX-E 3 is the ideal step up from a balance bike for junior racers aged 4-8. Delivers smooth, predictable electric power with zero exhaust fumes or burning parts.",
    highlights: [
      "3.8kW Electric Powertrain",
      "Non-Roll-Over Safety Tether Lanyard",
      "WP Suspension Package",
      "Full UK Stock & Nationwide Delivery"
    ],
    inStock: true
  },
  {
    id: "ktm-sxe2",
    brand: "KTM",
    name: "SX-E 2 Beginner",
    tagline: "The KTM SX-E 2 bridges the gap between a balance bike and the SX-E 3 on 10in wheels with adjustable ergonomics.",
    parentCategory: "electric-dirt-bikes",
    category: "kids-youth",
    categoryLabel: "Kids & Youth Dirt Bike",
    price: 3799,
    originalPrice: 4255,
    finance: "~£106/mo",
    rating: 4.9,
    reviewCount: 92,
    topSpeed: "15 MPH",
    range: "Up to 100 Minutes",
    motor: "1.8kW Hub Motor with Clean Enclosed Drive",
    battery: "Power-Tool Style Removable Li-Ion Pack",
    weight: "29 kg",
    payloadCapacity: "50 kg",
    chargeTime: "60 Minutes",
    brakes: "Mechanical Disc Brakes Front & Rear",
    tires: "10\" HP Off-Road Tyres",
    frame: "Aluminium Extrusion Frame",
    gears: "3 Power Modes with Multi-Function Display",
    image: "https://volttrail.org/images/product-ktm-sxe2.jpg",
    galleryImages: ["https://volttrail.org/images/product-ktm-sxe2.jpg"],
    colors: [
      { name: "KTM Orange", hex: "#ff6600", bgClass: "bg-[#ff6600]" }
    ],
    badge: "Ages 3-6",
    description: "The KTM SX-E 2 is the premier entry-level electric motorcycle for the youngest riders. Low seat height, lightweight aluminium chassis, and parent-controlled speed limiters.",
    highlights: [
      "1.8kW Maintenance-Free Hub Motor",
      "Quick-Swap Battery Compatible with Standard KTM Charger",
      "Adjustable Ergonomics for Growing Kids",
      "Safe & Silent Backyard Riding"
    ],
    inStock: true
  },
  {
    id: "eride-ss",
    brand: "E Ride Pro",
    name: "SS 2.0 (19in) – 72V 12kW",
    tagline: "The E Ride Pro SS 2.0 is a high-value 72V electric dirt bike with 12kW peak power and around 56mph top speed.",
    parentCategory: "electric-dirt-bikes",
    category: "adult-offroad",
    categoryLabel: "Adult Off-Road MX",
    price: 4300,
    originalPrice: 4816,
    finance: "~£120/mo",
    rating: 5,
    reviewCount: 24,
    topSpeed: "56MPH",
    range: "50mi range",
    motor: "12kW High-Output PMSM Motor",
    battery: "72V 40Ah Samsung Lithium-Ion Pack",
    weight: "62 kg",
    payloadCapacity: "130 kg (Adult)",
    chargeTime: "3.0 Hours",
    brakes: "Hydraulic 4-Piston Brakes with Regenerative Assist",
    tires: "19\" Front & Rear Off-Road Knobbly Tyres",
    frame: "Reinforced Aerospace Forged Aluminium Frame",
    gears: "Direct Belt-to-Chain Drive with Sport Mode",
    image: "https://volttrail.org/images/product-eride-ss.jpg",
    galleryImages: ["https://volttrail.org/images/product-eride-ss.jpg"],
    colors: [
      { name: "E-Green", hex: "#aaff00", bgClass: "bg-[#aaff00]" },
      { name: "Stealth Black", hex: "#333333", bgClass: "bg-[#333333]" }
    ],
    badge: "Best 72V Value",
    description: "The E Ride Pro SS 2.0 has taken the electric dirt bike world by storm, delivering 72V power out of the box with a massive 12kW motor and 56mph top speed.",
    highlights: [
      "72V 40Ah Samsung High-Drain Cells",
      "12kW Peak Motor with Instant Throttle Response",
      "Adjustable High-Travel FastAce Suspension",
      "Full UK Stock & Nationwide Delivery"
    ],
    inStock: true
  },
  {
    id: "eride-s",
    brand: "E Ride Pro",
    name: "S (17in) – 72V 6kW",
    tagline: "The E Ride Pro S is the 17in, 72V 6kW model in the E Ride Pro range — a more compact, accessible off-road electric dirt bike.",
    parentCategory: "electric-dirt-bikes",
    category: "adult-offroad",
    categoryLabel: "Adult Off-Road MX",
    price: 3500,
    originalPrice: 3920,
    finance: "~£97/mo",
    rating: 4.7,
    reviewCount: 41,
    topSpeed: "45MPH",
    range: "45-60 Miles",
    motor: "6kW High-Output PMSM Motor",
    battery: "72V 30Ah Lithium-Ion Pack",
    weight: "57 kg",
    payloadCapacity: "110 kg",
    chargeTime: "2.5 Hours",
    brakes: "Front & Rear Hydraulic Multi-Piston Discs",
    tires: "17\" Off-Road MX Tyres",
    frame: "Aerospace Forged Aluminium & Hydroformed Alloy",
    gears: "Direct Drive / Multi-Mode Controller",
    image: "https://volttrail.org/images/product-eride-s.jpg",
    galleryImages: ["https://volttrail.org/images/product-eride-s.jpg"],
    colors: [
      { name: "Green", hex: "#aaff00", bgClass: "bg-[#aaff00]" },
      { name: "Black", hex: "#333333", bgClass: "bg-[#333333]" }
    ],
    badge: "In Stock UK",
    description: "The E Ride Pro S combines a nimble 17in wheel setup with a 72V powertrain for riders seeking high voltage performance in a lighter, lower seat-height platform.",
    highlights: [
      "72V High-Voltage Battery System",
      "Compact 17in Wheel Geometry for Agility",
      "Low Seat Height Ideal for Trail Riders",
      "UK Parts Support & Fast Dispatch"
    ],
    inStock: true
  },
  {
    id: "rfn-ares-rally",
    brand: "RFN",
    name: "Ares Rally Pro (Convertible)",
    tagline: "The RFN Ares Rally is an award-winning adult off-road electric dirt bike with a 5kW motor, long range and tool-free convertible seat design.",
    parentCategory: "electric-dirt-bikes",
    category: "adult-offroad",
    categoryLabel: "Adult Off-Road MX",
    price: 3995,
    originalPrice: 4474,
    finance: "~£111/mo",
    rating: 4.8,
    reviewCount: 58,
    topSpeed: "50+ MPH",
    range: "87mi range (140km)",
    motor: "5kW Direct Drive PMSM Motor",
    battery: "74V 35Ah High-Energy Lithium Pack",
    weight: "68 kg",
    payloadCapacity: "130 kg (Adult)",
    chargeTime: "3.0 Hours",
    brakes: "Heavy-Duty Hydraulic Discs with 200mm Suspension Travel",
    tires: "19\" Front / 18\" Rear Enduro Knobbly Tyres",
    frame: "Aerospace 6082 Aluminium Frame",
    gears: "Direct Drive / Multi-Mode Torque Controller",
    image: "https://volttrail.org/images/product-rfn-ares-rally.jpg",
    galleryImages: ["https://volttrail.org/images/product-rfn-ares-rally.jpg"],
    colors: [
      { name: "Racing Red", hex: "#cc2200", bgClass: "bg-[#cc2200]" },
      { name: "Matte Black", hex: "#333333", bgClass: "bg-[#333333]" }
    ],
    badge: "Award Winner",
    description: "The RFN Ares Rally features a patented convertible design allowing tool-free conversion between a standard enduro seat and a low trials seat in seconds.",
    highlights: [
      "Convertible Trials & Enduro Seating System",
      "74V High-Energy Lithium Pack with 87-Mile Range",
      "200mm Front & Rear Suspension Travel",
      "Full UK Warranty, Parts Support & Fast Dispatch"
    ],
    inStock: true
  },
  {
    id: "rfn-ares-rally-pro",
    brand: "RFN",
    name: "Ares Rally Pro – 72V 12.5kW",
    tagline: "The RFN Ares Rally Pro is the race-focused version of the Ares Rally, with a 72V 12.5kW system built for extreme off-road performance.",
    parentCategory: "electric-dirt-bikes",
    category: "adult-offroad",
    categoryLabel: "Adult Off-Road MX",
    price: 4995,
    originalPrice: 5594,
    finance: "~£139/mo",
    rating: 4.9,
    reviewCount: 75,
    topSpeed: "56MPH",
    range: "60mi range",
    motor: "12.5kW High-Output PMSM Motor",
    battery: "72V 42Ah Lithium-Ion Pack",
    weight: "70 kg",
    payloadCapacity: "130 kg (Adult)",
    chargeTime: "3.0 Hours",
    brakes: "Competition 4-Piston Hydraulic Discs",
    tires: "19\" Front / 18\" Rear Competition Off-Road Tyres",
    frame: "Aerospace Forged Aluminium & Hydroformed Alloy",
    gears: "Direct Drive / Multi-Mode Torque Controller",
    image: "https://volttrail.org/images/product-rfn-ares-rally-pro.jpg",
    galleryImages: ["https://volttrail.org/images/product-rfn-ares-rally-pro.jpg"],
    colors: [
      { name: "Racing Red", hex: "#cc2200", bgClass: "bg-[#cc2200]" },
      { name: "Black", hex: "#333333", bgClass: "bg-[#333333]" }
    ],
    badge: "Race Spec",
    description: "The RFN Ares Rally Pro features competition suspension, a 72V 12.5kW motor and reinforced chassis engineered for hard enduro competitions and track use.",
    highlights: [
      "12.5kW Competition Motor System",
      "Heavy-Duty FastAce 220mm Travel Suspension",
      "Oversized 4-Piston CNC Brakes",
      "Full UK Stock & Nationwide Delivery"
    ],
    inStock: true
  },
  {
    id: "rfn-ares-rs",
    brand: "RFN",
    name: "Ares RS Endurance (Road Legal L1e)",
    tagline: "The RFN Ares RS Endurance is the road-legal L1e model in the Ares range, with a 74V 4kW system for daily commuting with light off-road capability.",
    parentCategory: "electric-dirt-bikes",
    category: "road-legal",
    categoryLabel: "Road Legal Dual-Sport (L1e)",
    price: 4295,
    originalPrice: 4810,
    finance: "~£119/mo",
    rating: 5,
    reviewCount: 92,
    topSpeed: "30MPH (48MPH Derestricted)",
    range: "60mi range",
    motor: "4kW High-Output PMSM Motor",
    battery: "74V 35Ah Lithium-Ion Pack",
    weight: "68 kg",
    payloadCapacity: "130 kg (Adult)",
    chargeTime: "3.0 Hours",
    brakes: "Hydraulic Multi-Piston Discs",
    tires: "Dual-Sport Homologated Tyres",
    frame: "Aerospace Forged Aluminium & Hydroformed Alloy",
    gears: "Direct Drive / Multi-Mode Torque Controller",
    image: "https://volttrail.org/images/product-rfn-ares-rs.jpg",
    galleryImages: ["https://volttrail.org/images/product-rfn-ares-rs.jpg"],
    colors: [
      { name: "Amber", hex: "#ffaa00", bgClass: "bg-[#ffaa00]" },
      { name: "Black", hex: "#333333", bgClass: "bg-[#333333]" }
    ],
    badge: "Road Legal L1e",
    description: "The RFN Ares RS Endurance is road-legal (L1e), offering quiet, reliable commuting during the week and weekend trail riding without emissions.",
    highlights: [
      "Road-Legal with Turn Signals, Mirrors & Horn",
      "Ridden on CBT or Car Licence (16+)",
      "74V High-Capacity Lithium Pack",
      "Full UK Warranty & Delivery"
    ],
    inStock: true
  },
  {
    id: "rfn-warrior-sxe5",
    brand: "RFN",
    name: "Warrior Youth SX-E5",
    tagline: "The RFN Warrior Youth SX-E5 is a kids' electric dirt bike aimed at 6-10 year olds, delivering a balanced mix of power and control.",
    parentCategory: "electric-dirt-bikes",
    category: "kids-youth",
    categoryLabel: "Kids & Youth Dirt Bike",
    price: 1995,
    originalPrice: 2234,
    finance: "~£55/mo",
    rating: 4.7,
    reviewCount: 24,
    topSpeed: "22 MPH",
    range: "20-30 Miles",
    motor: "2.5kW RFN Electric Motor",
    battery: "48V 20Ah Lithium Pack",
    weight: "35 kg",
    payloadCapacity: "65 kg",
    chargeTime: "2.5 Hours",
    brakes: "Front & Rear Hydraulic Multi-Piston Discs",
    tires: "14\" Front / 12\" Rear MX Knobbly Tyres",
    frame: "Aluminium Alloy Frame",
    gears: "Direct Drive with Parental Speed Limiter",
    image: "https://volttrail.org/images/product-rfn-warrior-sxe5.jpg",
    galleryImages: ["https://volttrail.org/images/product-rfn-warrior-sxe5.jpg"],
    colors: [
      { name: "Red", hex: "#cc2200", bgClass: "bg-[#cc2200]" }
    ],
    badge: "Ages 6-10",
    description: "The RFN Warrior Youth SX-E5 is engineered specifically for younger riders transitioning to real dirt biking with responsive hydraulic disc brakes and safety cut-outs.",
    highlights: [
      "2.5kW Peak Motor with 3 Selectable Speed Modes",
      "Lightweight Alloy Frame for Easy Handling",
      "Parental Throttle Limiter Lock",
      "Full UK Warranty, Parts Support & Fast Dispatch"
    ],
    inStock: true
  },
  {
    id: "rfn-warrior-sxe8",
    brand: "RFN",
    name: "Warrior Youth SX-E8",
    tagline: "The RFN Warrior Youth SX-E8 is a youth electric dirt bike for older kids, with more performance while keeping RFN's core safety technology.",
    parentCategory: "electric-dirt-bikes",
    category: "kids-youth",
    categoryLabel: "Kids & Youth Dirt Bike",
    price: 2795,
    originalPrice: 3130,
    finance: "~£78/mo",
    rating: 4.8,
    reviewCount: 41,
    topSpeed: "28 MPH",
    range: "25-35 Miles",
    motor: "4kW High-Output PMSM Motor",
    battery: "52V 25Ah Lithium-Ion Pack",
    weight: "42 kg",
    payloadCapacity: "75 kg",
    chargeTime: "2.5 Hours",
    brakes: "Front & Rear Hydraulic Multi-Piston Discs",
    tires: "17\" Front / 14\" Rear MX Knobbly Tyres",
    frame: "Aerospace Forged Aluminium & Hydroformed Alloy",
    gears: "Direct Drive / Multi-Mode Torque Controller",
    image: "https://volttrail.org/images/product-rfn-warrior-sxe8.jpg",
    galleryImages: ["https://volttrail.org/images/product-rfn-warrior-sxe8.jpg"],
    colors: [
      { name: "Red", hex: "#cc2200", bgClass: "bg-[#cc2200]" }
    ],
    badge: "Ages 10-15",
    description: "The RFN Warrior Youth SX-E8 is designed for older youth riders (ages 10-15) wanting 4kW of responsive acceleration and bigger 17/14 wheels.",
    highlights: [
      "4kW Peak Motor System",
      "Bigger 17/14 Wheel Combination",
      "Full Hydraulic Suspension Front & Rear",
      "Full UK Warranty, Parts Support & Fast Dispatch"
    ],
    inStock: true
  },
  {
    id: "revvi-12",
    brand: "Revvi",
    name: "Revvi 12in Kids Electric Balance Bike",
    tagline: "The Revvi 12in is the UK's best-selling kids' electric balance bike for ages 2-6 with two speed settings.",
    parentCategory: "electric-dirt-bikes",
    category: "balance-bikes",
    categoryLabel: "Electric Balance Bike",
    price: 325,
    originalPrice: 364,
    finance: "~£9/mo",
    rating: 4.9,
    reviewCount: 58,
    topSpeed: "10 MPH",
    range: "Up to 75 Minutes Run Time",
    motor: "250W High-Efficiency Brushless Motor",
    battery: "24V 2.6Ah Removable Lithium Pack",
    weight: "9 kg",
    payloadCapacity: "40 kg (Kids)",
    chargeTime: "1.5 - 2.0 Hours",
    brakes: "Rear Drum / Disc Brake with Cut-Out",
    tires: "12\" Pneumatic Dirt Tyres",
    frame: "Lightweight Aluminium Alloy Frame",
    gears: "Slow & Fast Speed Settings (Parent-Selected)",
    image: "https://volttrail.org/images/product-revvi-12.jpg",
    galleryImages: ["https://volttrail.org/images/product-revvi-12.jpg"],
    colors: [
      { name: "Blue", hex: "#0088ff", bgClass: "bg-[#0088ff]" },
      { name: "Red", hex: "#cc2200", bgClass: "bg-[#cc2200]" },
      { name: "Green", hex: "#aaff00", bgClass: "bg-[#aaff00]" }
    ],
    badge: "UK #1 Best Seller",
    description: "The Revvi 12in is the perfect first two-wheeler for children aged 2-6. At only 9kg, kids can push with their feet and use the twist throttle as balance improves.",
    highlights: [
      "2-Speed Selector (5mph and 10mph)",
      "Ultra-Lightweight 9kg Total Weight",
      "Quick-Release Removable Battery",
      "Full UK Stock with Next-Day Delivery Available"
    ],
    inStock: true
  },
  {
    id: "revvi-16",
    brand: "Revvi",
    name: "Revvi 16in Kids Electric Balance Bike",
    tagline: "The Revvi 16in is a kids' electric balance bike for ages 4-7, with a 250W motor, three speed settings and 16in wheels.",
    parentCategory: "electric-dirt-bikes",
    category: "balance-bikes",
    categoryLabel: "Electric Balance Bike",
    price: 449,
    originalPrice: 503,
    finance: "~£12/mo",
    rating: 5,
    reviewCount: 75,
    topSpeed: "13 MPH",
    range: "Up to 90 Minutes Run Time",
    motor: "250W Brushless Motor",
    battery: "24V 5.2Ah Lithium-Ion Pack",
    weight: "11 kg",
    payloadCapacity: "50 kg",
    chargeTime: "2.0 Hours",
    brakes: "Rear Disc Brake with Power Cut-Off",
    tires: "16\" All-Terrain Dirt Tyres",
    frame: "Aluminium Alloy Frame",
    gears: "3 Speed Settings (Eco, Mid, Fast)",
    image: "https://volttrail.org/images/product-revvi-16.jpg",
    galleryImages: ["https://volttrail.org/images/product-revvi-16.jpg"],
    colors: [
      { name: "Blue", hex: "#0088ff", bgClass: "bg-[#0088ff]" },
      { name: "Red", hex: "#cc2200", bgClass: "bg-[#cc2200]" },
      { name: "Green", hex: "#aaff00", bgClass: "bg-[#aaff00]" }
    ],
    badge: "In Stock UK",
    description: "The Revvi 16in gives kids aged 4-7 the confidence to ride rougher grass and dirt paths with 16in wheels and 3 speed settings.",
    highlights: [
      "3-Speed Parent Controller (6, 9, 13 mph)",
      "Rear Disc Brake for Immediate Stopping",
      "Removable 24V Lithium Battery",
      "Full UK Warranty & Spare Parts Support"
    ],
    inStock: true
  },
  {
    id: "revvi-16-plus",
    brand: "Revvi",
    name: "Revvi 16in Plus (Suspension Forks)",
    tagline: "The Revvi 16in Plus adds front suspension forks, knobbly tyres and alloy rims for pump tracks and dirt trails.",
    parentCategory: "electric-dirt-bikes",
    category: "balance-bikes",
    categoryLabel: "Electric Balance Bike",
    price: 559,
    originalPrice: 626,
    finance: "~£16/mo",
    rating: 4.7,
    reviewCount: 92,
    topSpeed: "14 MPH",
    range: "Up to 90 Minutes",
    motor: "350W High-Torque Brushless Motor",
    battery: "36V 5.2Ah Removable Lithium Pack",
    weight: "12 kg",
    payloadCapacity: "55 kg",
    chargeTime: "2.0 Hours",
    brakes: "Rear Mechanical Disc Brake",
    tires: "16\" Knobbly Off-Road Dirt Tyres",
    frame: "Lightweight Alloy Frame with Suspension",
    gears: "3 Adjustable Speed Modes",
    image: "https://volttrail.org/images/product-revvi-16-plus.jpg",
    galleryImages: ["https://volttrail.org/images/product-revvi-16-plus.jpg"],
    colors: [
      { name: "Blue", hex: "#0088ff", bgClass: "bg-[#0088ff]" },
      { name: "Green", hex: "#aaff00", bgClass: "bg-[#aaff00]" },
      { name: "Orange", hex: "#ff6600", bgClass: "bg-[#ff6600]" }
    ],
    badge: "Front Suspension",
    description: "The Revvi 16in Plus is the premier junior balance bike, adding front telescopic suspension forks to cushion jumps and pump track berms.",
    highlights: [
      "Front Suspension Forks for Dirt & Pump Tracks",
      "Upgraded 350W 36V Power System",
      "Heavy-Duty Knobbly Off-Road Tyres",
      "Full UK Warranty, Parts Support & Fast Dispatch"
    ],
    inStock: true
  },
  {
    id: "revvi-18",
    brand: "Revvi",
    name: "Revvi 18in Kids Electric Bike",
    tagline: "The Revvi 18in is a popular step-up electric dirt bike for kids aged 8-12, reaching up to 20mph with hydraulic disc brakes.",
    parentCategory: "electric-dirt-bikes",
    category: "balance-bikes",
    categoryLabel: "Electric Balance Bike",
    price: 849,
    originalPrice: 951,
    finance: "~£24/mo",
    rating: 4.8,
    reviewCount: 24,
    topSpeed: "20 MPH",
    range: "Up to 90 Minutes",
    motor: "500W High-Torque Brushless Motor",
    battery: "36V 6.0Ah Removable Lithium Pack",
    weight: "14 kg",
    payloadCapacity: "65 kg",
    chargeTime: "2.5 Hours",
    brakes: "Front & Rear Hydraulic Disc Brakes",
    tires: "18\" Heavy-Duty Knobbly Dirt Tyres",
    frame: "Aluminium Alloy Lightweight Chassis",
    gears: "3 Selectable Speed Modes (8, 14, 20 MPH)",
    image: "https://volttrail.org/images/product-revvi-18.jpg",
    galleryImages: ["https://volttrail.org/images/product-revvi-18.jpg"],
    colors: [
      { name: "Blue", hex: "#0088ff", bgClass: "bg-[#0088ff]" },
      { name: "Black", hex: "#333333", bgClass: "bg-[#333333]" }
    ],
    badge: "Ages 8-12",
    description: "The Revvi 18in bridges the gap between mini balance bikes and full-size electric dirt bikes. Features 20mph top speed and hydraulic brakes.",
    highlights: [
      "500W High-Torque Motor",
      "Front & Rear Hydraulic Disc Brakes",
      "18in Spoked Wheels with Knobbly Tyres",
      "Full UK Stock & Nationwide Delivery"
    ],
    inStock: true
  },
  {
    id: "revvi-20",
    brand: "Revvi",
    name: "Revvi 20in Kids Electric Bike",
    tagline: "The Revvi 20in is the top of the Revvi range for riders aged 10+, with an 800W motor, three speeds up to 22mph and full suspension.",
    parentCategory: "electric-dirt-bikes",
    category: "balance-bikes",
    categoryLabel: "Electric Balance Bike",
    price: 1099,
    originalPrice: 1231,
    finance: "~£31/mo",
    rating: 4.9,
    reviewCount: 41,
    topSpeed: "22 MPH",
    range: "Up to 90 Minutes",
    motor: "800W High-Output Brushless Motor",
    battery: "36V 8.0Ah High-Drain Lithium Pack",
    weight: "16 kg",
    payloadCapacity: "75 kg",
    chargeTime: "2.5 Hours",
    brakes: "Front & Rear Hydraulic Disc Brakes",
    tires: "20\" Off-Road Spoked Wheel Tyres",
    frame: "Full-Suspension Aluminium Alloy Frame",
    gears: "3 Speed Modes with Digital Handlebar Display",
    image: "https://volttrail.org/images/product-revvi-20.jpg",
    galleryImages: ["https://volttrail.org/images/product-revvi-20.jpg"],
    colors: [
      { name: "Blue", hex: "#0088ff", bgClass: "bg-[#0088ff]" },
      { name: "Black", hex: "#333333", bgClass: "bg-[#333333]" },
      { name: "Green", hex: "#aaff00", bgClass: "bg-[#aaff00]" }
    ],
    badge: "Flagship Revvi",
    description: "The Revvi 20in features front and rear suspension, 800W of brushless power, and 20in wheels for teenagers and older kids seeking true mini-moto capability.",
    highlights: [
      "800W Brushless Motor with 22mph Top Speed",
      "Full Front & Rear Shock Absorbers",
      "Digital Battery Gauge & Speedometer",
      "Full UK Warranty, Parts Support & Fast Dispatch"
    ],
    inStock: true
  },
  {
    id: "funbikes-mx350",
    brand: "FunBikes",
    name: "MX350 350W Kids Electric Dirt Bike",
    tagline: "The FunBikes MX350 is a 350W, 36V kids' electric dirt bike with a lithium battery — an affordable entry point for young off-road riders.",
    parentCategory: "electric-dirt-bikes",
    category: "kids-youth",
    categoryLabel: "Kids & Youth Dirt Bike",
    price: 325,
    originalPrice: 364,
    finance: "~£9/mo",
    rating: 5,
    reviewCount: 58,
    topSpeed: "14 MPH",
    range: "15-20 Miles",
    motor: "350W High-Output PMSM Motor",
    battery: "36V Lithium-Ion Pack",
    weight: "24 kg",
    payloadCapacity: "60 kg",
    chargeTime: "2.5 Hours",
    brakes: "Front & Rear Mechanical Disc Brakes",
    tires: "Heavy-Duty MX Knobbly Off-Road Tyres",
    frame: "Tubular Steel Frame",
    gears: "Single Speed with Parent Throttle Limiter",
    image: "https://volttrail.org/images/product-funbikes-mx350.jpg",
    galleryImages: ["https://volttrail.org/images/product-funbikes-mx350.jpg"],
    colors: [
      { name: "Red", hex: "#cc2200", bgClass: "bg-[#cc2200]" }
    ],
    badge: "In Stock UK",
    description: "The FunBikes MX350 delivers authentic motocross styling with a clean, low-maintenance 36V electric motor and lithium power for kids aged 5-9.",
    highlights: [
      "350W 36V Low Maintenance Motor",
      "Lightweight Lithium Battery Pack",
      "Authentic MX Plastics & Number Boards",
      "Full UK Stock with Fast Dispatch"
    ],
    inStock: true
  },
  {
    id: "funbikes-790",
    brand: "FunBikes",
    name: "MXR 790W – Ages 6–10",
    tagline: "The FunBikes MXR 790W is a kids' electric dirt bike for ages 6-10, reaching up to 15mph with an adjustable speed limiter.",
    parentCategory: "electric-dirt-bikes",
    category: "kids-youth",
    categoryLabel: "Kids & Youth Dirt Bike",
    price: 435,
    originalPrice: 487,
    finance: "~£12/mo",
    rating: 4.7,
    reviewCount: 75,
    topSpeed: "15 MPH",
    range: "18-25 Miles",
    motor: "790W High-Output Neodymium Motor",
    battery: "36V Removable Lithium Pack",
    weight: "28 kg",
    payloadCapacity: "65 kg",
    chargeTime: "3.0 Hours",
    brakes: "Front & Rear Wavy Disc Brakes",
    tires: "10\" Knobbly Off-Road Tyres",
    frame: "Reinforced Steel Cradle Frame",
    gears: "3 Key-Lockable Speed Settings",
    image: "https://volttrail.org/images/product-funbikes-790.jpg",
    galleryImages: ["https://volttrail.org/images/product-funbikes-790.jpg"],
    colors: [
      { name: "Red", hex: "#cc2200", bgClass: "bg-[#cc2200]" },
      { name: "Blue", hex: "#0088ff", bgClass: "bg-[#0088ff]" },
      { name: "Green", hex: "#aaff00", bgClass: "bg-[#aaff00]" }
    ],
    badge: "Special Offer",
    description: "The FunBikes MXR 790W features key-controlled speed limiters allowing parents to lock the bike at 5mph, 10mph or 15mph as junior skills improve.",
    highlights: [
      "790W High-Torque Motor",
      "Key-Lockable 3-Speed Limiter",
      "Front Inverted Shocks & Rear Mono-Shock",
      "Full UK Parts & Tech Support"
    ],
    inStock: true
  },
  {
    id: "funbikes-1400",
    brand: "FunBikes",
    name: "MXR 1400W – Ages 10–14",
    tagline: "The FunBikes MXR 1400W is a kids' electric dirt bike for ages 10-14, with 1400W of power, up to 20mph and hydraulic disc brakes.",
    parentCategory: "electric-dirt-bikes",
    category: "kids-youth",
    categoryLabel: "Kids & Youth Dirt Bike",
    price: 799,
    originalPrice: 895,
    finance: "~£22/mo",
    rating: 4.8,
    reviewCount: 92,
    topSpeed: "20 MPH",
    range: "20-30 Miles",
    motor: "1400W 48V Brushless Motor",
    battery: "48V 13Ah Lithium-Ion Pack",
    weight: "36 kg",
    payloadCapacity: "75 kg",
    chargeTime: "3.0 Hours",
    brakes: "Hydraulic Disc Brakes Front & Rear",
    tires: "14\" Front / 12\" Rear MX Spoked Wheels",
    frame: "High-Tensile Steel Cradle Frame",
    gears: "Stepless Speed & Response Dials",
    image: "https://volttrail.org/images/product-funbikes-1400.jpg",
    galleryImages: ["https://volttrail.org/images/product-funbikes-1400.jpg"],
    colors: [
      { name: "Red", hex: "#cc2200", bgClass: "bg-[#cc2200]" },
      { name: "Blue", hex: "#0088ff", bgClass: "bg-[#0088ff]" }
    ],
    badge: "In Stock UK",
    description: "The FunBikes MXR 1400W provides serious acceleration with its 48V 1400W brushless motor, hydraulic disc brakes and 14/12 spoked off-road wheels.",
    highlights: [
      "1400W 48V High-Output Brushless Motor",
      "Hydraulic Disc Brakes Front & Rear",
      "Adjustable Top Speed & Throttle Response Potentiometers",
      "Full UK Stock with Fast Dispatch"
    ],
    inStock: true
  },
  {
    id: "funbikes-1800",
    brand: "FunBikes",
    name: "MXR 1800W 2025 (Youth Pro)",
    tagline: "The FunBikes MXR 1800W is the most powerful bike in the MXR range, with 1800W, up to 25mph and a 48V lithium battery.",
    parentCategory: "electric-dirt-bikes",
    category: "kids-youth",
    categoryLabel: "Kids & Youth Dirt Bike",
    price: 995,
    originalPrice: 1114,
    finance: "~£28/mo",
    rating: 4.9,
    reviewCount: 24,
    topSpeed: "25 MPH",
    range: "25-35 Miles",
    motor: "1800W 48V Brushless Motor",
    battery: "48V 15Ah High-Rate Lithium Battery",
    weight: "38 kg",
    payloadCapacity: "85 kg",
    chargeTime: "3.0 Hours",
    brakes: "Front & Rear Hydraulic Multi-Piston Discs",
    tires: "14\" Front / 12\" Rear Heavy-Duty MX Tyres",
    frame: "Reinforced Alloy & Steel Hybrid Frame",
    gears: "Direct Drive / Dual Throttle Modes",
    image: "https://volttrail.org/images/product-funbikes-1800.jpg",
    galleryImages: ["https://volttrail.org/images/product-funbikes-1800.jpg"],
    colors: [
      { name: "Red", hex: "#cc2200", bgClass: "bg-[#cc2200]" },
      { name: "Orange", hex: "#ff6600", bgClass: "bg-[#ff6600]" },
      { name: "Black", hex: "#333333", bgClass: "bg-[#333333]" }
    ],
    badge: "New 2025/2026",
    description: "The FunBikes MXR 1800W is the top-tier youth electric dirt bike, offering 1800W of immediate brushless torque and inverted hydraulic forks.",
    highlights: [
      "1800W 48V Brushless Power",
      "Hydraulic Inverted Forks & Heavy-Duty Rear Shock",
      "Hydraulic Brakes with Motor Cut-Off",
      "Full UK Warranty, Parts Support & Fast Dispatch"
    ],
    inStock: true
  },
  {
    id: "razor-mx350",
    brand: "Razor",
    name: "MX350 Dirt Rocket",
    tagline: "The Razor MX350 Dirt Rocket is an authentic, affordable kids' electric dirt bike reaching up to 14mph with a steel frame.",
    parentCategory: "electric-dirt-bikes",
    category: "kids-youth",
    categoryLabel: "Kids & Youth Dirt Bike",
    price: 325,
    originalPrice: 364,
    finance: "~£9/mo",
    rating: 5,
    reviewCount: 41,
    topSpeed: "14 MPH",
    range: "Up to 30 Minutes Continuous Ride",
    motor: "350W High-Torque Chain-Driven Motor",
    battery: "24V Sealed Lead-Acid Pack",
    weight: "25 kg",
    payloadCapacity: "65 kg",
    chargeTime: "4.0 Hours",
    brakes: "Hand-Operated Rear Drum Brake",
    tires: "12\" Pneumatic Knobbly Dirt Tyres",
    frame: "All-Steel Authentic Dirt Bike Frame",
    gears: "Single Speed Chain Drive",
    image: "https://volttrail.org/images/product-razor-mx350.jpg",
    galleryImages: ["https://volttrail.org/images/product-razor-mx350.jpg"],
    colors: [
      { name: "Red", hex: "#cc2200", bgClass: "bg-[#cc2200]" }
    ],
    badge: "In Stock UK",
    description: "The Razor MX350 Dirt Rocket scaled-down dirt bike carries riders up to 65kg with twist-grip throttle acceleration and 12in pneumatic knobbly tyres.",
    highlights: [
      "Single-Speed High-Torque Motor",
      "Hand-Operated Rear Brake for Smooth Stopping",
      "Authentic Motocross Fairings & Riser Handlebars",
      "Full UK Warranty & Dispatch"
    ],
    inStock: true
  },
  {
    id: "razor-mx400",
    brand: "Razor",
    name: "MX400 Dirt Rocket",
    tagline: "The Razor MX400 Dirt Rocket is a larger kids' electric dirt bike with a steel frame and up to 14mph for young off-road riders.",
    parentCategory: "electric-dirt-bikes",
    category: "kids-youth",
    categoryLabel: "Kids & Youth Dirt Bike",
    price: 399,
    originalPrice: 447,
    finance: "~£11/mo",
    rating: 4.7,
    reviewCount: 58,
    topSpeed: "14 MPH",
    range: "Up to 40 Minutes Continuous Ride",
    motor: "350W High-Torque Geared Motor",
    battery: "24V Rechargeable Battery System",
    weight: "26 kg",
    payloadCapacity: "65 kg",
    chargeTime: "4.0 Hours",
    brakes: "Rear Hand Brake with Power Cut-Off",
    tires: "12\" Pneumatic Knobbly Tyres",
    frame: "Reinforced Steel Frame",
    gears: "Direct Chain Drive",
    image: "https://volttrail.org/images/product-razor-mx400.jpg",
    galleryImages: ["https://volttrail.org/images/product-razor-mx400.jpg"],
    colors: [
      { name: "Red", hex: "#cc2200", bgClass: "bg-[#cc2200]" }
    ],
    badge: "In Stock UK",
    description: "The Razor MX400 Dirt Rocket offers rugged steel construction, dual suspension feel and dependable off-road fun for riders aged 13+.",
    highlights: [
      "Authentic Dirt Rocket Styling",
      "Twist-Grip Throttle Acceleration",
      "Retractable Kickstand & Folding Metal Foot Pegs",
      "Full UK Warranty, Parts Support & Fast Dispatch"
    ],
    inStock: true
  },

  // ==========================================
  // ELECTRIC QUADS (ATVs & 4-WHEELERS)
  // ==========================================
  {
    id: "eco-rider-predator-2000",
    brand: "Eco-Rider",
    name: "Predator 2000W 60V Electric Quad",
    tagline: "The Eco-Rider Predator is a full-size sport electric quad ATV with a 2000W brushless shaft-drive motor, front & rear disc brakes and 35mph speed.",
    parentCategory: "electric-quads",
    category: "adult-quads",
    categoryLabel: "Adult 4x4 & Sport Quads",
    price: 1899,
    originalPrice: 2199,
    finance: "~£52/mo",
    rating: 4.9,
    reviewCount: 47,
    topSpeed: "35 MPH",
    range: "28-35 Miles",
    motor: "2000W 60V High-Torque Brushless Shaft Drive",
    battery: "60V 20Ah Lithium-Ion Pack",
    weight: "88 kg",
    payloadCapacity: "140 kg (Adult)",
    chargeTime: "4.0 - 5.0 Hours",
    brakes: "Dual Front & Single Rear Hydraulic Disc Brakes",
    tires: "8\" Oversized Tubeless All-Terrain ATV Tyres",
    frame: "High-Tensile Tubular Steel Frame",
    gears: "Forward, Neutral & Reverse with 3 Speed Modes",
    image: "https://volttrail.org/images/product-ecorider-explorer-gt.jpg",
    galleryImages: [
      "https://volttrail.org/images/product-ecorider-explorer-gt.jpg",
      "https://volttrail.org/images/product-ecorider-explorer.jpg",
      "https://volttrail.org/images/product-ecorider-shredder.jpg"
    ],
    colors: [
      { name: "Stealth Green", hex: "#aaff00", bgClass: "bg-[#aaff00]" },
      { name: "Carbon Black", hex: "#222222", bgClass: "bg-[#222222]" },
      { name: "Flame Red", hex: "#cc2200", bgClass: "bg-[#cc2200]" }
    ],
    badge: "Shaft Drive ATV",
    description: "The Eco-Rider Predator 2000W 60V Electric Quad delivers genuine adult all-terrain capabilities with an enclosed shaft drive system (no chain maintenance). Reaches 35mph with forward and reverse gears.",
    highlights: [
      "2000W 60V Maintenance-Free Shaft Drive",
      "Full Hydraulic Disc Brakes & Independent Double Wishbone Suspension",
      "High-Capacity Lithium Battery with Reverse Gear",
      "Full UK Warranty, Parts Support & Fast Dispatch"
    ],
    inStock: true
  },
  {
    id: "funbikes-ranger-1500",
    brand: "FunBikes",
    name: "Ranger 1500W 48V Electric Farm & Utility Quad",
    tagline: "The FunBikes Ranger 1500W is a heavy-duty electric utility ATV equipped with front & rear steel cargo racks, high-torque gearing and bright LED light bars.",
    parentCategory: "electric-quads",
    category: "utility-quads",
    categoryLabel: "Utility & Farm Quads",
    price: 1699,
    originalPrice: 1950,
    finance: "~£47/mo",
    rating: 4.8,
    reviewCount: 39,
    topSpeed: "28 MPH",
    range: "25-30 Miles",
    motor: "1500W 48V Brushless Geared Motor",
    battery: "48V 20Ah Lithium Battery System",
    weight: "92 kg",
    payloadCapacity: "150 kg (Towing Capable)",
    chargeTime: "4.0 Hours",
    brakes: "Triple Hydraulic Disc Brakes (Hand & Foot Operated)",
    tires: "7\" Heavy-Duty Deep-Tread Mud Terrain Tyres",
    frame: "Heavy-Gauge Steel Utility Frame with Integrated Bullbars",
    gears: "Forward & Reverse Transmission with Parental Speed Key",
    image: "https://volttrail.org/images/product-funbikes-quad-1500.jpg",
    galleryImages: [
      "https://volttrail.org/images/product-funbikes-quad-1500.jpg",
      "https://volttrail.org/images/product-funbikes-quad-1000.jpg"
    ],
    colors: [
      { name: "Forest Camo / Green", hex: "#3e5c38", bgClass: "bg-[#3e5c38]" },
      { name: "Utility Black", hex: "#1f1f1f", bgClass: "bg-[#1f1f1f]" }
    ],
    badge: "Utility Workhorse",
    description: "The FunBikes Ranger 1500W is built for estate management, farm chores, and off-road trail fun. Features dual steel luggage racks, powerful tow ball mount, and whisper-quiet electric drive.",
    highlights: [
      "1500W Brushless Motor with High-Torque Reduction",
      "Front & Rear Steel Storage Racks + LED Spotlights",
      "Reverse Gear & Speed Restrictor Key Switch",
      "Full UK Stock with Nationwide Delivery"
    ],
    inStock: true
  },
  {
    id: "renegade-1000-shaft",
    brand: "Renegade",
    name: "Renegade 1000W 36V Shaft-Drive Youth Quad",
    tagline: "The Renegade 1000W is the UK's most reliable youth electric ATV, featuring an enclosed shaft drive with no exposed chains and 3-speed parental controls.",
    parentCategory: "electric-quads",
    category: "youth-quads",
    categoryLabel: "Youth Electric ATVs",
    price: 949,
    originalPrice: 1099,
    finance: "~£26/mo",
    rating: 4.9,
    reviewCount: 64,
    topSpeed: "20 MPH",
    range: "18-22 Miles",
    motor: "1000W 36V Brushless Shaft-Driven Motor",
    battery: "36V 12Ah Quick-Swap Lithium Pack",
    weight: "54 kg",
    payloadCapacity: "75 kg",
    chargeTime: "3.5 Hours",
    brakes: "Front Drum & Rear Hydraulic Disc Brakes",
    tires: "6\" Heavy-Duty All-Terrain Knobbly Tyres",
    frame: "Reinforced Steel Tube Frame",
    gears: "Forward & Reverse with 3-Speed Key Lock",
    image: "https://volttrail.org/images/product-funbikes-quad-1000.jpg",
    galleryImages: [
      "https://volttrail.org/images/product-funbikes-quad-1000.jpg",
      "https://volttrail.org/images/product-funbikes-quad-500.jpg"
    ],
    colors: [
      { name: "Orange / Black", hex: "#ff6600", bgClass: "bg-[#ff6600]" },
      { name: "Volt Green", hex: "#aaff00", bgClass: "bg-[#aaff00]" },
      { name: "Cobalt Blue", hex: "#0066cc", bgClass: "bg-[#0066cc]" }
    ],
    badge: "Top Youth Quad",
    description: "The Renegade 1000W 36V Shaft-Drive Quad eliminates messy chain derailments and chain lube. Parents can set 3 speed levels (6mph, 12mph, 20mph) with a removable key.",
    highlights: [
      "Direct Shaft Drive — Zero Chain Maintenance",
      "3-Speed Parental Key Lock & Forward/Reverse",
      "Safety Foot-Pedal Throttle Cut-Off Switch",
      "Full UK Warranty, Parts Support & Fast Dispatch"
    ],
    inStock: true
  },
  {
    id: "torrot-kids-quad",
    brand: "Torrot",
    name: "Torrot Kids Electric Quad – App Controlled",
    tagline: "The Torrot Kids Electric Quad offers smart Bluetooth smartphone parental controls, allowing live speed adjustments and geofencing via iOS/Android app.",
    parentCategory: "electric-quads",
    category: "kids-quads",
    categoryLabel: "Kids Mini Quads (Ages 4-10)",
    price: 1450,
    originalPrice: 1650,
    finance: "~£40/mo",
    rating: 5,
    reviewCount: 31,
    topSpeed: "18 MPH (App Configurable)",
    range: "Up to 2.5 Hours Continuous Play",
    motor: "1200W 48V Programmable Neodymium Motor",
    battery: "48V 10Ah Swappable Lithium LiNiCoMn Pack",
    weight: "44 kg",
    payloadCapacity: "50 kg",
    chargeTime: "2.0 Hours",
    brakes: "Hydraulic Disc Brakes with Smart Motor Cut-Off",
    tires: "6\" Soft-Compound Dirt Tyres with Deep Lugs",
    frame: "High-Strength Tubular Steel Frame with Polypropylene Bodywork",
    gears: "Fully Programmable Throttle Map & Top Speed via App",
    image: "https://volttrail.org/images/product-segway-kids-quad.jpg",
    galleryImages: [
      "https://volttrail.org/images/product-segway-kids-quad.jpg"
    ],
    colors: [
      { name: "Racing Red & White", hex: "#cc0000", bgClass: "bg-[#cc0000]" },
      { name: "Electric Cyan", hex: "#00ccff", bgClass: "bg-[#00ccff]" }
    ],
    badge: "Smart App Control",
    description: "The Torrot Kids Electric Quad is the world's most advanced mini ATV for young riders aged 4-10. Parents can limit top speed, throttle aggression, and instantly shut down the motor remotely from their phone.",
    highlights: [
      "Parental Wireless Bluetooth App Speed & Power Limiter",
      "Remote Engine Kill Switch on Smartphone",
      "Quick-Swap Lithium Battery (Charges in 2 Hours)",
      "Engineered in Europe with Full UK Certification"
    ],
    inStock: true
  },
  {
    id: "cfmoto-ev-quad",
    brand: "CFMOTO",
    name: "CFMOTO Evolution 3000W 72V 4x4 Electric Quad",
    tagline: "The CFMOTO Evolution is an ultra-high performance 72V electric quad with twin high-torque motors, selectable 4x4 traction and 45mph top speed.",
    parentCategory: "electric-quads",
    category: "adult-quads",
    categoryLabel: "Adult 4x4 & Sport Quads",
    price: 3499,
    originalPrice: 3999,
    finance: "~£97/mo",
    rating: 5,
    reviewCount: 28,
    topSpeed: "45 MPH",
    range: "45mi range",
    motor: "3000W (5kW Peak) 72V Dual PMSM Drive",
    battery: "72V 45Ah High-Drain Lithium Battery Pack",
    weight: "115 kg",
    payloadCapacity: "180 kg (Adult / Two-Seater Option)",
    chargeTime: "3.5 Hours",
    brakes: "4-Wheel Hydraulic Multi-Piston Ventilated Discs",
    tires: "10\" CST Mud-Slinger Aggressive ATV Tyres",
    frame: "Reinforced Alloy & High-Strength Steel Hybrid",
    gears: "Low, High, Neutral & Reverse with Differential Lock",
    image: "https://volttrail.org/images/product-segway-snarler.jpg",
    galleryImages: [
      "https://volttrail.org/images/product-segway-snarler.jpg",
      "https://volttrail.org/images/product-ecorider-explorer-gt.jpg"
    ],
    colors: [
      { name: "Gunmetal Grey", hex: "#4a4a4a", bgClass: "bg-[#4a4a4a]" },
      { name: "Acid Yellow", hex: "#ccff00", bgClass: "bg-[#ccff00]" }
    ],
    badge: "Dual Motor 4x4",
    description: "The CFMOTO Evolution 3000W 72V delivers tremendous climbing power and stability for serious trail and hill riding. Dual electric motors provide instantaneous 4WD traction on mud, gravel, and snow.",
    highlights: [
      "Selectable 4WD Dual Motor Drive with 5kW Peak",
      "72V 45Ah Long-Range Lithium Architecture",
      "Heavy-Duty Gas-Assisted Adjustable Suspension",
      "Full UK Warranty, Parts Support & Fast Dispatch"
    ],
    inStock: true
  },
  {
    id: "cobra-800-quad",
    brand: "FunBikes",
    name: "Cobra 800W 36V Mini Electric Quad",
    tagline: "The Cobra 800W is the classic beginner electric quad for children aged 3-8, featuring a lightweight frame, disc brakes and enclosed footwells.",
    parentCategory: "electric-quads",
    category: "kids-quads",
    categoryLabel: "Kids Mini Quads (Ages 4-10)",
    price: 499,
    originalPrice: 569,
    finance: "~£14/mo",
    rating: 4.8,
    reviewCount: 52,
    topSpeed: "13 MPH",
    range: "12-16 Miles",
    motor: "800W 36V High-Torque Electric Motor",
    battery: "36V 12Ah Sealed Lead-Acid Pack",
    weight: "38 kg",
    payloadCapacity: "55 kg",
    chargeTime: "4.0 Hours",
    brakes: "Dual Front & Rear Disc Brakes",
    tires: "6\" Pneumatic Knobbly Mini-ATV Tyres",
    frame: "All-Steel Welded Chassis with Protective Bumpers",
    gears: "Forward & Reverse with 3-Speed Key Limiter",
    image: "https://volttrail.org/images/product-funbikes-quad-500.jpg",
    galleryImages: [
      "https://volttrail.org/images/product-funbikes-quad-500.jpg",
      "https://volttrail.org/images/product-razor-quad.jpg"
    ],
    colors: [
      { name: "Vibrant Pink", hex: "#ff007f", bgClass: "bg-[#ff007f]" },
      { name: "Kawasaki Green", hex: "#00ff33", bgClass: "bg-[#00ff33]" },
      { name: "Spider Red", hex: "#cc0000", bgClass: "bg-[#cc0000]" },
      { name: "Electric Blue", hex: "#0088ff", bgClass: "bg-[#0088ff]" }
    ],
    badge: "Beginner Choice",
    description: "The Cobra 800W is the beloved first 4-wheeler for young children. Features fully enclosed footwells to keep feet safe, front bullbar, and 3 key-locked speeds.",
    highlights: [
      "Enclosed Safety Footwells & Front Protection Bumper",
      "3-Speed Key Limiter (5, 9, 13 MPH)",
      "Rear & Front Disc Brakes with Safety Hand Levers",
      "Full UK Stock with Fast Dispatch"
    ],
    inStock: true
  }
];

export const ACCESSORIES_DATA: Accessory[] = [
  {
    id: "bat-surron-lightbee",
    name: "Sur-Ron Light Bee 60V Replacement Battery (40Ah)",
    category: "power",
    price: 699,
    image: "https://volttrail.org/images/product-bat-surron-lightbee.jpg",
    description: "Genuine replacement 60V 40Ah lithium-ion battery pack for the Sur-Ron Light Bee X and Light Bee L1e. Premium 21700 high-drain cells with an integrated smart BMS restore full range and peak acceleration.",
    compatible: "Fits all Sur-Ron Light Bee X & L1e models (2018-2026)"
  },
  {
    id: "chg-surron-lightbee",
    name: "Sur-Ron Light Bee 60V Fast Charger (10A Rapid)",
    category: "power",
    price: 89,
    image: "https://volttrail.org/images/product-chg-surron-lightbee.jpg",
    description: "Official Sur-Ron 10A fast charger for 60V Light Bee packs. Features smart thermal management, over-voltage protection, and rapid 2.5-hour complete charging.",
    compatible: "Fits all Sur-Ron Light Bee models"
  },
  {
    id: "bat-surron-stormbee",
    name: "Sur-Ron Storm Bee 104V High-Voltage Battery Pack",
    category: "power",
    price: 2499,
    image: "https://volttrail.org/images/product-bat-surron-stormbee.jpg",
    description: "Factory replacement 104V 55Ah high-voltage lithium battery pack for the Sur-Ron Storm Bee Enduro and MX models. Delivers the maximum 22.5kW punch.",
    compatible: "Fits all Sur-Ron Storm Bee models"
  },
  {
    id: "chg-surron-stormbee",
    name: "Sur-Ron Storm Bee 104V High-Speed Charger",
    category: "power",
    price: 169,
    image: "https://volttrail.org/images/product-chg-surron-stormbee.jpg",
    description: "High-voltage intelligent rapid charger specifically calibrated for the 104V Storm Bee battery system.",
    compatible: "Fits all Sur-Ron Storm Bee models"
  },
  {
    id: "bat-surron-ultrabee",
    name: "Sur-Ron Ultra Bee 74V 55Ah Lithium Battery Pack",
    category: "power",
    price: 1599,
    image: "https://volttrail.org/images/product-bat-surron-ultrabee.jpg",
    description: "Genuine Sur-Ron 74V 55Ah lithium pack for the Ultra Bee. Provides up to 50 miles of aggressive off-road riding per charge.",
    compatible: "Fits all Sur-Ron Ultra Bee models"
  },
  {
    id: "chg-surron-ultrabee",
    name: "Sur-Ron Ultra Bee 74V Rapid Fast Charger",
    category: "power",
    price: 139,
    image: "https://volttrail.org/images/product-chg-surron-ultrabee.jpg",
    description: "Official fast charger for the Sur-Ron Ultra Bee 74V platform, providing a full recharge from 0-100% in under 3.5 hours.",
    compatible: "Fits Sur-Ron Ultra Bee MX & Dual-Sport"
  },
  {
    id: "bat-surron-hyperbee",
    name: "Sur-Ron Hyper Bee 48V Youth Battery Pack",
    category: "power",
    price: 499,
    image: "https://volttrail.org/images/product-bat-surron-hyperbee.jpg",
    description: "Original lightweight 48V battery pack engineered specifically for the youth Sur-Ron Hyper Bee platform.",
    compatible: "Fits Sur-Ron Hyper Bee Youth"
  },
  {
    id: "chg-surron-hyperbee",
    name: "Sur-Ron Hyper Bee 48V Compact Charger",
    category: "power",
    price: 69,
    image: "https://volttrail.org/images/product-chg-surron-hyperbee.jpg",
    description: "Official 48V smart charger with auto-shutoff and trickle charge maintenance for Sur-Ron Hyper Bee.",
    compatible: "Fits Sur-Ron Hyper Bee"
  },
  {
    id: "bat-talaria-stingr",
    name: "Talaria Sting R MX4 60V 45Ah LG Battery",
    category: "power",
    price: 799,
    image: "https://volttrail.org/images/product-bat-talaria-stingr.jpg",
    description: "Official high-drain LG 21700 cell battery pack for Talaria Sting and Sting R MX4, delivering 8kW peak output.",
    compatible: "Fits Talaria Sting, Sting R MX4 & Sting L1e"
  },
  {
    id: "bat-talaria-72v",
    name: "Talaria Sting MX5 Pro 72V 40Ah Lithium Battery",
    category: "power",
    price: 1099,
    image: "https://volttrail.org/images/product-bat-talaria-72v.jpg",
    description: "Genuine 72V 40Ah battery pack for the 13.5kW Talaria Sting MX5 Pro. Ultra-high discharge Samsung cells.",
    compatible: "Fits Talaria Sting MX5 Pro 72V & Sting R custom builds"
  },
  {
    id: "chg-talaria-60v",
    name: "Talaria Sting 60V Intelligent Rapid Charger",
    category: "power",
    price: 99,
    image: "https://volttrail.org/images/product-chg-talaria-60v.jpg",
    description: "Official Talaria 60V 10A aluminum fast charger with silent cooling fan and LED charging status indicators.",
    compatible: "Fits Talaria Sting MX3, Sting R MX4, and X3 Concept"
  },
  {
    id: "chg-talaria-72v",
    name: "Talaria Sting 72V Pro Fast Charger (12A)",
    category: "power",
    price: 139,
    image: "https://volttrail.org/images/product-chg-talaria-72v.jpg",
    description: "High-output 72V 12A fast charger designed for the Talaria MX5 Pro and custom 72V battery platforms.",
    compatible: "Fits Talaria MX5 Pro 72V & 72V upgraded packs"
  },
  {
    id: "bat-eride-72v",
    name: "E Ride Pro SS 72V 40Ah Replacement Battery",
    category: "power",
    price: 1049,
    image: "https://volttrail.org/images/product-bat-eride-72v.jpg",
    description: "Original 72V 40Ah Samsung cell battery pack engineered for the E Ride Pro SS 2.0 and S models.",
    compatible: "Fits E Ride Pro SS 2.0 and E Ride Pro S"
  },
  {
    id: "chg-eride-72v",
    name: "E Ride Pro 72V 10A Aluminum Fast Charger",
    category: "power",
    price: 119,
    image: "https://volttrail.org/images/product-chg-eride-72v.jpg",
    description: "High-output 72V 10A aluminum fast charger with auto cut-off and dual cooling fans for E Ride Pro bikes.",
    compatible: "Fits E Ride Pro 72V models"
  },
  {
    id: "bat-rfn-ares",
    name: "RFN Ares Rally 74V 35Ah High-Energy Battery",
    category: "power",
    price: 849,
    image: "https://volttrail.org/images/product-bat-rfn-ares.jpg",
    description: "Factory replacement 74V 35Ah lithium battery pack for RFN Ares Rally and Ares RS models.",
    compatible: "Fits RFN Ares Rally & Ares RS Endurance"
  },
  {
    id: "chg-rfn",
    name: "RFN Ares 74V Smart Fast Charger",
    category: "power",
    price: 109,
    image: "https://volttrail.org/images/product-chg-rfn.jpg",
    description: "Heavy-duty 74V fast charger for RFN electric dirt bikes, reaching 80% charge in just 2 hours.",
    compatible: "Fits RFN Ares Rally Pro, Rally & RS"
  },
  {
    id: "bat-stark-varg",
    name: "Stark Varg 6.0kWh Replacement Power Unit",
    category: "power",
    price: 2899,
    image: "https://volttrail.org/images/product-bat-stark-varg.jpg",
    description: "Original 6.0kWh patent-pending magnesium honeycomb battery pack providing up to 6 hours of trail riding.",
    compatible: "Fits Stark Varg 60HP & 80HP models"
  },
  {
    id: "chg-stark-varg",
    name: "Stark Varg Integrated Fast Charger Stand",
    category: "power",
    price: 499,
    image: "https://volttrail.org/images/product-chg-stark-varg.jpg",
    description: "Official 3.3kW fast charger integrated into a heavy-duty motorcycle stand. Fully charges the Varg in under 2 hours.",
    compatible: "Fits all Stark Varg models"
  },
  {
    id: "bat-ktm-sxe5",
    name: "KTM PowerPack Li-Ion Battery (SX-E 5 / EE 5)",
    category: "power",
    price: 699,
    image: "https://volttrail.org/images/product-bat-ktm-sxe5.jpg",
    description: "Genuine KTM 84 Li-Ion cell battery pack with 907Wh capacity and integrated battery management system.",
    compatible: "Fits KTM SX-E 5, SX-E 3 & Husqvarna EE 5"
  },
  {
    id: "chg-ktm",
    name: "KTM Off-Board Universal Rapid Charger",
    category: "power",
    price: 249,
    image: "https://volttrail.org/images/product-chg-ktm.jpg",
    description: "Official 900W KTM off-board charger with quick-charge mode capable of 80% charge in 45 minutes.",
    compatible: "Fits KTM SX-E 2, SX-E 3, and SX-E 5"
  },
  {
    id: "bat-revvi-3618",
    name: "Revvi 36V 5.0Ah Quick-Release Battery Pack",
    category: "power",
    price: 129,
    image: "https://volttrail.org/images/product-bat-revvi-3618.jpg",
    description: "Quick-swap 36V 5.0Ah battery pack for Revvi 16 Plus, 18, and 20 youth electric balance bikes.",
    compatible: "Fits Revvi 16 Plus, 18, and 20"
  },
  {
    id: "chg-revvi-36v",
    name: "Revvi 36V Intelligent Safe Charger",
    category: "power",
    price: 35,
    image: "https://volttrail.org/images/product-chg-revvi-36v.jpg",
    description: "Compact wall charger with intelligent auto-cutoff for Revvi 36V electric balance bikes.",
    compatible: "Fits all Revvi 36V balance bike batteries"
  },
  {
    id: "chain-sprocket",
    name: "Volt Pro 58T CNC Rear Sprocket & 420 Gold Chain Kit",
    category: "parts",
    price: 69,
    image: "https://volttrail.org/images/product-chain-sprocket.jpg",
    description: "Precision CNC-machined 7075-T6 alloy 58-tooth rear sprocket and reinforced 420 gold O-ring chain. Maximizes hill climb torque.",
    compatible: "Fits Sur-Ron Light Bee, Talaria Sting, and E Ride Pro"
  },
  {
    id: "front-sprocket",
    name: "Volt Reinforced Chromoly 11T / 13T Front Sprocket",
    category: "parts",
    price: 24,
    image: "https://volttrail.org/images/product-front-sprocket.jpg",
    description: "Case-hardened chromoly front drive sprocket engineered for extreme torque resistance and extended chain life.",
    compatible: "Fits Sur-Ron LBX, Talaria Sting, E Ride Pro"
  },
  {
    id: "handlebar-kit",
    name: "Pro-Taper Style 31.8mm High-Rise MX Handlebar & Stem Kit",
    category: "parts",
    price: 59,
    image: "https://volttrail.org/images/product-handlebar-kit.jpg",
    description: "Aircraft-grade 7075 alloy 50mm rise handlebars with direct-mount billet stem for superior cockpit ergonomics.",
    compatible: "Fits Sur-Ron LBX, Talaria Sting, E Ride Pro, RFN Ares"
  },
  {
    id: "brake-pads",
    name: "Volt Sintered Ceramic Heavy-Duty Disc Brake Pads (Pair)",
    category: "parts",
    price: 22,
    image: "https://volttrail.org/images/product-brake-pads.jpg",
    description: "High-friction sintered ceramic compound pads offering fade-free stopping power and low noise in mud and wet conditions.",
    compatible: "Fits 4-piston brakes on Sur-Ron, Talaria, and E Ride Pro"
  },
  {
    id: "paddock-stand",
    name: "Volt Pro Heavy-Duty Dirt Bike Paddock Lift Stand",
    category: "parts",
    price: 79,
    image: "https://volttrail.org/images/product-paddock-stand.jpg",
    description: "Foot-pedal hydraulic scissor lift stand rated for 160kg with rubberized platform and safety locking pin.",
    compatible: "Universal fit for all electric dirt bikes and youth quads"
  },
  {
    id: "centre-stand",
    name: "Volt Universal Trailside Dirt Bike Centre Stand",
    category: "parts",
    price: 45,
    image: "https://volttrail.org/images/product-centre-stand.jpg",
    description: "Lightweight tubular steel center paddock stand with anti-slip rubber pads for routine maintenance.",
    compatible: "Universal fit for Sur-Ron, Talaria, RFN, and KTM"
  },
  {
    id: "kickstand",
    name: "Volt Billet Heavy-Duty Adjustable Aluminium Kickstand",
    category: "parts",
    price: 39,
    image: "https://volttrail.org/images/product-kickstand.jpg",
    description: "CNC machined adjustable length kickstand with oversized foot pad to prevent sinking in loose dirt and mud.",
    compatible: "Fits Sur-Ron Light Bee, Talaria Sting, and E Ride Pro"
  },
  {
    id: "cooling-fan",
    name: "Volt Smart Thermostatic Auxiliary Battery & Motor Cooling Fan",
    category: "parts",
    price: 49,
    image: "https://volttrail.org/images/product-cooling-fan.jpg",
    description: "Waterproof IP67 auxiliary brushless fan with automatic temperature sensor to keep controllers and motors cool on hot race days.",
    compatible: "Fits Sur-Ron, Talaria, and E Ride Pro motor mounts"
  },
  {
    id: "led-headlight",
    name: "Volt Ultra-Lumen 4000LM Off-Road LED Light Bar Kit",
    category: "parts",
    price: 65,
    image: "https://volttrail.org/images/product-led-headlight.jpg",
    description: "Plug-and-play high-powered 4000 lumen cree LED light bar with integrated handlebar on/off switch.",
    compatible: "Plug-and-play for Sur-Ron Light Bee, Talaria Sting, and E Ride Pro"
  },
  {
    id: "helmet-mx",
    name: "Fox Racing V1 Off-Road Motocross Helmet (ECE 22.06)",
    category: "safety",
    price: 139,
    image: "https://volttrail.org/images/product-helmet-mx.jpg",
    description: "ECE 22.06 certified off-road dirt bike helmet equipped with MIPS multi-directional impact protection and lightweight composite shell.",
    compatible: "Universal adult sizing (S, M, L, XL)"
  },
  {
    id: "helmet-kids",
    name: "Volt Junior MX Youth Impact Helmet with Removable Liner",
    category: "safety",
    price: 69,
    image: "https://volttrail.org/images/product-helmet-kids.jpg",
    description: "Lightweight youth motocross helmet with dual-density EPS foam, quick-release chin strap, and washable liner.",
    compatible: "Youth sizing for ages 4 to 14 (S, M, L)"
  },
  {
    id: "mx-goggles",
    name: "100% Strata 2 Anti-Fog Motocross Goggles",
    category: "safety",
    price: 32,
    image: "https://volttrail.org/images/product-mx-goggles.jpg",
    description: "Anti-fog polycarbonate lens with wide field of vision, triple-layer moisture-managing foam, and silicone-coated strap.",
    compatible: "Universal fit with all adult and youth full-face helmets"
  },
  {
    id: "mx-gloves",
    name: "Volt Pro Air-Flow Reinforced Dirt Bike Gloves",
    category: "safety",
    price: 24,
    image: "https://volttrail.org/images/product-mx-gloves.jpg",
    description: "Breathable stretch mesh gloves with Clarino palm, silicon fingertip grips, and touchscreen-compatible thumb and forefinger.",
    compatible: "Available in sizes S, M, L, XL"
  },
  {
    id: "mx-boots",
    name: "Alpinestars Tech 3 Off-Road Motocross Boots",
    category: "safety",
    price: 199,
    image: "https://volttrail.org/images/product-mx-boots.jpg",
    description: "Reinforced TPU ankle protection with innovative biomechanical blade system, replaceable polymer buckles, and contoured calf protector.",
    compatible: "UK Men sizes 6 to 12"
  },
  {
    id: "body-armour",
    name: "Volt Armoured Compression Jacket with Spine & Chest Guard",
    category: "safety",
    price: 89,
    image: "https://volttrail.org/images/product-body-armour.jpg",
    description: "CE Level 2 certified upper body protection with articulated spine guard, chest protector, shoulder cups, and elbow armor.",
    compatible: "Adult unisex sizes S/M and L/XL"
  },
  {
    id: "knee-shin-guards",
    name: "Volt Dual-Axis Articulated Knee & Shin Guards",
    category: "safety",
    price: 45,
    image: "https://volttrail.org/images/product-knee-shin-guards.jpg",
    description: "Anatomically correct pivoting dual-axis knee protection with impact-absorbing foam and adjustable quick-lock straps.",
    compatible: "Universal adult & youth sizing"
  },
  {
    id: "shinko-241",
    name: "Shinko 241 Series Dual-Sport / Trials Tyre (19\" & 16\")",
    category: "parts",
    price: 65,
    image: "https://volttrail.org/images/product-shinko-241.jpg",
    description: "Classic high-grip square block trials tyre providing exceptional traction on road, hardpack trail, and rock climbs.",
    compatible: "Fits 19\" and 16\" wheels on Sur-Ron, Talaria, E Ride Pro"
  },
  {
    id: "puncture-kit",
    name: "Volt Rapid Trailside Puncture Repair & CO2 Inflator Kit",
    category: "parts",
    price: 28,
    image: "https://volttrail.org/images/product-puncture-kit.jpg",
    description: "Compact zippered trail pouch containing tyre levers, self-vulcanizing patches, heavy-duty rasp, and 2x 25g CO2 cartridges with valve head.",
    compatible: "Universal fit for all tubed and tubeless dirt bikes and quads"
  },
  {
    id: "tool-kit",
    name: "Volt 18-in-1 Compact Trail Multi-Tool Kit with Pouch",
    category: "parts",
    price: 34,
    image: "https://volttrail.org/images/product-tool-kit.jpg",
    description: "Essential hardened steel hex keys, Torx bits, chain breaker tool, and spoke wrench in an ultra-compact folding chassis.",
    compatible: "Universal fit for all electric bike adjustments"
  },
  {
    id: "loading-ramp",
    name: "Volt Heavy-Duty Folding Aluminium Loading Ramp (2.2m)",
    category: "parts",
    price: 99,
    image: "https://volttrail.org/images/product-loading-ramp.jpg",
    description: "Lightweight aircraft aluminum arched loading ramp rated for 340kg. Folds in half with heavy-duty safety strap.",
    compatible: "Ideal for loading dirt bikes and quads into vans and pickups"
  },
  {
    id: "waterproof-cover",
    name: "Volt All-Weather Heavy-Duty Waterproof Dirt Bike Cover",
    category: "parts",
    price: 32,
    image: "https://volttrail.org/images/product-waterproof-cover.jpg",
    description: "UV-resistant 300D Oxford waterproof fabric with elastic hem, windproof belly buckles, and dual front lock holes.",
    compatible: "Universal fit for all full-size electric dirt bikes"
  },
  {
    id: "lipo-bag",
    name: "Volt Flame-Retardant Safe Charging & Storage LiPo Bag",
    category: "parts",
    price: 29,
    image: "https://volttrail.org/images/product-lipo-bag.jpg",
    description: "Multi-layer fiberglass fireproof and explosion-resistant safe charging bag for 60V, 72V, and 74V lithium battery packs.",
    compatible: "Fits Sur-Ron, Talaria, E Ride Pro, and RFN battery sizes"
  }
];

// ==========================================
// FAQS DATA
// ==========================================
export interface FAQItem {
  id: string;
  category: 'battery' | 'legal' | 'shipping' | 'warranty';
  question: string;
  answer: string;
}

export const FAQS_DATA: FAQItem[] = [
  {
    id: "faq-1",
    category: "battery",
    question: "How long does the battery last and how far can I ride on a single charge?",
    answer: "Depending on the model and terrain, single-charge range spans between 40 miles (hard motocross enduro riding) up to 87 miles (eco trail riding). All batteries are swappable high-drain Lithium-Ion packs (60V to 74V) that recharge in 1.5 to 3.5 hours using our included fast chargers."
  },
  {
    id: "faq-2",
    category: "legal",
    question: "Are these electric dirt bikes road legal in the UK, EU, and US?",
    answer: "We carry both dedicated Off-Road (MX) models and Road-Legal (L1e / Dual-Sport) models. Models like the Sur-Ron Ultra Bee Homologated and RFN Ares RS Endurance come equipped with headlights, turn signals, mirrors, horn, and VIN plate for road registration. Off-road models are intended for private tracks and trails."
  },
  {
    id: "faq-3",
    category: "shipping",
    question: "How are the bikes shipped and how much assembly is required?",
    answer: "Every bike is secured in a heavy-duty steel-framed freight crate with insured door-to-door delivery across the UK, Europe, and USA. The bike arrives 95% pre-assembled; you only need to mount the front wheel, handlebars, and footpegs (tools and guide included)."
  },
  {
    id: "faq-4",
    category: "warranty",
    question: "What warranty coverage is included with my purchase?",
    answer: "All new models include our comprehensive 2-Year Official Manufacturer & Dealer Warranty covering the motor, controller, battery BMS, and frame. We also keep a full stock of replacement parts and tuning accessories in our UK warehouse."
  },
  {
    id: "faq-5",
    category: "battery",
    question: "Can I charge the battery off the bike in my house or garage?",
    answer: "Yes! All batteries on our Sur-Ron, Talaria, E Ride Pro, RFN, and Quad models are designed for fast removal with key locks. You can charge the pack either inside the bike frame or separately using any standard domestic 110V/240V wall socket."
  },
  {
    id: "faq-6",
    category: "legal",
    question: "What age and license do I need to ride these electric dirt bikes and quads?",
    answer: "For junior balance bikes and mini quads, children aged 3-10 can ride on private property with adult supervision. For full-size adult off-road dirt bikes, anyone can ride on private land and off-road tracks. For road-legal L1e models in the UK, riders aged 16+ with a CBT or car license are eligible."
  }
];

// ==========================================
// SHOWROOM HUBS
// ==========================================
export interface ShowroomHub {
  city: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
  coordinates: string;
  status: string;
}

export const SHOWROOMS_DATA: ShowroomHub[] = [
  {
    city: "London / South East Hub",
    name: "Volt Bikes London Experience Centre",
    address: "Unit 4, Brooklands Industrial Park, Weybridge KT13 0YU",
    phone: "+44 7473 929335",
    hours: "Mon - Sat: 9:00 AM - 6:00 PM | Sun: 10:00 AM - 4:00 PM",
    coordinates: "51.3536° N, 0.4682° W",
    status: "Open Daily • Test Rides Available"
  },
  {
    city: "Manchester / North Hub",
    name: "Volt Bikes Manchester Pro Hub",
    address: "Trafford Off-Road Complex, Unit 8, Manchester M17 1EH",
    phone: "+44 7473 929335",
    hours: "Mon - Sat: 9:00 AM - 6:00 PM",
    coordinates: "53.4682° N, 2.3167° W",
    status: "Open Mon-Sat • Test Track On-Site"
  },
  {
    city: "Direct Sales & Support Hotline",
    name: "Volt Bikes UK Headquarters",
    address: "14 Parkside Mews, Kensington, London W8 4QN",
    phone: "+44 7473 929335",
    hours: "Mon - Sun: 8:00 AM - 7:00 PM GMT",
    coordinates: "51.5014° N, 0.1919° W",
    status: "Direct Dispatch & Support"
  }
];

// ==========================================
// TESTIMONIALS DATA
// ==========================================
export interface TestimonialItem {
  id: string;
  name: string;
  author: string;
  role: string;
  rating: number;
  comment: string;
  content: string;
  model: string;
  bikeModel: string;
  verified: boolean;
}

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "test-1",
    name: "Callum R.",
    author: "Callum R.",
    role: "Enduro Rider & Trail Enthusiast",
    rating: 5,
    comment: "Upgraded from a 250cc 4-stroke to the Talaria Sting R MX4. The instant torque is addictive, and being able to ride early mornings without disturbing neighbors is a total game changer.",
    content: "Upgraded from a 250cc 4-stroke to the Talaria Sting R MX4. The instant torque is addictive, and being able to ride early mornings without disturbing neighbors is a total game changer.",
    model: "Talaria Sting R MX4",
    bikeModel: "Talaria Sting R MX4",
    verified: true
  },
  {
    id: "test-2",
    name: "Dave M.",
    author: "Dave M.",
    role: "Motocross Coach",
    rating: 5,
    comment: "Got the RFN Warrior for my 8-year-old son and an E Ride Pro SS for myself. Both bikes arrived in 3 days in solid steel crates. Fantastic build quality and customer service.",
    content: "Got the RFN Warrior for my 8-year-old son and an E Ride Pro SS for myself. Both bikes arrived in 3 days in solid steel crates. Fantastic build quality and customer service.",
    model: "E Ride Pro SS & RFN Warrior",
    bikeModel: "E Ride Pro SS & RFN Warrior",
    verified: true
  },
  {
    id: "test-3",
    name: "Sarah T.",
    author: "Sarah T.",
    role: "Commuter & Weekend Adventurer",
    rating: 5,
    comment: "The Sur-Ron Ultra Bee L1e is the best purchase I've made. I ride it to work during the week and hit the Welsh green lanes on Saturdays. Zero petrol costs and practically zero maintenance.",
    content: "The Sur-Ron Ultra Bee L1e is the best purchase I've made. I ride it to work during the week and hit the Welsh green lanes on Saturdays. Zero petrol costs and practically zero maintenance.",
    model: "Sur-Ron Ultra Bee Road-Legal",
    bikeModel: "Sur-Ron Ultra Bee Road-Legal",
    verified: true
  }
];

