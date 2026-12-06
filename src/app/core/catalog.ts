export type CategoryId = 'beds' | 'headboards' | 'kids' | 'sofas' | 'media-walls' | 'furniture';

export interface Category {
  id: CategoryId;
  name: string;
  blurb: string;
  image: string;
}

export interface Option {
  id: string;
  label: string;
  detail?: string;
  /** Added to the base price. */
  delta: number;
}

export interface Finish {
  id: string;
  name: string;
  hex: string;
}

export interface Product {
  /** Labels for the two measurements a customer enters for a custom size. */
  dims?: [string, string];
  slug: string;
  name: string;
  category: CategoryId;
  tagline: string;
  description: string;
  basePrice: number;
  images: string[];
  sizes: Option[];
  finishes: Finish[];
  addons: Option[];
  features: string[];
  specs: { label: string; value: string }[];
  leadTime: string;
  isNew?: boolean;
}

const img = (n: string) => `img/${n}.webp`;

/* ---------------- finishes ---------------- */
export const FABRICS: Finish[] = [
  { id: 'ivory-boucle', name: 'Ivory Bouclé', hex: '#ece6dc' },
  { id: 'sand', name: 'Sand Velvet', hex: '#cdbba3' },
  { id: 'dove', name: 'Dove Grey Velvet', hex: '#b0afab' },
  { id: 'charcoal', name: 'Charcoal Velvet', hex: '#3d3d40' },
  { id: 'emerald', name: 'Emerald Velvet', hex: '#1f4d3a' },
  { id: 'navy', name: 'Midnight Navy', hex: '#24314f' },
  { id: 'blush', name: 'Blush Pink', hex: '#e5c1bc' },
];
const KIDS_FABRICS: Finish[] = [
  { id: 'blush', name: 'Blush Pink', hex: '#e8bfc2' },
  { id: 'lilac', name: 'Lilac', hex: '#c6b5dc' },
  { id: 'sky', name: 'Sky Blue', hex: '#9cc4cf' },
  { id: 'dove', name: 'Dove Grey', hex: '#b0afab' },
  { id: 'navy', name: 'Midnight Navy', hex: '#24314f' },
  { id: 'ivory-boucle', name: 'Ivory Bouclé', hex: '#ece6dc' },
];
const WOOD: Finish[] = [
  { id: 'oak', name: 'Natural Oak', hex: '#c49a6c' },
  { id: 'smoked', name: 'Smoked Oak', hex: '#6b4a32' },
  { id: 'white', name: 'Matte White', hex: '#f2f2f0' },
  { id: 'charcoal', name: 'Charcoal', hex: '#36373a' },
  { id: 'marble', name: 'Calacatta Marble', hex: '#e9e6e1' },
];

/* ---------------- size ladders ---------------- */
const BED_SIZES: Option[] = [
  { id: 'single', label: 'Single', detail: '92 × 188 cm', delta: -1200 },
  { id: 'three-quarter', label: '¾', detail: '107 × 188 cm', delta: -800 },
  { id: 'double', label: 'Double', detail: '137 × 188 cm', delta: 0 },
  { id: 'queen', label: 'Queen', detail: '152 × 188 cm', delta: 650 },
  { id: 'king', label: 'King', detail: '183 × 188 cm', delta: 1650 },
];
const KIDS_SIZES: Option[] = [
  { id: 'single', label: 'Single', detail: '92 × 188 cm', delta: 0 },
  { id: 'three-quarter', label: '¾', detail: '107 × 188 cm', delta: 600 },
  { id: 'double', label: 'Double', detail: '137 × 188 cm', delta: 1400 },
];
const HEADBOARD_SIZES: Option[] = [
  { id: 'double', label: 'Double', detail: '140 cm wide', delta: 0 },
  { id: 'queen', label: 'Queen', detail: '155 cm wide', delta: 350 },
  { id: 'king', label: 'King', detail: '185 cm wide', delta: 850 },
  { id: 'wall', label: 'Full wall', detail: 'Measured on site', delta: 3800 },
];
const SOFA_SIZES: Option[] = [
  { id: '2', label: '2-Seater', detail: '180 cm', delta: 0 },
  { id: '3', label: '3-Seater', detail: '230 cm', delta: 2600 },
  { id: 'chaise', label: 'Chaise', detail: '280 × 160 cm', delta: 6200 },
  { id: 'corner', label: 'Corner', detail: '280 × 280 cm', delta: 9800 },
];
const WALL_SIZES: Option[] = [
  { id: '2.4', label: '2.4 m', detail: 'Up to 65″ TV', delta: 0 },
  { id: '3.0', label: '3.0 m', detail: 'Up to 75″ TV', delta: 3500 },
  { id: '3.6', label: '3.6 m', detail: 'Up to 85″ TV', delta: 7200 },
  { id: 'custom', label: 'Full wall', detail: 'Measured on site', delta: 12500 },
];

/* ---------------- add-ons ---------------- */
const BED_ADDONS: Option[] = [
  { id: 'ottoman', label: 'Ottoman lift storage', detail: 'Gas-lift base with full-size storage', delta: 1850 },
  { id: 'bench', label: 'Matching bench', detail: 'Channel-tufted, same fabric', delta: 2400 },
  { id: 'pedestals', label: 'Pair of floating pedestals', detail: 'Wall-mounted, one drawer each', delta: 2900 },
  { id: 'install', label: 'Delivery & assembly', detail: 'Placed, assembled, packaging removed', delta: 650 },
];
const HEADBOARD_ADDONS: Option[] = [
  { id: 'lights', label: 'Integrated reading lights', detail: 'Pair, with USB-C', delta: 950 },
  { id: 'led', label: 'LED halo backlight', detail: 'Warm-white, dimmable', delta: 1250 },
  { id: 'install', label: 'Wall mounting', detail: 'Measured, levelled, fixed', delta: 750 },
];
const SOFA_ADDONS: Option[] = [
  { id: 'plinth', label: 'Oak plinth base', delta: 1400 },
  { id: 'cushions', label: 'Set of 3 scatter cushions', delta: 650 },
  { id: 'install', label: 'Delivery & placement', delta: 650 },
];
const WALL_ADDONS: Option[] = [
  { id: 'led', label: 'Concealed LED lighting', detail: 'Warm-white strip, dimmable', delta: 1650 },
  { id: 'shelves', label: 'Lit display shelving', delta: 3200 },
  { id: 'cable', label: 'Hidden cable management', delta: 850 },
  { id: 'install', label: 'Installation', detail: 'Our team installs on site', delta: 0 },
];

const bed = (p: Partial<Product> & Pick<Product, 'slug' | 'name' | 'tagline' | 'description' | 'basePrice' | 'images'>): Product => ({
  category: 'beds',
  sizes: BED_SIZES,
  finishes: FABRICS,
  addons: BED_ADDONS,
  features: [],
  specs: [
    { label: 'Frame', value: 'Kiln-dried pine with reinforced centre rail' },
    { label: 'Base', value: 'Solid slatted or board base, mattress-ready' },
    { label: 'Upholstery', value: 'High-density foam with fibre wrap' },
    { label: 'Mattress', value: 'Sold separately' },
  ],
  leadTime: '10–14 working days',
  ...p,
});

/* ---------------- products ---------------- */
const RAW: Product[] = [
  bed({
    slug: 'aurelia',
    name: 'Aurelia',
    tagline: 'Deep channels. Endless comfort.',
    description:
      'Our signature bed. Plump, hand-stitched channels wrap the headboard and footboard, framing your mattress like a soft sculpture. Built to order in the size and fabric you choose.',
    basePrice: 8950,
    isNew: true,
    images: [img('bed-channel-cream-suite'), img('bed-white-channel-wide'), img('bed-channel-ivory'), img('bed-channel-white-workshop')],
    features: ['Wraparound channel-tufted footboard', 'Extra-tall 140 cm headboard', 'Hand-stitched in our workshop', 'Every fabric, every size'],
  }),
  bed({
    slug: 'nimbus',
    name: 'Nimbus',
    tagline: 'A cloud with an oak horizon.',
    description:
      'Rounded bouclé softness on a floating oak plinth. Nimbus pairs a cushioned headboard with wing panels that hug your bedside tables.',
    basePrice: 7600,
    isNew: true,
    images: [img('bed-cloud-oak'), img('bed-cream-leather-trim'), img('bed-cube-boucle')],
    finishes: FABRICS.slice(0, 4),
    features: ['Solid oak plinth', 'Bouclé or velvet', 'Integrated headboard wings', 'Floating look, solid build'],
  }),
  bed({
    slug: 'coral',
    name: 'Coral',
    tagline: 'Scalloped, statement, serene.',
    description:
      'Graduated scallop panels rise from the frame like a shell. Coral turns the bed into the centrepiece of the room — in soft neutrals or bold blush.',
    basePrice: 7250,
    images: [img('bed-scallop-ivory'), img('bed-blush-scallop'), img('bed-silver-scallop')],
    features: ['Seven sculpted scallop panels', 'Floor-standing headboard', 'Padded side rails', 'Available up to King'],
  }),
  bed({
    slug: 'monarch',
    name: 'Monarch',
    tagline: 'Tall panels. Quiet luxury.',
    description:
      'Four oversized vertical panels and a clean, low base. Monarch is restraint done beautifully — the bed that works in every room.',
    basePrice: 5800,
    images: [img('bed-panel-grey'), img('bed-white-wings'), img('bed-sleigh-cream')],
    features: ['Panelled 130 cm headboard', 'Optional wingback sides', 'Low-profile padded base', 'Our best value'],
  }),
  bed({
    slug: 'regent',
    name: 'Regent',
    tagline: 'Classic Chesterfield, made modern.',
    description:
      'Deep diamond buttoning on a curved headboard and matching footboard. Regent brings hotel-suite grandeur home.',
    basePrice: 9400,
    images: [img('bed-chesterfield'), img('headboard-tufted-black')],
    features: ['Hand-buttoned diamond tufting', 'Curved crown headboard', 'Buttoned footboard', 'Velvet or bouclé'],
  }),
  bed({
    slug: 'vault',
    name: 'Vault',
    tagline: 'All the storage. None of the clutter.',
    description:
      'A full gas-lift ottoman base hides a whole wardrobe’s worth of space beneath your mattress. Lifts with one hand, closes softly.',
    basePrice: 7950,
    images: [img('bed-ottoman-lift'), img('bed-ottoman-beige'), img('bed-charcoal-ottoman')],
    addons: BED_ADDONS.filter((a) => a.id !== 'ottoman'),
    features: ['Gas-lift ottoman included', 'Full-footprint storage', 'Soft-close struts', 'Channel or plain headboard'],
  }),
  bed({
    slug: 'grand-channel',
    name: 'Grand Channel',
    tagline: 'Wall to wall. Floor to ceiling.',
    description:
      'An extra-wide channel headboard that spans the wall and wraps your pedestals. Pair with a matching base for a fully tailored suite.',
    basePrice: 11900,
    images: [img('bed-emerald-channel'), img('bed-taupe-channel'), img('bed-grey-wall-panel'), img('bed-channel-grey-wide'), img('bed-channel-sand')],
    features: ['Headboard up to 3.2 m wide', 'Wraps bedside tables', 'Rich velvet palette', 'Made to your wall'],
  }),
  bed({
    slug: 'suite',
    name: 'Suite',
    tagline: 'The five-star bedroom, complete.',
    description:
      'Bed, wall-height headboard, floating pedestals and a channel bench — designed together, installed together. Suite is a whole room in one order.',
    basePrice: 16500,
    images: [img('bed-hotel-suite'), img('bed-suite-bench'), img('bed-leather-frame-bench'), img('bed-marble-square')],
    addons: BED_ADDONS.filter((a) => a.id !== 'bench' && a.id !== 'pedestals'),
    features: ['Bench & pedestals included', 'Optional LED wall panels', 'Design consultation included', 'Installed by our team'],
  }),

  /* ---------- kids ---------- */
  {
    slug: 'petal',
    name: 'Petal',
    category: 'kids',
    tagline: 'Sweet dreams, in full bloom.',
    description:
      'Rounded petal panels in soft pastel tones. Petal grows with your child — choose a single today and the same design in a double later.',
    basePrice: 5400,
    images: [img('bed-kids-pastel'), img('bed-kids-pink-arch')],
    sizes: KIDS_SIZES,
    finishes: KIDS_FABRICS,
    addons: BED_ADDONS.filter((a) => a.id !== 'bench'),
    features: ['Mix up to three colours', 'Rounded, child-safe edges', 'Wipe-clean fabrics', 'Optional storage base'],
    specs: [
      { label: 'Frame', value: 'Kiln-dried pine' },
      { label: 'Edges', value: 'Fully padded, no hard corners' },
      { label: 'Fabric', value: 'Stain-resistant, easy-clean velvet' },
    ],
    leadTime: '10–14 working days',
    isNew: true,
  },
  {
    slug: 'twin-scallop',
    name: 'Twin Scallop',
    category: 'kids',
    tagline: 'Two beds. One shared story.',
    description:
      'A continuous scalloped headboard that spans two singles — perfect for siblings and sleepovers.',
    basePrice: 9800,
    images: [img('bed-twin-blue-scallop'), img('bed-kids-grey-scallop'), img('bed-twin-charcoal')],
    sizes: [
      { id: '2-single', label: '2 × Single', detail: 'Shared headboard', delta: 0 },
      { id: '2-34', label: '2 × ¾', detail: 'Shared headboard', delta: 1500 },
    ],
    finishes: KIDS_FABRICS,
    addons: BED_ADDONS.filter((a) => a.id !== 'bench'),
    features: ['One headboard, two beds', 'Optional shared pedestal', 'Kid-proof fabrics', 'Any colour'],
    specs: [
      { label: 'Headboard', value: 'Up to 2.4 m wide, wall mounted' },
      { label: 'Bases', value: 'Two upholstered bases' },
    ],
    leadTime: '12–15 working days',
  },

  /* ---------- headboards ---------- */
  {
    slug: 'chevron-wall',
    name: 'Chevron Wall',
    category: 'headboards',
    tagline: 'Turn the wall into art.',
    description:
      'Upholstered chevron panels running floor to ceiling, flanked by fluted columns and warm sconces. A feature wall you can lean on.',
    basePrice: 6900,
    images: [img('headboard-chevron-wall'), img('headboard-navy-wall')],
    sizes: HEADBOARD_SIZES,
    finishes: FABRICS,
    addons: HEADBOARD_ADDONS,
    features: ['Floor-to-ceiling option', 'Acoustic softening', 'Wall-mounted, no legs', 'Pairs with any base'],
    specs: [
      { label: 'Panels', value: 'MDF backed, high-density foam' },
      { label: 'Mounting', value: 'French cleat, concealed' },
    ],
    leadTime: '10–14 working days',
  },
  {
    slug: 'halo',
    name: 'Halo',
    category: 'headboards',
    tagline: 'Floating oak. Soft light.',
    description:
      'An upholstered panel framed in oak, with floating pedestals and integrated reading lights. Calm, built-in, hotel-grade.',
    basePrice: 7800,
    images: [img('headboard-floating-oak'), img('headboard-oak-frame'), img('headboard-panel-lights')],
    sizes: HEADBOARD_SIZES,
    finishes: FABRICS.slice(0, 4),
    addons: HEADBOARD_ADDONS,
    features: ['Oak or walnut frame', 'Floating pedestals included', 'Plug & USB-C points', 'Concealed wiring'],
    specs: [
      { label: 'Frame', value: 'Oak-veneer board' },
      { label: 'Pedestals', value: 'Wall-hung, soft-close drawer' },
    ],
    leadTime: '12–15 working days',
    isNew: true,
  },
  {
    slug: 'wingback',
    name: 'Wingback',
    category: 'headboards',
    tagline: 'Simply channelled. Simply right.',
    description: 'A freestanding channel headboard with gentle wings. Upgrade an existing base in an afternoon.',
    basePrice: 3400,
    images: [img('headboard-studio')],
    sizes: HEADBOARD_SIZES.slice(0, 3),
    finishes: FABRICS,
    addons: HEADBOARD_ADDONS.filter((a) => a.id !== 'led'),
    features: ['Fits any standard base', 'Bolt-on or wall mount', 'Ships in 7 days', 'Every fabric'],
    specs: [{ label: 'Height', value: '120 cm' }],
    leadTime: '5–7 working days',
  },

  /* ---------- sofas ---------- */
  {
    slug: 'ripple',
    name: 'Ripple',
    category: 'sofas',
    tagline: 'Channel-tufted, cloud-soft.',
    description:
      'Our channel-tufted sofa with rolled arms and a slim oak plinth. From an intimate two-seater to a full corner — every Ripple is built to fit your room.',
    basePrice: 8900,
    images: [img('sofa-channel-studio'), img('sofa-channel-white'), img('sofa-loveseat-workshop')],
    sizes: SOFA_SIZES,
    finishes: FABRICS,
    addons: SOFA_ADDONS,
    features: ['Rolled channel arms', 'Feather-wrap seat cushions', 'Optional oak plinth', 'Configurable lengths'],
    specs: [
      { label: 'Seat height', value: '44 cm' },
      { label: 'Depth', value: '95 cm' },
      { label: 'Frame', value: 'Hardwood with webbed suspension' },
    ],
    leadTime: '14–18 working days',
  },
  {
    slug: 'ripple-lounge',
    name: 'Ripple Lounge',
    category: 'sofas',
    tagline: 'Room for everyone.',
    description: 'Ripple, extended. L-shaped and chaise configurations for family movie nights and slow Sundays.',
    basePrice: 15900,
    images: [img('sofa-corner-boucle'), img('sofa-corner-cream'), img('sofa-chaise-sand'), img('sofa-chaise-wide'), img('sofa-top-view')],
    sizes: SOFA_SIZES.slice(2),
    finishes: FABRICS,
    addons: SOFA_ADDONS,
    features: ['Left or right chaise', 'Modular corner', 'Bouclé or velvet', 'Measured to your room'],
    specs: [
      { label: 'Seat height', value: '44 cm' },
      { label: 'Depth', value: '100 cm' },
    ],
    leadTime: '15–20 working days',
    isNew: true,
  },

  /* ---------- media walls ---------- */
  {
    slug: 'slat-wall',
    name: 'Slat Media Wall',
    category: 'media-walls',
    tagline: 'Warm oak rhythm.',
    description:
      'Fluted oak slats, a floating console and concealed cabling. The Slat Wall makes your TV disappear into the architecture.',
    basePrice: 14500,
    images: [img('tvwall-oak-slat'), img('tvwall-herringbone'), img('tvwall-charcoal-oak'), img('tvwall-grey-slat')],
    sizes: WALL_SIZES,
    finishes: WOOD,
    addons: WALL_ADDONS,
    features: ['Acoustic slat panels', 'Floating console', 'Hidden cable runs', 'Designed to your wall'],
    specs: [
      { label: 'Materials', value: 'Oak-veneer slats, melamine carcass' },
      { label: 'Console', value: 'Push-to-open doors' },
    ],
    leadTime: '3–4 weeks incl. site measure',
  },
  {
    slug: 'marble-glow',
    name: 'Marble Glow',
    category: 'media-walls',
    tagline: 'Stone, light and shadow.',
    description:
      'A marble-effect feature panel, backlit with warm LED and framed by slats. The cinematic centrepiece for your lounge.',
    basePrice: 18900,
    isNew: true,
    images: [img('tvwall-marble-led'), img('tvwall-marble-gold'), img('tvwall-marble-slat')],
    sizes: WALL_SIZES,
    finishes: WOOD,
    addons: WALL_ADDONS.filter((a) => a.id !== 'led'),
    features: ['LED halo included', 'Large-format marble panel', 'Gold or black trims', 'Floating console'],
    specs: [{ label: 'Lighting', value: 'Dimmable warm-white LED' }],
    leadTime: '3–4 weeks incl. site measure',
  },
  {
    slug: 'gallery-wall',
    name: 'Gallery Wall',
    category: 'media-walls',
    tagline: 'Everything in its place.',
    description:
      'A full media wall with lit glass cabinets, display shelving and generous storage. Designed around the way you live.',
    basePrice: 22500,
    images: [img('tvwall-cabinet-suite'), img('tvwall-glass-cabinet'), img('tvwall-gallery'), img('tvwall-stone-dark'), img('tvwall-black-gloss'), img('tvwall-white-frame'), img('tvwall-oak-shelves')],
    sizes: WALL_SIZES,
    finishes: WOOD,
    addons: WALL_ADDONS,
    features: ['Lit glass display cabinets', 'Full-height storage', 'Framed TV surround', 'Fully bespoke'],
    specs: [{ label: 'Cabinets', value: 'Soft-close, tinted glass' }],
    leadTime: '4–5 weeks incl. site measure',
  },

  /* ---------- furniture ---------- */
  {
    slug: 'wave-pedestal',
    name: 'Wave Pedestal',
    category: 'furniture',
    tagline: 'A bedside table with a curve.',
    description: 'Interlocking curved fronts in gloss white and oak. Two soft-close drawers.',
    basePrice: 2450,
    images: [img('pedestal-wave')],
    sizes: [
      { id: '1', label: 'Single', delta: 0 },
      { id: '2', label: 'Pair', delta: 2250 },
    ],
    finishes: WOOD.slice(0, 3),
    addons: [],
    features: ['Two soft-close drawers', 'Gloss & oak contrast', 'Matches every bed'],
    specs: [{ label: 'Size', value: '55 × 45 × 55 cm' }],
    leadTime: '7–10 working days',
  },
];

/** Measurement labels per category, used for custom sizes. */
const DIMS: Record<CategoryId, [string, string]> = {
  beds: ['Width', 'Length'],
  kids: ['Width', 'Length'],
  headboards: ['Width', 'Height'],
  sofas: ['Length', 'Depth'],
  'media-walls': ['Wall width', 'Wall height'],
  furniture: ['Width', 'Height'],
};

/** Every product can be made to any size: add a "Custom size" option priced like the largest standard size. */
export const PRODUCTS: Product[] = RAW.map((p) => {
  const hasCustom = p.sizes.some((s) => s.id === 'custom');
  const sizes = hasCustom
    ? p.sizes.map((s) => (s.id === 'custom' ? { ...s, label: 'Custom size', detail: 'Your exact measurements' } : s))
    : [...p.sizes, { id: 'custom', label: 'Custom size', detail: 'Your exact measurements', delta: Math.max(...p.sizes.map((s) => s.delta)) + 500 }];
  return { ...p, sizes, dims: p.dims ?? DIMS[p.category] };
});

export const CATEGORIES: Category[] = [
  { id: 'beds', name: 'Beds', blurb: 'Upholstered, made to order', image: img('bed-channel-cream-suite') },
  { id: 'headboards', name: 'Headboards', blurb: 'Feature walls & panels', image: img('headboard-chevron-wall') },
  { id: 'kids', name: 'Kids', blurb: 'Playful, safe, grows with them', image: img('bed-kids-pastel') },
  { id: 'sofas', name: 'Sofas', blurb: 'Channel-tufted comfort', image: img('sofa-channel-studio') },
  { id: 'media-walls', name: 'Media Walls', blurb: 'TV walls, designed & installed', image: img('tvwall-marble-led') },
  { id: 'furniture', name: 'Pedestals', blurb: 'Finishing touches', image: img('pedestal-wave') },
];

export function findProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function categoryName(id: CategoryId): string {
  return CATEGORIES.find((c) => c.id === id)?.name ?? id;
}

/** Lowest price across the size ladder. */
export function fromPrice(p: Product): number {
  return p.basePrice + Math.min(0, ...p.sizes.map((s) => s.delta));
}

export interface GalleryItem {
  src: string;
  tag: 'Bedrooms' | 'Kids' | 'Living' | 'Workshop';
  caption: string;
}

export const GALLERY: GalleryItem[] = [
  { src: img('bed-hotel-suite'), tag: 'Bedrooms', caption: 'Suite with LED wall panels' },
  { src: img('tvwall-marble-led'), tag: 'Living', caption: 'Marble Glow media wall' },
  { src: img('bed-kids-pastel'), tag: 'Kids', caption: 'Petal in blush & lilac' },
  { src: img('bed-emerald-channel'), tag: 'Bedrooms', caption: 'Grand Channel in emerald' },
  { src: img('sofa-corner-boucle'), tag: 'Living', caption: 'Ripple Lounge corner' },
  { src: img('headboard-chevron-wall'), tag: 'Bedrooms', caption: 'Chevron feature wall' },
  { src: img('tvwall-herringbone'), tag: 'Living', caption: 'Slat wall on herringbone' },
  { src: img('bed-twin-blue-scallop'), tag: 'Kids', caption: 'Twin Scallop in sky blue' },
  { src: img('bed-channel-white-workshop'), tag: 'Workshop', caption: 'Fresh off the bench' },
  { src: img('bed-blush-scallop'), tag: 'Bedrooms', caption: 'Coral in blush' },
  { src: img('tvwall-cabinet-suite'), tag: 'Living', caption: 'Gallery Wall with glass cabinets' },
  { src: img('bed-chesterfield'), tag: 'Bedrooms', caption: 'Regent Chesterfield' },
  { src: img('bed-kids-pink-arch'), tag: 'Kids', caption: 'Petal arches' },
  { src: img('sofa-loveseat-workshop'), tag: 'Workshop', caption: 'Ripple loveseat, pre-delivery' },
  { src: img('tvwall-charcoal-oak'), tag: 'Living', caption: 'Charcoal & oak media wall' },
  { src: img('bed-cloud-oak'), tag: 'Bedrooms', caption: 'Nimbus on an oak plinth' },
  { src: img('headboard-floating-oak'), tag: 'Bedrooms', caption: 'Halo, installed' },
  { src: img('bed-twin-charcoal'), tag: 'Kids', caption: 'Twin set in charcoal' },
  { src: img('tvwall-marble-gold'), tag: 'Living', caption: 'Marble with gold trim' },
  { src: img('bed-ottoman-lift'), tag: 'Workshop', caption: 'Vault ottoman lift' },
  { src: img('bed-marble-square'), tag: 'Bedrooms', caption: 'Quilted squares with LED' },
  { src: img('sofa-chaise-sand'), tag: 'Living', caption: 'Ripple chaise' },
  { src: img('bed-kids-grey-scallop'), tag: 'Kids', caption: 'Scallop single' },
  { src: img('headboard-navy-wall'), tag: 'Workshop', caption: 'Navy wall headboard' },
  { src: img('bed-silver-scallop'), tag: 'Bedrooms', caption: 'Coral in silver' },
  { src: img('tvwall-gallery'), tag: 'Living', caption: 'Lit shelving detail' },
  { src: img('pedestal-wave'), tag: 'Bedrooms', caption: 'Wave pedestal' },
  { src: img('bed-leather-frame-bench'), tag: 'Bedrooms', caption: 'Framed headboard & bolster bench' },
];
