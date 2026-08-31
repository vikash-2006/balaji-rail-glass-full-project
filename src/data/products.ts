export interface Collection {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  heroImage?: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  collection: string;
  price: number;
  description: string;
  longDescription: string;
  materials: string;
  dimensions?: string;
  images: string[];
  featured?: boolean;
  new?: boolean;
}

/* Local image paths — stored in public/images/ */
export const img = {
  heroFacade: "/images/hero_facade.jpg",
  heroWide: "/images/hero_wide.jpg",
  glassRailings: "/images/glass_railings.jpg",
  steelRailings: "/images/steel_railings.jpg",
  toughenedGlass: "/images/toughened_glass.jpg",
  glassDoors: "/images/glass_doors.jpg",
  aluminiumWindows: "/images/aluminium_windows.jpg",
  slidingWindows: "/images/sliding_windows.jpg",
  showerGlass: "/images/shower_glass.jpg",
  acpWork: "/images/acp_work.jpg",
  projectFacade: "/images/project_facade.jpg",
  projectGlassDoors: "/images/project_glass_doors.jpg",
  projectTerraceRailing: "/images/project_terrace_railing.jpg",
  projectWindows: "/images/project_windows.jpg",
  glassStaircaseRailing: "/images/glass_staircase_railing.jpg",
  ssBalconyRailing: "/images/ss_balcony_railing.jpg",
  cableRailing: "/images/cable_railing.jpg",
  wroughtIronRailing: "/images/wrought_iron_railing.jpg",
  msRailing: "/images/ms_railing.jpg",
  framelessGlassBalcony: "/images/frameless_glass_balcony.jpg",
  glassPartition: "/images/glass_partition.jpg",
  spiralStaircase: "/images/spiral_staircase.jpg",
  handrailDetail: "/images/handrail_detail.jpg",
  workshop: "/images/workshop.jpg",
  installation: "/images/installation.jpg",
};

/* Gallery pool — used on the home page and gallery page */
export const galleryImages: { src: string; caption: string }[] = [
  { src: img.glassStaircaseRailing, caption: "Frameless glass staircase railing" },
  { src: img.ssBalconyRailing, caption: "SS 304 balcony railing" },
  { src: img.framelessGlassBalcony, caption: "Frameless glass balcony" },
  { src: img.cableRailing, caption: "Steel cable terrace railing" },
  { src: img.wroughtIronRailing, caption: "Ornamental wrought iron railing" },
  { src: img.msRailing, caption: "MS powder coated railing" },
  { src: img.spiralStaircase, caption: "Spiral staircase with glass railing" },
  { src: img.glassRailings, caption: "Toughened glass railing system" },
  { src: img.steelRailings, caption: "Stainless steel railing" },
  { src: img.projectTerraceRailing, caption: "Terrace railing project" },
  { src: img.handrailDetail, caption: "Handrail and glass clamp detail" },
  { src: img.glassPartition, caption: "Office glass partition" },
  { src: img.glassDoors, caption: "Toughened glass doors" },
  { src: img.showerGlass, caption: "Shower glass enclosure" },
  { src: img.aluminiumWindows, caption: "Aluminium windows" },
  { src: img.slidingWindows, caption: "Slim sliding window system" },
  { src: img.acpWork, caption: "ACP cladding work" },
  { src: img.projectFacade, caption: "Structural glazing façade" },
  { src: img.projectGlassDoors, caption: "Entrance glass doors" },
  { src: img.projectWindows, caption: "Residential window project" },
  { src: img.workshop, caption: "In-house fabrication" },
  { src: img.installation, caption: "On-site installation" },
];

export const collections: Collection[] = [
  {
    id: "glass-railings",
    name: "Glass Railings",
    slug: "glass-railings",
    description: "Frameless and framed toughened glass railing systems",
    image: img.glassRailings,
    heroImage: img.glassStaircaseRailing,
  },
  {
    id: "steel-railings",
    name: "Steel Railings",
    slug: "steel-railings",
    description: "SS 304/316 railings with mirror or matte finish",
    image: img.steelRailings,
    heroImage: img.ssBalconyRailing,
  },
  {
    id: "iron-railings",
    name: "Iron & MS Railings",
    slug: "iron-railings",
    description: "Powder coated MS and ornamental wrought iron work",
    image: img.wroughtIronRailing,
    heroImage: img.msRailing,
  },
  {
    id: "staircase",
    name: "Staircase Systems",
    slug: "staircase",
    description: "Straight, curved and spiral staircase railings",
    image: img.spiralStaircase,
    heroImage: img.spiralStaircase,
  },
  {
    id: "glass-doors",
    name: "Glass Doors & Partitions",
    slug: "glass-doors",
    description: "Toughened doors, office partitions and shower enclosures",
    image: img.glassDoors,
    heroImage: img.glassPartition,
  },
  {
    id: "windows",
    name: "Aluminium Windows",
    slug: "windows",
    description: "Sliding, casement and slim-profile window systems",
    image: img.aluminiumWindows,
    heroImage: img.slidingWindows,
  },
  {
    id: "facade",
    name: "Façade & ACP",
    slug: "facade",
    description: "Structural glazing and aluminium composite cladding",
    image: img.acpWork,
    heroImage: img.projectFacade,
  },
  {
    id: "canopy",
    name: "Canopy & Skylight",
    slug: "canopy",
    description: "Glass canopies, skylights and shed structures",
    image: img.projectFacade,
    heroImage: img.heroFacade,
  },
];

export const products: Product[] = [
  // Glass Railings
  {
    id: "frameless-spigot-railing",
    name: "Frameless Spigot Glass Railing",
    slug: "frameless-spigot-glass-railing",
    collection: "glass-railings",
    price: 1250,
    description: "12mm toughened glass on polished SS spigots",
    longDescription:
      "Our signature frameless system uses 12mm toughened glass held by mirror-polished stainless steel spigots — no top rail, no visible frame, only the view. Every panel is heat-soaked, edge-polished and drilled before tempering, then set on site with precision shims for a perfectly level line.",
    materials: "12mm toughened glass, SS 316 spigots",
    dimensions: "Standard height 1000mm · priced per running foot",
    images: [img.framelessGlassBalcony, img.glassRailings],
    featured: true,
  },
  {
    id: "glass-staircase-railing",
    name: "Glass Staircase Railing",
    slug: "glass-staircase-railing",
    collection: "glass-railings",
    price: 1450,
    description: "Raked glass panels with a brushed steel handrail",
    longDescription:
      "Designed for straight and dog-leg staircases, each glass panel is cut to the exact rake of your steps and capped with a continuous brushed stainless handrail. The result is a light, open stair that still meets structural load requirements.",
    materials: "12mm toughened glass, SS 304 handrail",
    dimensions: "Made to measure · priced per running foot",
    images: [img.glassStaircaseRailing, img.handrailDetail],
    featured: true,
  },
  {
    id: "channel-base-railing",
    name: "Base Channel Glass Railing",
    slug: "base-channel-glass-railing",
    collection: "glass-railings",
    price: 1650,
    description: "Aluminium base channel with a seamless glass line",
    longDescription:
      "A structural aluminium base channel is anchored to the slab and the glass is dry-glazed into it, giving a completely uninterrupted glass line. Ideal for terraces, pool decks and premium balconies where a clean edge matters.",
    materials: "Aluminium base channel, 13.52mm laminated glass",
    dimensions: "Standard height 1100mm · priced per running foot",
    images: [img.framelessGlassBalcony, img.projectTerraceRailing],
    new: true,
  },
  // Steel Railings
  {
    id: "ss-balcony-railing",
    name: "SS 304 Balcony Railing",
    slug: "ss-304-balcony-railing",
    collection: "steel-railings",
    price: 850,
    description: "Mirror-finish stainless railing with glass infill",
    longDescription:
      "Our most requested balcony system: 2\" stainless posts and top rail with a toughened glass or steel infill. TIG welded, ground smooth and buffed to a mirror finish that stays bright for years in Indian weather.",
    materials: "SS 304 pipe and flats, optional 8mm glass infill",
    dimensions: "Height 1000mm · priced per running foot",
    images: [img.ssBalconyRailing, img.steelRailings],
    featured: true,
  },
  {
    id: "ss-cable-railing",
    name: "Stainless Cable Railing",
    slug: "stainless-cable-railing",
    collection: "steel-railings",
    price: 780,
    description: "Tensioned wire rope infill for open views",
    longDescription:
      "Horizontal 4mm stainless wire ropes tensioned between SS posts — minimal, wind-friendly and perfect for terraces and farmhouse decks where you want the view unbroken.",
    materials: "SS 316 wire rope, SS 304 posts",
    dimensions: "Height 1000mm · priced per running foot",
    images: [img.cableRailing, img.handrailDetail],
  },
  {
    id: "ss-handrail",
    name: "Wall Mounted SS Handrail",
    slug: "wall-mounted-ss-handrail",
    collection: "steel-railings",
    price: 420,
    description: "Continuous handrail on concealed brackets",
    longDescription:
      "A slim 50mm stainless handrail on concealed wall brackets, with bent returns and welded joints polished until invisible. Comfortable to grip and easy to keep clean.",
    materials: "SS 304 tube, concealed brackets",
    dimensions: "Made to measure · priced per running foot",
    images: [img.handrailDetail, img.steelRailings],
  },
  // Iron / MS
  {
    id: "ms-powder-coated-railing",
    name: "MS Powder Coated Railing",
    slug: "ms-powder-coated-railing",
    collection: "iron-railings",
    price: 480,
    description: "Matte black steel railing, built to last",
    longDescription:
      "Mild steel sections cut, welded and finished with a seven-tank pre-treatment before powder coating. A hard-wearing, budget-friendly railing for stairs, balconies and boundary work.",
    materials: "MS box sections, epoxy powder coating",
    dimensions: "Height 1000mm · priced per running foot",
    images: [img.msRailing, img.steelRailings],
  },
  {
    id: "wrought-iron-railing",
    name: "Ornamental Wrought Iron Railing",
    slug: "ornamental-wrought-iron-railing",
    collection: "iron-railings",
    price: 720,
    description: "Hand-forged scrollwork for classic interiors",
    longDescription:
      "Traditional forged scrolls, twists and finials assembled by our senior fabricators. Each panel is hand-detailed, so no two runs are identical — ideal for heritage bungalows and villa staircases.",
    materials: "Forged mild steel, PU enamel finish",
    dimensions: "Made to measure · priced per running foot",
    images: [img.wroughtIronRailing, img.msRailing],
  },
  {
    id: "ms-grill-gate",
    name: "MS Grill Gate",
    slug: "ms-grill-gate",
    collection: "iron-railings",
    price: 550,
    description: "Secure gates and window grills",
    longDescription:
      "Heavy-gauge MS gates and grills fabricated to your opening sizes, with smooth-running hinges and rust-protected finishes. Designs from plain modern bars to decorative panels.",
    materials: "MS square bars and sections",
    dimensions: "Made to measure · priced per square foot",
    images: [img.msRailing, img.projectWindows],
  },
  // Staircase
  {
    id: "spiral-staircase",
    name: "Spiral Staircase with Glass Railing",
    slug: "spiral-staircase-glass-railing",
    collection: "staircase",
    price: 2200,
    description: "Curved steel stringer with bent glass panels",
    longDescription:
      "A complete staircase package: rolled steel stringer, hardwood or stone treads and curved toughened glass railing with a matching bent handrail. Engineered, shop-fitted and installed by our own team.",
    materials: "Rolled MS stringer, curved toughened glass, SS handrail",
    dimensions: "Project specific · priced per running foot",
    images: [img.spiralStaircase, img.glassStaircaseRailing],
    featured: true,
  },
  {
    id: "floating-stair-railing",
    name: "Floating Stair Railing",
    slug: "floating-stair-railing",
    collection: "staircase",
    price: 1750,
    description: "Side-mounted glass for cantilever staircases",
    longDescription:
      "Point-fixed glass on side-mounted standoffs, engineered for cantilever and floating tread staircases where nothing can be fixed into the step surface.",
    materials: "13.52mm laminated glass, SS standoffs",
    dimensions: "Made to measure · priced per running foot",
    images: [img.glassStaircaseRailing, img.spiralStaircase],
    new: true,
  },
  // Glass doors & partitions
  {
    id: "toughened-glass-door",
    name: "Toughened Glass Door",
    slug: "toughened-glass-door",
    collection: "glass-doors",
    price: 620,
    description: "12mm frameless door with patch fittings",
    longDescription:
      "Frameless 12mm toughened door with floor spring, patch fittings and your choice of handle. Suitable for showrooms, clinics, offices and premium entrances.",
    materials: "12mm toughened glass, SS patch fittings",
    dimensions: "Made to measure · priced per square foot",
    images: [img.glassDoors, img.projectGlassDoors],
    featured: true,
  },
  {
    id: "office-glass-partition",
    name: "Office Glass Partition",
    slug: "office-glass-partition",
    collection: "glass-doors",
    price: 480,
    description: "Slim-framed partitions with frosted banding",
    longDescription:
      "Single or double glazed partitions in slim black aluminium framing, with optional acoustic interlayer and frosted film banding for privacy. Cabins go up fast with minimal site dust.",
    materials: "10mm toughened glass, slim aluminium frame",
    dimensions: "Made to measure · priced per square foot",
    images: [img.glassPartition, img.glassDoors],
  },
  {
    id: "shower-enclosure",
    name: "Shower Glass Enclosure",
    slug: "shower-glass-enclosure",
    collection: "glass-doors",
    price: 560,
    description: "Frameless enclosure with anti-stain coating",
    longDescription:
      "Frameless 10mm shower partitions with heavy-duty hinges, silicone-free seals and an optional nano coating that keeps hard-water stains off the glass.",
    materials: "10mm toughened glass, SS 316 hardware",
    dimensions: "Made to measure · priced per square foot",
    images: [img.showerGlass, img.toughenedGlass],
  },
  {
    id: "toughened-glass-panels",
    name: "Toughened Glass Panels",
    slug: "toughened-glass-panels",
    collection: "glass-doors",
    price: 320,
    description: "Cut, polished and tempered to your sizes",
    longDescription:
      "Clear, tinted, frosted and reflective toughened glass supplied in any size with polished edges and cut-outs. Heat-soak tested batches available for façade and railing use.",
    materials: "6mm–19mm toughened glass",
    dimensions: "Custom sizes · priced per square foot",
    images: [img.toughenedGlass, img.glassDoors],
  },
  // Windows
  {
    id: "aluminium-sliding-window",
    name: "Aluminium Sliding Window",
    slug: "aluminium-sliding-window",
    collection: "windows",
    price: 520,
    description: "Two and three track systems with mesh",
    longDescription:
      "Powder-coated aluminium sliding windows with EPDM gaskets, stainless rollers and an optional mosquito mesh track. Smooth to operate and sealed against dust and rain.",
    materials: "Aluminium profile, 5mm glass, SS rollers",
    dimensions: "Made to measure · priced per square foot",
    images: [img.slidingWindows, img.aluminiumWindows],
    featured: true,
  },
  {
    id: "casement-window",
    name: "Casement Window System",
    slug: "casement-window-system",
    collection: "windows",
    price: 640,
    description: "Openable sash with multi-point locking",
    longDescription:
      "Side-hung and top-hung casement windows with friction stays and multi-point locking, available in slim profiles and dark anodised finishes for a sharper look.",
    materials: "Aluminium profile, double glazing option",
    dimensions: "Made to measure · priced per square foot",
    images: [img.aluminiumWindows, img.projectWindows],
  },
  {
    id: "slim-sliding-door",
    name: "Slim Profile Sliding Door",
    slug: "slim-profile-sliding-door",
    collection: "windows",
    price: 890,
    description: "Large panes with minimal sightlines",
    longDescription:
      "Big-span sliding doors with 25mm sightlines for living rooms and terraces. Heavy tandem rollers carry panels up to 3m tall while staying light to the hand.",
    materials: "Slim aluminium profile, 8mm+8mm glass",
    dimensions: "Made to measure · priced per square foot",
    images: [img.slidingWindows, img.glassDoors],
    new: true,
  },
  // Façade & ACP
  {
    id: "structural-glazing",
    name: "Structural Glazing Façade",
    slug: "structural-glazing-facade",
    collection: "facade",
    price: 950,
    description: "Unitised glass façade with concealed framing",
    longDescription:
      "Engineered structural glazing with concealed aluminium framing, structural silicone and reflective or DGU glass. Delivered with shop drawings, wind-load calculations and a certified installation crew.",
    materials: "Aluminium framing, reflective / DGU glass",
    dimensions: "Project specific · priced per square foot",
    images: [img.projectFacade, img.heroFacade],
    featured: true,
  },
  {
    id: "acp-cladding",
    name: "ACP Cladding",
    slug: "acp-cladding",
    collection: "facade",
    price: 240,
    description: "Aluminium composite panel elevation work",
    longDescription:
      "Grooved and routed ACP cladding over an aluminium substructure — sharp shadow lines, clean joints and a finish that keeps its colour through the seasons.",
    materials: "4mm ACP sheet, aluminium substructure",
    dimensions: "Project specific · priced per square foot",
    images: [img.acpWork, img.projectFacade],
  },
  {
    id: "glass-canopy",
    name: "Glass Canopy & Skylight",
    slug: "glass-canopy-skylight",
    collection: "canopy",
    price: 780,
    description: "Laminated canopies on steel or tension rods",
    longDescription:
      "Entrance canopies and skylights in laminated safety glass carried on stainless tension rods or a steel frame, with concealed drainage and full weather sealing.",
    materials: "13.52mm laminated glass, SS tension rods",
    dimensions: "Project specific · priced per square foot",
    images: [img.heroFacade, img.projectFacade],
  },
  {
    id: "polycarbonate-shed",
    name: "Polycarbonate Shed",
    slug: "polycarbonate-shed",
    collection: "canopy",
    price: 320,
    description: "Parking and terrace shed structures",
    longDescription:
      "Lightweight parking, terrace and walkway sheds in multiwall or solid polycarbonate on a powder-coated steel frame — UV stable and rain-tight.",
    materials: "Polycarbonate sheet, MS powder coated frame",
    dimensions: "Project specific · priced per square foot",
    images: [img.projectTerraceRailing, img.msRailing],
  },
];

export const getProductBySlug = (slug: string) =>
  products.find((p) => p.slug === slug);

export const getProductsByCollection = (collection: string) =>
  products.filter((p) => p.collection === collection);

export const getFeaturedProducts = () => products.filter((p) => p.featured);

export const getNewProducts = () => products.filter((p) => p.new);

export const getCollectionBySlug = (slug: string) =>
  collections.find((c) => c.slug === slug);

export const getRelatedProducts = (productId: string, limit = 4) => {
  const current = products.find((p) => p.id === productId);
  if (!current) return products.slice(0, limit);
  const sameCollection = products.filter(
    (p) => p.collection === current.collection && p.id !== productId
  );
  const others = products.filter(
    (p) => p.collection !== current.collection && p.id !== productId
  );
  return [...sameCollection, ...others].slice(0, limit);
};
