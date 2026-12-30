export const SITE = {
  name: 'Annapurna Offset',
  tagline: 'Printing & hospitality supplies for hotels, restaurants and cafés in Nagpur and Vidarbha.',
  phoneDisplay: '+91 98817 43027',
  phoneRaw: '9881743027',
  phoneTel: '+919881743027',
  whatsappNumber: '919881743027',
  email: 'annapurnaoffset2@gmail.com',
  addressLine1: '37, Arvind Society, Narendra Nagar',
  addressLine2: 'Nagpur 440015, Maharashtra',
  addressFull: '37, Arvind Society, Narendra Nagar, Nagpur 440015',
  hours: '11 am to 7 pm, closed Sunday',
  hoursSchema: {
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '11:00',
    closes: '19:00',
  },
  yearsInBusiness: 15,
  teamSize: 15,
  areaServed: 'Nagpur and Vidarbha',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=37+Arvind+Society+Narendra+Nagar+Nagpur+440015',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=37%20Arvind%20Society%20Narendra%20Nagar%20Nagpur%20440015&t=&z=15&ie=UTF8&iwloc=&output=embed',
  defaultWhatsappMessage:
    'Hello Annapurna Offset, I would like to enquire about printing and hospitality supplies.',
} as const;

export function buildWhatsappUrl(message: string = SITE.defaultWhatsappMessage): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Verified client names from Annapurna Offset brochure PDF p.2 + approved hospitality & corporate partners. */
export const CLIENTS = [
  'Radisson Blu Hotel Nagpur',
  'Essentia Luxury Hotel & Convention Nagpur',
  'Romeo Lane Nagpur',
  'Farzi Cafe (Mishash Hospitality)',
  'The Nagpur Ashok',
  'IIM Nagpur',
  'Excel (A Subsidiary of Greaves)',
  'Deloitte, Hitachi & GEICO',
  'Central Railway',
  'Haldiram International Pvt. Ltd.',
  'Le Méridien Nagpur',
  'Hyatt Raipur',
  'Hotel Centre Point (Nagpur & Vashi)',
  'Hotel Hardeo',
  'Nagpur Airport',
  'Ginger Hotels',
  'Sayaji Hotels',
] as const;

export type AssociationWorkFilterId =
  | 'radisson-blu'
  | 'essentia'
  | 'romeo-lane'
  | 'farzi-cafe'
  | 'nagpur-ashok'
  | 'corporate-gifting'
  | 'grand-icon';

export interface ClientAssociation {
  name: string;
  sector: string;
  city: string;
  workFilterId: AssociationWorkFilterId | null;
  summary: string;
}

/** Factual metadata for approved hospitality and corporate associations. */
export const CLIENT_ASSOCIATIONS: ClientAssociation[] = [
  {
    name: 'Radisson Blu Hotel Nagpur',
    sector: 'Hotel & dining venues',
    city: 'Nagpur',
    workFilterId: 'radisson-blu',
    summary:
      'Printed ceramic mugs, envelopes, breakfast posters, 2.5 × 2.5 ft vinyl graphics and festive dining print across hotel outlets including TCK — The Creative Kitchen, Indiya Oye, Ni Hao and Ethyl.',
  },
  {
    name: 'Essentia Luxury Hotel & Convention Nagpur',
    sector: 'Hotel & convention property',
    city: 'Nagpur',
    workFilterId: 'essentia',
    summary:
      'Promotional standees (Dimsum Menu, Sizzler Carnival, Vidarbha Saoji Express), 3 × 2 ft banquet feedback sunboard and seasonal event print.',
  },
  {
    name: 'Romeo Lane Nagpur',
    sector: 'Hospitality & dining',
    city: 'Nagpur',
    workFilterId: 'romeo-lane',
    summary: 'Large-format venue banner print pairing interior dining photography with property branding.',
  },
  {
    name: 'Farzi Cafe (Mishash Hospitality)',
    sector: 'Restaurant & hospitality',
    city: 'Maharashtra',
    workFilterId: 'farzi-cafe',
    summary: 'Trilingual FL-III excise licence signage board printed in Marathi, Hindi and English.',
  },
  {
    name: 'The Grand Icon',
    sector: 'Hospitality property',
    city: 'Chandrapur',
    workFilterId: 'grand-icon',
    summary: 'Visiting card design mockups in charcoal and gold tones for Chandrapur (labelled Design mockup).',
  },
  {
    name: 'Central Railway',
    sector: 'Railways & institutional',
    city: 'Nagpur & region',
    workFilterId: null,
    summary: 'Listed institutional client in the Annapurna Offset brochure.',
  },
  {
    name: 'Haldiram International Pvt. Ltd.',
    sector: 'Food & hospitality group',
    city: 'Nagpur & India',
    workFilterId: null,
    summary: 'Listed food and hospitality client in the Annapurna Offset brochure.',
  },
  {
    name: 'The Nagpur Ashok',
    sector: 'Hotel & event partner',
    city: 'Nagpur',
    workFilterId: 'nagpur-ashok',
    summary:
      'Hospitality partner with large-format illuminated welcome archway signage at Vibhagiya Krida Sankul, Nagpur.',
  },
  {
    name: 'IIM Nagpur',
    sector: 'Institutional',
    city: 'Nagpur',
    workFilterId: 'corporate-gifting',
    summary: 'Laser-engraved matte black insulated steel flasks carrying the IIM Nagpur crest.',
  },
  {
    name: 'Excel (A Subsidiary of Greaves)',
    sector: 'Corporate gifting & print',
    city: 'India',
    workFilterId: 'corporate-gifting',
    summary:
      'Complete branded corporate gift sets: kraft rigid box, insulated flask, travel mug, leatherette pad, metal keychain, pen and desk stand.',
  },
  {
    name: 'Deloitte · Hitachi · GEICO',
    sector: 'Corporate merchandise',
    city: 'Corporate',
    workFilterId: 'corporate-gifting',
    summary: 'Custom logo-printed ceramic coffee mugs across corporate and personalisation runs.',
  },
  {
    name: 'Natural Care & Atlas',
    sector: 'Promotional merchandise',
    city: 'Regional',
    workFilterId: 'corporate-gifting',
    summary: 'Multi-panel custom screen-printed folding promotional umbrellas.',
  },
  {
    name: 'Implantswiss',
    sector: 'Healthcare print',
    city: 'Regional',
    workFilterId: 'corporate-gifting',
    summary: 'Large-format monochrome frosted glass & architectural graphic print proofs.',
  },
  {
    name: 'Le Méridien Nagpur',
    sector: 'Hotel',
    city: 'Nagpur',
    workFilterId: null,
    summary: 'Listed Nagpur hotel client in the Annapurna Offset brochure.',
  },
  {
    name: 'Hyatt Raipur',
    sector: 'Hotel',
    city: 'Raipur',
    workFilterId: null,
    summary: 'Listed regional hotel client in the Annapurna Offset brochure.',
  },
  {
    name: 'Hotel Centre Point (Nagpur & Vashi)',
    sector: 'Hotel',
    city: 'Nagpur & Vashi',
    workFilterId: null,
    summary: 'Listed hotel client in the Annapurna Offset brochure.',
  },
  {
    name: 'Hotel Hardeo',
    sector: 'Hotel',
    city: 'Nagpur',
    workFilterId: null,
    summary: 'Listed Nagpur hotel client in the Annapurna Offset brochure.',
  },
  {
    name: 'Nagpur Airport',
    sector: 'Aviation & institutional',
    city: 'Nagpur',
    workFilterId: null,
    summary: 'Listed Nagpur aviation client in the Annapurna Offset brochure.',
  },
  {
    name: 'Ginger Hotels',
    sector: 'Hotel group',
    city: 'Regional & India',
    workFilterId: null,
    summary: 'Listed hotel chain client in the Annapurna Offset brochure.',
  },
  {
    name: 'Sayaji Hotels',
    sector: 'Hotel group',
    city: 'Regional & India',
    workFilterId: null,
    summary: 'Listed hotel group client in the Annapurna Offset brochure.',
  },
];

export const ENQUIRY_CATEGORIES = [
  'Stationery & printed cards',
  'Menus & table print',
  'Signage & licence boards',
  'Standees, sunboards & event print',
  'Branded merchandise & mugs',
  'Printed cups & packaging',
  'Dry amenities',
  'Wet amenities',
  'Tray amenities',
  'Biotique hospitality range',
  'Multiple categories',
] as const;

export interface ProductGroup {
  id: string;
  title: string;
  summary: string;
  enquiryCategory: (typeof ENQUIRY_CATEGORIES)[number];
  items?: string[];
  sections?: { heading: string; items: string[] }[];
  note?: string;
}

/** Item lists taken directly from Annapurna Offset PDF pp.3–13 with spelling fixed. */
export const PRODUCT_GROUPS: ProductGroup[] = [
  {
    id: 'stationery',
    title: 'Stationery & print',
    summary: 'Front-desk, room and restaurant print produced to match your property branding.',
    enquiryCategory: 'Stationery & printed cards',
    items: [
      'Menu cards',
      'Invoice books',
      'Laundry books',
      'Personalised registers',
      'Visiting cards',
      'ID cards',
      'Executive leather pads',
      'Folders',
      'Branded pens',
      'Scribbling pads',
      'Letterheads',
      'Envelopes',
    ],
  },
  {
    id: 'dry-amenities',
    title: 'Dry amenities',
    summary: 'Essential in-room guest items, with customised boxes available for key kits.',
    enquiryCategory: 'Dry amenities',
    items: [
      'Shower cap',
      'Toilet roll',
      'Loofah',
      'Laundry bags',
      'WC band',
      'Dental kit — plastic or wooden toothbrush; Colgate, Meswak or Anchor toothpaste; add-ons: dental floss, mouthwash, tongue cleaner',
      'Shaving kit — Gillette or Supermax razor & gel; add-ons: aftershave, wet wipe',
      'Sewing kit — thread, buttons, safety pin & sewing needle',
      'Care kit',
      'Executive kit — paper clip, ball pin & rubber band',
      'Comb',
      'Shoe shiner & strip',
      'Room slippers',
      'DND tag',
    ],
  },
  {
    id: 'wet-amenities',
    title: 'Wet amenities',
    summary: 'Bath liquids and soaps with customisable bottle shapes, soap weights and fragrances.',
    enquiryCategory: 'Wet amenities',
    sections: [
      {
        heading: 'Liquids (10, 15, 20, 25 & 30 ml)',
        items: ['Shampoo', 'Conditioner', 'Moisturiser', 'Shower gel', 'Foam bath', 'Hair oil', 'Hand wash'],
      },
      {
        heading: 'Soaps (15, 20, 25 & 30 g)',
        items: ['White soap', 'Glycerin soap'],
      },
    ],
    note: 'Bottle shapes, soap shapes and fragrances can be customised.',
  },
  {
    id: 'tray-amenities',
    title: 'Tray amenities',
    summary: 'In-room tea, coffee and refreshment tray supplies.',
    enquiryCategory: 'Tray amenities',
    items: [
      'Tea bags',
      'Green tea bags',
      'Coffee sachets',
      'Milk sachets',
      'Sugar sachets',
      'Sugar-free sachets',
      'Stirrers',
      'Straws',
      'Toothpicks',
      'Ashtray',
      'Mouth freshener',
      'Room tray',
      'Bottle tag',
      'Kettle',
      'Glass covers',
      'Coasters',
    ],
  },
  {
    id: 'cups-packaging',
    title: 'Printed cups & packaging',
    summary: 'Custom printed boxes, rigid gift packaging and branded cups made to order for hotels, restaurants and cafés.',
    enquiryCategory: 'Printed cups & packaging',
    note: 'Share your dimensions, material preference and quantity in an enquiry for options and rates.',
  },
  {
    id: 'biotique',
    title: 'Biotique Advanced Ayurveda range',
    summary: 'Branded hospitality amenities from the Biotique catalogue supplied through Annapurna Offset.',
    enquiryCategory: 'Biotique hospitality range',
    sections: [
      {
        heading: 'Bottles & dispensers',
        items: [
          '50 ml PET bottle — black cap, gold cap, or clear bottle with gold cap (Red Grapefruit & Kapoo Phul: shampoo, conditioner, shower gel, body lotion)',
          '35 ml HDPE bottle with black cap (Orange Blossom)',
          '35 ml HDPE tottle bottle with black cap (Verbena)',
          '35 ml HDPE bottle with grey cap (Bio Green Apple, Bio Watercress, Bio Apricot, Bio Morning Nectar)',
          '25 ml & 35 ml HDPE tall bottle with green cap',
          '35 ml PET bottle with black cap (Orange Blossom & Khus)',
          '35 ml HDPE tall bottle with grey cap (Green Apple, Watercress, Apricot, Morning Nectar)',
          '35 ml HDPE tall bottle with black cap (Mandarin & Basil)',
          '30 ml PET tall bottle',
          '300 ml bottle with pump (Verbena — bracket option available)',
          '380 ml PET bottle with pump (Bergamot & Patchouli — includes hand wash)',
          '500 ml PET bottle with white pump',
        ],
      },
      {
        heading: 'Tubes, soaps & specialty items',
        items: [
          '30 ml white tube with black cap (Cardamom & Avocado Butter)',
          '30 ml black tube with black cap (White Truffle & Honey)',
          '25 ml tube with transparent cap (Orchid)',
          'Soap carton — 25 g & 50 g (Orange Blossom nourishing soap)',
          'Soap wrap — 25 g & 40 g (also listed in 30 g, 35 g & 50 g)',
          'Relaxing sleep mist & de-stress mist — 10 ml PET bottle with black cap (White Truffle & Lavender)',
          'Bath salt — 200 g frosted glass jar with black cap',
          'Hydrating lip balm — 8 ml tube with black cap',
          'Palmyra expert shave gel — 6 g tube with black cap or 4 g pouch',
          'Clove & Tulsi toothpaste — 10 g tube with white cap',
        ],
      },
    ],
  },
];
