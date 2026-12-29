import type { ImageMetadata } from 'astro';
import radissonMugBuilding from '../assets/images/radisson-mug-building.webp';
import radissonMugLogo from '../assets/images/radisson-mug-logo.webp';
import radissonBreakfastPoster from '../assets/images/radisson-breakfast-poster.webp';
import radissonTckVinyl from '../assets/images/radisson-tck-vinyl.webp';
import radissonEthylVinyl from '../assets/images/radisson-ethyl-vinyl.webp';
import radissonNewYearCreative from '../assets/images/radisson-new-year-creative.webp';
import radissonChristmasCreative from '../assets/images/radisson-christmas-creative.webp';
import radissonOnamFeast from '../assets/images/radisson-onam-feast.webp';
import radissonRakhiCreative from '../assets/images/radisson-rakhi-creative.webp';
import essentiaDimsumStandee from '../assets/images/essentia-dimsum-standee.webp';
import essentiaSizzlerStandee from '../assets/images/essentia-sizzler-standee.webp';
import essentiaSaojiStandee from '../assets/images/essentia-saoji-standee.webp';
import essentiaBanquetSunboard from '../assets/images/essentia-banquet-sunboard.webp';
import essentiaHalloweenPrint from '../assets/images/essentia-halloween-print.webp';
import essentiaKarwaChauthPrint from '../assets/images/essentia-karwa-chauth-print.webp';
import romeoLaneBanner from '../assets/images/romeo-lane-banner.webp';
import giftBoxClosed from '../assets/images/gift-box-closed.webp';
import giftBoxOpen from '../assets/images/gift-box-open.webp';
import doorSignBlue from '../assets/images/door-sign-blue.webp';
import metalSignageLetters from '../assets/images/metal-signage-letters.webp';
import farziLicenceBoard from '../assets/images/farzi-licence-board.webp';
import mangoManiaMenu from '../assets/images/mango-mania-menu.webp';
import grandIconFlat from '../assets/images/grand-icon-mockup-flat.webp';
import grandIconFloat from '../assets/images/grand-icon-mockup-float.webp';
import grandIconAngled from '../assets/images/grand-icon-mockup-angled.webp';

export type WorkCategory =
  | 'cards-stationery'
  | 'signage'
  | 'branded-merchandise'
  | 'packaging'
  | 'menus';

export type ClientId =
  | 'radisson-blu'
  | 'essentia'
  | 'romeo-lane'
  | 'farzi-cafe'
  | 'grand-icon'
  | 'unbranded';

export const WORK_CATEGORIES: { id: WorkCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All work' },
  { id: 'cards-stationery', label: 'Cards & stationery' },
  { id: 'signage', label: 'Signage' },
  { id: 'branded-merchandise', label: 'Branded merchandise' },
  { id: 'packaging', label: 'Packaging' },
  { id: 'menus', label: 'Menus' },
];

export const CLIENT_FILTERS: { id: ClientId | 'all'; label: string }[] = [
  { id: 'all', label: 'All partners' },
  { id: 'radisson-blu', label: 'Radisson Blu Nagpur' },
  { id: 'essentia', label: 'Essentia Nagpur' },
  { id: 'romeo-lane', label: 'Romeo Lane' },
  { id: 'farzi-cafe', label: 'Farzi Cafe' },
  { id: 'grand-icon', label: 'The Grand Icon' },
];

export interface WorkItem {
  id: string;
  title: string;
  category: WorkCategory;
  categoryLabel: string;
  enquiryCategory?: string;
  clientId?: ClientId;
  clientName?: string;
  formatSpec?: string;
  caption: string;
  alt: string;
  image: ImageMetadata;
  isMockup?: boolean;
  featured?: boolean;
  span: 'span-7' | 'span-5' | 'span-6' | 'span-4' | 'span-8';
  ratio?: 'wide' | 'tall' | 'square';
  contain?: boolean;
}

const ENQUIRY_BY_WORK_CAT: Record<WorkCategory, string> = {
  'cards-stationery': 'Stationery & printed cards',
  signage: 'Signage & licence boards',
  'branded-merchandise': 'Branded merchandise & mugs',
  packaging: 'Printed cups & packaging',
  menus: 'Menus & table print',
};

export function getEnquiryCategory(cat: WorkCategory): string {
  return ENQUIRY_BY_WORK_CAT[cat];
}

export function getItemEnquiryCategory(item: WorkItem): string {
  return item.enquiryCategory ?? ENQUIRY_BY_WORK_CAT[item.category];
}

export const WORK_ITEMS: WorkItem[] = [
  {
    id: 'radisson-mug-building',
    title: 'Radisson Blu Hotel Nagpur — mug & envelope',
    category: 'branded-merchandise',
    categoryLabel: 'Branded merchandise',
    clientId: 'radisson-blu',
    clientName: 'Radisson Blu Hotel Nagpur',
    formatSpec: 'Ceramic Mug & Envelope',
    caption: 'Photo-printed ceramic mug paired with a printed hotel envelope for Radisson Blu Hotel Nagpur.',
    alt: 'White ceramic mug printed with an evening photograph of Radisson Blu Hotel Nagpur resting on a printed Radisson Blu envelope',
    image: radissonMugBuilding,
    featured: true,
    span: 'span-7',
    ratio: 'wide',
  },
  {
    id: 'essentia-dimsum-standee',
    title: 'Essentia Nagpur — Dimsum Menu standee',
    category: 'signage',
    categoryLabel: 'Signage',
    enquiryCategory: 'Standees, sunboards & event print',
    clientId: 'essentia',
    clientName: 'Essentia Luxury Hotel & Convention Nagpur',
    formatSpec: '3 × 2 ft Standee',
    caption: '3 × 2 ft printed promotional standee for Essentia Luxury Hotel & Convention Nagpur featuring Steamed Dim Sum, Fried Wontons and Pan-Fried Gyoza.',
    alt: 'Printed 3 by 2 ft standee for Essentia Luxury Hotel and Convention Nagpur showing bamboo dim sum steamer with gold cloud motifs and September dining dates',
    image: essentiaDimsumStandee,
    featured: true,
    span: 'span-5',
    contain: true,
  },
  {
    id: 'romeo-lane-banner',
    title: 'Romeo Lane Nagpur — wide venue banner',
    category: 'signage',
    categoryLabel: 'Signage',
    enquiryCategory: 'Standees, sunboards & event print',
    clientId: 'romeo-lane',
    clientName: 'Romeo Lane Nagpur',
    formatSpec: 'Wide Banner',
    caption: 'Large-format deep navy banner print for Romeo Lane Nagpur pairing interior dining photographs with crisp white script branding.',
    alt: 'Wide deep-navy banner for Romeo Lane Estd. 2019 Nagpur displaying interior dining photographs on the left and white script logo on the right',
    image: romeoLaneBanner,
    featured: true,
    span: 'span-7',
    contain: true,
  },
  {
    id: 'gift-box-closed',
    title: 'Die-cut rigid gift box',
    category: 'packaging',
    categoryLabel: 'Packaging',
    clientId: 'unbranded',
    clientName: 'Custom Packaging',
    formatSpec: 'Rigid Die-Cut Box',
    caption: 'Rigid packaging box with gold-foil geometric pattern and window die-cut lid.',
    alt: 'Top view of a square pale blush rigid gift box with a gold-foiled geometric teardrop window pattern on the lid',
    image: giftBoxClosed,
    featured: true,
    span: 'span-5',
    ratio: 'square',
  },
  {
    id: 'farzi-licence-board',
    title: 'Farzi Cafe — FL-III licence signage board',
    category: 'signage',
    categoryLabel: 'Signage',
    clientId: 'farzi-cafe',
    clientName: 'Farzi Cafe (Mishash Hospitality)',
    formatSpec: 'Regulatory Signage',
    caption: 'Trilingual regulatory signage board in Marathi, Hindi and English for M/s. Farzi Cafe under Mishash Hospitality.',
    alt: 'Dark blue rectangular printed signage board displaying FL-III licence details and age-limit notices in Marathi, Hindi and English for M/s. Farzi Cafe',
    image: farziLicenceBoard,
    featured: true,
    span: 'span-7',
    ratio: 'wide',
  },
  {
    id: 'mango-mania-menu',
    title: 'Mango Mania seasonal menu',
    category: 'menus',
    categoryLabel: 'Menus',
    clientId: 'unbranded',
    clientName: 'Restaurant Print',
    formatSpec: 'Menu Sheet',
    caption: 'Single-sheet promotional restaurant menu featuring appetisers, main course and desserts.',
    alt: 'Printed yellow Mango Mania restaurant menu sheet listing drinks, appetisers, main courses and mango desserts with pricing',
    image: mangoManiaMenu,
    featured: true,
    span: 'span-5',
    contain: true,
  },
  {
    id: 'essentia-banquet-sunboard',
    title: 'Essentia Nagpur — Banquet Feedback sunboard',
    category: 'signage',
    categoryLabel: 'Signage',
    enquiryCategory: 'Standees, sunboards & event print',
    clientId: 'essentia',
    clientName: 'Essentia Luxury Hotel & Convention Nagpur',
    formatSpec: '3 × 2 ft Sunboard',
    caption: '3 × 2 ft landscape QR feedback sunboard printed on deep navy with gold hairline rules for banquet events at Essentia Nagpur.',
    alt: 'Landscape 3 by 2 ft deep navy printed sunboard for Essentia Luxury Hotel and Convention Nagpur reading How was the event with a Scan and Win QR code panel',
    image: essentiaBanquetSunboard,
    featured: true,
    span: 'span-6',
    contain: true,
  },
  {
    id: 'radisson-onam-feast',
    title: 'Radisson Blu Nagpur (TCK) — Onam Feast sunboard print',
    category: 'menus',
    categoryLabel: 'Menus',
    enquiryCategory: 'Standees, sunboards & event print',
    clientId: 'radisson-blu',
    clientName: 'Radisson Blu Hotel Nagpur',
    formatSpec: 'Sunboard Print',
    caption: 'Sunboard dining creative for TCK — The Creative Kitchen at Radisson Blu Nagpur showcasing the traditional banana-leaf Onam Sadhya feast.',
    alt: 'Warm sunlight sunboard print for Radisson Blu Nagpur and TCK titled Celebrate Onam Feast with a banana-leaf sadhya spread',
    image: radissonOnamFeast,
    featured: true,
    span: 'span-6',
    contain: true,
  },
  {
    id: 'radisson-tck-vinyl',
    title: 'TCK — The Creative Kitchen vinyl graphic',
    category: 'signage',
    categoryLabel: 'Signage',
    enquiryCategory: 'Standees, sunboards & event print',
    clientId: 'radisson-blu',
    clientName: 'Radisson Blu Hotel Nagpur',
    formatSpec: '2.5 × 2.5 ft Vinyl',
    caption: '2.5 × 2.5 ft square vinyl signage print in signature red and white for TCK — The Creative Kitchen at Radisson Blu Nagpur.',
    alt: 'Square solid red 2.5 by 2.5 ft vinyl print featuring the white TCK The Creative Kitchen logo',
    image: radissonTckVinyl,
    featured: true,
    span: 'span-6',
    ratio: 'square',
  },
  {
    id: 'grand-icon-flat',
    title: 'The Grand Icon — business cards',
    category: 'cards-stationery',
    categoryLabel: 'Cards & stationery',
    clientId: 'grand-icon',
    clientName: 'The Grand Icon, Chandrapur',
    formatSpec: 'Design mockup',
    caption: 'Front-and-back visiting card concept in charcoal and gold foil tones for The Grand Icon, Chandrapur.',
    alt: 'Design mockup showing front and back of a dark charcoal and cream business card with gold mandala motifs for The Grand Icon',
    image: grandIconFlat,
    isMockup: true,
    featured: true,
    span: 'span-6',
    ratio: 'square',
  },
  {
    id: 'radisson-ethyl-vinyl',
    title: 'Ethyl — Radisson Blu vinyl graphic',
    category: 'signage',
    categoryLabel: 'Signage',
    enquiryCategory: 'Standees, sunboards & event print',
    clientId: 'radisson-blu',
    clientName: 'Radisson Blu Hotel Nagpur',
    formatSpec: '2.5 × 2.5 ft Vinyl',
    caption: '2.5 × 2.5 ft vinyl graphic with crisp crimson script branding for Ethyl at Radisson Blu Hotel Nagpur.',
    alt: 'Square white 2.5 by 2.5 ft vinyl graphic printed with the crimson cursive Ethyl logo for Radisson Blu Nagpur',
    image: radissonEthylVinyl,
    span: 'span-6',
    ratio: 'square',
  },
  {
    id: 'radisson-mug-logo',
    title: 'Radisson Blu Nagpur — logo mug',
    category: 'branded-merchandise',
    categoryLabel: 'Branded merchandise',
    clientId: 'radisson-blu',
    clientName: 'Radisson Blu Hotel Nagpur',
    formatSpec: 'Ceramic Mug',
    caption: 'Ceramic mug with crisp single-colour Radisson Blu Nagpur logo print.',
    alt: 'White ceramic coffee mug printed with the dark navy Radisson Blu Nagpur logo resting on a plain white envelope',
    image: radissonMugLogo,
    span: 'span-6',
    ratio: 'wide',
  },
  {
    id: 'radisson-breakfast-poster',
    title: 'Radisson Blu Nagpur (TCK) — breakfast timings poster',
    category: 'menus',
    categoryLabel: 'Menus',
    clientId: 'radisson-blu',
    clientName: 'Radisson Blu Hotel Nagpur',
    formatSpec: 'Dining Poster',
    caption: 'Information poster printed for The Creative Kitchen (TCK) at Radisson Blu Nagpur showing morning breakfast peak hours.',
    alt: 'Cream framed poster for Radisson Blu Nagpur and The Creative Kitchen showing a clock-dial chart of quiet, moderately busy and extremely busy breakfast periods',
    image: radissonBreakfastPoster,
    span: 'span-4',
    contain: true,
  },
  {
    id: 'radisson-new-year-creative',
    title: 'Radisson Blu Nagpur — New Year dining creative',
    category: 'menus',
    categoryLabel: 'Menus',
    clientId: 'radisson-blu',
    clientName: 'Radisson Blu Hotel Nagpur',
    formatSpec: 'Event Print',
    caption: 'Festive dining tariff print for Radisson Blu Nagpur featuring New Year packages across TCK, Ni Hao and Indiya Oye.',
    alt: 'Gold and cream New Year Celebrations print for Radisson Blu Nagpur listing dining packages across TCK, Indiya Oye and Ni Hao',
    image: radissonNewYearCreative,
    span: 'span-4',
    contain: true,
  },
  {
    id: 'radisson-christmas-creative',
    title: 'Radisson Blu Nagpur (TCK) — Christmas celebrations print',
    category: 'menus',
    categoryLabel: 'Menus',
    clientId: 'radisson-blu',
    clientName: 'Radisson Blu Hotel Nagpur',
    formatSpec: 'Event Print',
    caption: 'Holiday gala dinner and brunch print sheet for TCK — The Creative Kitchen at Radisson Blu Nagpur.',
    alt: 'Warm gold and crimson Christmas Celebrations print for Radisson Blu Nagpur and TCK showing Gala Dinner and Gala Brunch details',
    image: radissonChristmasCreative,
    span: 'span-4',
    contain: true,
  },
  {
    id: 'essentia-sizzler-standee',
    title: 'Essentia Nagpur — Sizzler Carnival standee',
    category: 'signage',
    categoryLabel: 'Signage',
    enquiryCategory: 'Standees, sunboards & event print',
    clientId: 'essentia',
    clientName: 'Essentia Luxury Hotel & Convention Nagpur',
    formatSpec: '3 × 2 ft Standee',
    caption: '3 × 2 ft promotional standee print for A Carnival of Sizzles at Essentia Nagpur.',
    alt: 'Dark food-photography standee for Essentia Luxury Hotel and Convention Nagpur titled A Carnival of Sizzles with a sizzling platter and October dates',
    image: essentiaSizzlerStandee,
    span: 'span-4',
    contain: true,
  },
  {
    id: 'essentia-saoji-standee',
    title: 'Essentia Nagpur — Vidarbha Saoji Express standee',
    category: 'signage',
    categoryLabel: 'Signage',
    enquiryCategory: 'Standees, sunboards & event print',
    clientId: 'essentia',
    clientName: 'Essentia Luxury Hotel & Convention Nagpur',
    formatSpec: 'Standee Print',
    caption: 'Standee print celebrating Flavours of Vidarbha — Saoji Express thali festival at Essentia Nagpur.',
    alt: 'Cream and terracotta framed standee for Essentia Nagpur titled Flavours of Vidarbha Saoji Express with a traditional thali photograph and August dates',
    image: essentiaSaojiStandee,
    span: 'span-4',
    contain: true,
  },
  {
    id: 'radisson-rakhi-creative',
    title: 'Radisson Blu Nagpur — Rakshabandhan F&B print',
    category: 'cards-stationery',
    categoryLabel: 'Cards & stationery',
    enquiryCategory: 'Standees, sunboards & event print',
    clientId: 'radisson-blu',
    clientName: 'Radisson Blu Hotel Nagpur',
    formatSpec: 'Event Print',
    caption: 'Deep navy and gold Rakshabandhan dining promotion print produced for Radisson Blu Hotel Nagpur.',
    alt: 'Deep navy and gold Rakshabandhan print for Radisson Blu Nagpur titled Beyond Time showing an ornate rakhi tray and 20 percent F and B offer',
    image: radissonRakhiCreative,
    span: 'span-4',
    contain: true,
  },
  {
    id: 'essentia-halloween-print',
    title: 'Essentia Nagpur — Halloween buffet print',
    category: 'cards-stationery',
    categoryLabel: 'Cards & stationery',
    enquiryCategory: 'Standees, sunboards & event print',
    clientId: 'essentia',
    clientName: 'Essentia Luxury Hotel & Convention Nagpur',
    formatSpec: 'Event Print',
    caption: 'Seasonal event print for Essentia Nagpur Halloween dinner buffet ("Dinner, But Make It Spooky").',
    alt: 'Moody candlelit Halloween table print for Essentia Nagpur reading Dinner, But Make It Spooky for 31st October 2026',
    image: essentiaHalloweenPrint,
    span: 'span-6',
    contain: true,
  },
  {
    id: 'essentia-karwa-chauth-print',
    title: 'Essentia Nagpur — Karwa Chauth event print',
    category: 'cards-stationery',
    categoryLabel: 'Cards & stationery',
    enquiryCategory: 'Standees, sunboards & event print',
    clientId: 'essentia',
    clientName: 'Essentia Luxury Hotel & Convention Nagpur',
    formatSpec: 'Event Print',
    caption: 'Festive event print for Essentia Nagpur Karwa Chauth celebration featuring traditional thali photography.',
    alt: 'Festive event print for Essentia Nagpur titled A Tradition Worth Cherishing showing a decorated Karwa Chauth thali and sieve for 29th October 2026',
    image: essentiaKarwaChauthPrint,
    span: 'span-6',
    contain: true,
  },
  {
    id: 'metal-signage-letters',
    title: 'Brushed metal signage letters',
    category: 'signage',
    categoryLabel: 'Signage',
    clientId: 'unbranded',
    clientName: 'Signage Fabrication',
    formatSpec: 'Brushed Metal Letters',
    caption: 'Fabricated 3D brushed stainless-steel finish signage letters.',
    alt: 'Two fabricated brushed silver metal signage letters resting on a clear work surface',
    image: metalSignageLetters,
    span: 'span-7',
    ratio: 'wide',
  },
  {
    id: 'door-sign-blue',
    title: 'Circular door sticker sign',
    category: 'signage',
    categoryLabel: 'Signage',
    clientId: 'unbranded',
    clientName: 'Property Signage',
    formatSpec: 'Vinyl Sticker Sign',
    caption: 'Glossy circular blue vinyl notice sign: "Please Keep The Door Closed".',
    alt: 'Round royal blue glossy door sticker printed in bold white letters reading Please Keep The Door Closed',
    image: doorSignBlue,
    span: 'span-5',
    ratio: 'square',
  },
  {
    id: 'gift-box-open',
    title: 'Rigid gift box — interior finish',
    category: 'packaging',
    categoryLabel: 'Packaging',
    clientId: 'unbranded',
    clientName: 'Custom Packaging',
    formatSpec: 'Rigid Box Interior',
    caption: 'Inside view showing lined board walls, hinged lid, ribbon tie and tissue insert.',
    alt: 'Open cream rigid gift box showing lined inner walls, translucent butter paper insert and a brown satin ribbon tie',
    image: giftBoxOpen,
    span: 'span-5',
    contain: true,
  },
  {
    id: 'grand-icon-float',
    title: 'The Grand Icon — visiting card layout',
    category: 'cards-stationery',
    categoryLabel: 'Cards & stationery',
    clientId: 'grand-icon',
    clientName: 'The Grand Icon, Chandrapur',
    formatSpec: 'Design mockup',
    caption: 'Alternate card presentation for The Grand Icon, Chandrapur.',
    alt: 'Design mockup of two floating business cards for The Grand Icon showing dark front and cream address back',
    image: grandIconFloat,
    isMockup: true,
    span: 'span-7',
    ratio: 'wide',
  },
  {
    id: 'grand-icon-angled',
    title: 'The Grand Icon — card stationery angle',
    category: 'cards-stationery',
    categoryLabel: 'Cards & stationery',
    clientId: 'grand-icon',
    clientName: 'The Grand Icon, Chandrapur',
    formatSpec: 'Design mockup',
    caption: 'Rounded-corner dark and light visiting card concept.',
    alt: 'Design mockup of a cream business card leaning against a wall above a dark charcoal rounded-corner card for The Grand Icon',
    image: grandIconAngled,
    isMockup: true,
    span: 'span-6',
    ratio: 'wide',
  },
];

export interface AssociationShowcase {
  id: Exclude<ClientId, 'grand-icon' | 'unbranded'>;
  name: string;
  tagline: string;
  location: string;
  deliverablesSummary: string;
  workFilter: Exclude<ClientId, 'grand-icon' | 'unbranded'>;
  heroItemId: string;
  sampleItemIds: string[];
}

export const ASSOCIATION_SHOWCASES: AssociationShowcase[] = [
  {
    id: 'radisson-blu',
    name: 'Radisson Blu Hotel Nagpur',
    tagline: 'TCK — The Creative Kitchen · Indiya Oye · Ni Hao · Ethyl',
    location: 'Nagpur',
    deliverablesSummary:
      'Branded ceramic mugs, printed hotel envelopes, breakfast timing posters, 2.5 × 2.5 ft vinyl graphics and festive dining creatives.',
    workFilter: 'radisson-blu',
    heroItemId: 'radisson-mug-building',
    sampleItemIds: [
      'radisson-onam-feast',
      'radisson-tck-vinyl',
      'radisson-breakfast-poster',
      'radisson-ethyl-vinyl',
    ],
  },
  {
    id: 'essentia',
    name: 'Essentia Luxury Hotel & Convention Nagpur',
    tagline: 'Standees · Banquet Sunboards · Seasonal Dining Print',
    location: 'Nagpur',
    deliverablesSummary:
      '3 × 2 ft menu and carnival standees, 3 × 2 ft landscape QR feedback sunboard and seasonal dining print pieces.',
    workFilter: 'essentia',
    heroItemId: 'essentia-dimsum-standee',
    sampleItemIds: [
      'essentia-banquet-sunboard',
      'essentia-sizzler-standee',
      'essentia-saoji-standee',
      'essentia-halloween-print',
    ],
  },
  {
    id: 'romeo-lane',
    name: 'Romeo Lane Nagpur',
    tagline: 'Large-Format Venue Banner',
    location: 'Nagpur',
    deliverablesSummary:
      'Wide-format venue banner pairing restaurant interior photography with Romeo Lane Nagpur branding.',
    workFilter: 'romeo-lane',
    heroItemId: 'romeo-lane-banner',
    sampleItemIds: ['romeo-lane-banner'],
  },
  {
    id: 'farzi-cafe',
    name: 'Farzi Cafe (Mishash Hospitality)',
    tagline: 'FL-III Excise & Regulatory Signage',
    location: 'Maharashtra',
    deliverablesSummary:
      'Trilingual FL-III licence and compliance signage board printed in Marathi, Hindi and English.',
    workFilter: 'farzi-cafe',
    heroItemId: 'farzi-licence-board',
    sampleItemIds: ['farzi-licence-board'],
  },
];

export function getWorkItemById(id: string): WorkItem | undefined {
  return WORK_ITEMS.find((item) => item.id === id);
}
