import type { Product } from '../types/index.js';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'risecore-phone-stand',
    slug: 'risecore-travel-stand',
    name: 'RiseCore Travel Phone Stand',
    tagline: 'Precision-engineered hands-free comfort for sleeper bus journeys.',
    description: 'Designed specifically to solve one of the most frustrating problems on Indian sleeper buses: holding your smartphone for 8 to 14 hours. RiseCore attaches securely near compatible sleeper berth AC vent mounting points, giving you an ergonomic, vibration-damped viewing angle for movies, shows, and reading.',
    price: 349,
    originalPrice: 349, // Official selling price of ₹349 per unit (Free Delivery included)
    stock: 45,
    category: 'stands',
    active: true,
    featured: true,
    images: [
      {
        id: 'img-hero-angle',
        url: '/images/products/risecore-main.svg',
        alt: 'RiseCore Travel Phone Stand mounted inside sleeper berth with smartphone',
        label: 'Mounted View',
      },
      {
        id: 'img-front',
        url: '/images/products/risecore-front.svg',
        alt: 'RiseCore front isometric profile showing open-bracket phone cradle',
        label: 'Front View',
      },
      {
        id: 'img-side',
        url: '/images/products/risecore-side.svg',
        alt: 'RiseCore side view showcasing the rigid tapered support arm and 15-degree tilt',
        label: 'Profile & 15° Tilt',
      },
      {
        id: 'img-clip-macro',
        url: '/images/products/risecore-clip.svg',
        alt: 'Close-up of snap-on mounting clip with ribbed friction grip',
        label: 'Mounting Clip Close-up',
      },
      {
        id: 'img-ball-joint',
        url: '/images/products/risecore-joint.svg',
        alt: 'Adjustable ball joint with knurled rotating tension collar',
        label: 'Ball Joint & Collar',
      },
      {
        id: 'img-cradle',
        url: '/images/products/risecore-cradle.svg',
        alt: 'Open-bracket phone cradle with silicone-lined protective grips',
        label: 'Cradle Details',
      },
    ],
    components: [
      {
        name: 'Snap-On Mounting Clip',
        description: 'Engineered with reinforced polymer fins and anti-slip silicone lining to clamp onto compatible bus AC vent slats or berth frame lips.',
        spec: 'Opening range: 12mm – 28mm slot depth',
      },
      {
        name: 'Rigid Tapered Support Arm',
        description: 'Tapered structural spine designed to isolate highway vibrations and prevent phone wobble during bumpy turns.',
        spec: 'Structural glass-filled ABS polymer',
      },
      {
        name: 'Adjustable Ball Joint',
        description: 'Multi-directional pivot allowing portrait and landscape orientation switching with a single fluid motion.',
        spec: 'Full 360° rotation with omni-pivot',
      },
      {
        name: 'Rotating Collar',
        description: 'Ergonomic knurled ring that locks the viewing angle firmly once set, preventing accidental sag from vehicle bumps.',
        spec: 'Tactile micro-lock friction thread',
      },
      {
        name: 'Open-Bracket Phone Cradle',
        description: 'Low-profile cradle that accommodates phones with cases while leaving charging ports and bottom speakers completely unobstructed.',
        spec: 'Fits phones from 62mm to 88mm width',
      },
      {
        name: 'Approx. 15-Degree Optimized Tilt',
        description: 'Calibrated tilt offset specifically matching the natural reclining posture of a sleeper berth passenger lying down.',
        spec: '15° baseline recline angle',
      },
    ],
    specifications: [
      { label: 'Weight', value: 'Approx. 175 grams (Compact travel profile)' },
      { label: 'Folded Dimensions', value: '112 mm × 54 mm × 38 mm' },
      { label: 'Supported Phone Width', value: '62 mm – 88 mm (supports standard and Plus/Max phones with case)' },
      { label: 'Mounting Clamp Depth', value: 'Supports slat thicknesses up to 18 mm (vent aperture depth 12–28 mm)' },
      { label: 'Materials', value: 'Matte Glass-Filled ABS, Textured Silicone, Stainless Steel Fasteners' },
      { label: 'Rotation & Tilt', value: '360° Swivel, ±25° Pivot Adjustment, ~15° Recliner Bias' },
      { label: 'Port Accessibility', value: 'Full access to Type-C / Lightning port and side volume keys' },
      { label: 'Country of Design', value: 'India' },
    ],
    inTheBox: [
      '1× RiseCore Travel Phone Stand',
      '1× Pre-installed Silicone Vent Grip Pads',
      '1× Protective Travel Drawstring Pouch',
      '1× Quick Setup & Fitment Verification Card',
    ],
    compatibilityNotes: [
      'RiseCore is designed to attach to standard horizontal slat and louver-style AC vent panels commonly found in private sleeper buses (e.g. Scania, Volvo, BharatBenz, Ashok Leyland luxury sleeper coaches).',
      'Compatibility is subject to berth configuration: Not all buses use identical vent sizes or positioning.',
      'Does not fit flush circular jet-style aircraft vents without a protruding rim or recessed louvers.',
      'We provide a fitment verification guide card in the package and an easy 7-day exchange/return if your frequent travel route bus uses an incompatible vent style.',
    ],
  },
  {
    id: 'risecore-eva-travel-case',
    slug: 'risecore-eva-travel-case',
    name: 'RiseCore Hard Shell Travel Case',
    tagline: 'Custom molded protective ballistic case for your stand and cables.',
    description: 'Keep your RiseCore stand, charging cable, and earphones neatly organized in this water-resistant, shock-absorbing EVA hard shell case. Fits cleanly into backpack side pockets.',
    price: 349,
    originalPrice: 349,
    stock: 80,
    category: 'accessories',
    active: false,
    featured: false,
    images: [
      {
        id: 'img-case-main',
        url: '/images/products/risecore-case.svg',
        alt: 'RiseCore Hard Shell Travel Case with matte black ballistic nylon finish',
        label: 'Hard Shell Case',
      },
    ],
    components: [
      {
        name: 'Molded EVA Core',
        description: 'Crushproof structure protects your stand from heavy backpack contents.',
        spec: 'Dual-density EVA foam',
      },
      {
        name: 'Internal Mesh Pocket',
        description: 'Dedicated compartment for your 2m charging cable and travel earphones.',
        spec: 'Elasticated breathable mesh',
      },
    ],
    specifications: [
      { label: 'Dimensions', value: '135 mm × 75 mm × 45 mm' },
      { label: 'Weight', value: '52 grams' },
      { label: 'Material', value: 'Ballistic Nylon Exterior, EVA Shell, Velvet Lining' },
      { label: 'Zipper', value: 'Weather-resistant smooth coil with paracord puller' },
    ],
    inTheBox: [
      '1× RiseCore Molded Travel Case',
      '1× Aluminum Carabiner Clip',
    ],
    compatibilityNotes: [
      'Custom-sized to fit the RiseCore phone stand and 1x charging cable.',
    ],
  },
  {
    id: 'risecore-voyager-bundle',
    slug: 'risecore-voyager-bundle',
    name: 'RiseCore Voyager Travel Kit',
    tagline: 'The complete night travel package: Stand + Hard Case + Fast Charge Cable.',
    description: 'Everything you need for seamless sleeper bus journeys. Includes the RiseCore Phone Stand, the custom molded EVA Hard Case, and a 2-meter extra-long braided 60W USB-C cable designed to easily reach berth charging sockets.',
    price: 1299,
    originalPrice: 1299,
    stock: 25,
    category: 'bundles',
    active: false,
    featured: false,
    images: [
      {
        id: 'img-bundle-main',
        url: '/images/products/risecore-bundle.svg',
        alt: 'RiseCore Voyager Travel Kit containing stand, case, and 2m cable',
        label: 'Voyager Bundle',
      },
    ],
    components: [
      {
        name: 'RiseCore Stand',
        description: 'The core travel mount with 15° ergonomic viewing angle.',
        spec: 'Full retail edition',
      },
      {
        name: 'Hard Travel Case',
        description: 'Protective shell with internal organizer.',
        spec: 'Custom molded EVA',
      },
      {
        name: '2m Long Braided Cable',
        description: 'Extra-long reach to berth wall outlets often positioned far from the headrest.',
        spec: '60W PD Fast Charging USB-C to USB-C',
      },
    ],
    specifications: [
      { label: 'Package Weight', value: '195 grams' },
      { label: 'Cable Length', value: '2.0 Meters (6.6 ft)' },
      { label: 'Cable Rating', value: '60W Power Delivery (20V/3A)' },
      { label: 'Warranty', value: '6 Months Replacement Warranty against manufacturing defects' },
    ],
    inTheBox: [
      '1× RiseCore Travel Phone Stand',
      '1× RiseCore Molded EVA Case',
      '1× 2m Braided 60W USB-C to USB-C Cable',
      '1× Fitment Card & Drawstring Pouch',
    ],
    compatibilityNotes: [
      'Stand compatibility matches the individual RiseCore stand specifications. Subject to sleeper bus vent design verification.',
    ],
  },
];

