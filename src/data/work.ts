import type { ImageMetadata } from 'astro';
import radissonMugBuilding from '../assets/images/radisson-mug-building.webp';
import radissonMugLogo from '../assets/images/radisson-mug-logo.webp';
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

export const WORK_CATEGORIES: { id: WorkCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All work' },
  { id: 'cards-stationery', label: 'Cards & stationery' },
  { id: 'signage', label: 'Signage' },
  { id: 'branded-merchandise', label: 'Branded merchandise' },
  { id: 'packaging', label: 'Packaging' },
  { id: 'menus', label: 'Menus' },
];

export interface WorkItem {
  id: string;
  title: string;
  category: WorkCategory;
  categoryLabel: string;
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

export const WORK_ITEMS: WorkItem[] = [
  {
    id: 'radisson-mug-building',
    title: 'Radisson Blu Hotel Nagpur — mug & envelope',
    category: 'branded-merchandise',
    categoryLabel: 'Branded merchandise',
    caption: 'Photo-printed ceramic mug paired with a printed hotel envelope for Radisson Blu Hotel Nagpur.',
    alt: 'White ceramic mug printed with an evening photograph of Radisson Blu Hotel Nagpur resting on a printed Radisson Blu envelope',
    image: radissonMugBuilding,
    featured: true,
    span: 'span-7',
    ratio: 'wide',
  },
  {
    id: 'gift-box-closed',
    title: 'Die-cut rigid gift box',
    category: 'packaging',
    categoryLabel: 'Packaging',
    caption: 'Rigid packaging box with gold-foil geometric pattern and window die-cut lid.',
    alt: 'Top view of a square pale blush rigid gift box with a gold-foiled geometric teardrop window pattern on the lid',
    image: giftBoxClosed,
    featured: true,
    span: 'span-5',
    ratio: 'square',
  },
  {
    id: 'mango-mania-menu',
    title: 'Mango Mania seasonal menu',
    category: 'menus',
    categoryLabel: 'Menus',
    caption: 'Single-sheet promotional restaurant menu featuring appetisers, main course and desserts.',
    alt: 'Printed yellow Mango Mania restaurant menu sheet listing drinks, appetisers, main courses and mango desserts with pricing',
    image: mangoManiaMenu,
    featured: true,
    span: 'span-5',
    contain: true,
  },
  {
    id: 'farzi-licence-board',
    title: 'Farzi Cafe — FL-III licence signage board',
    category: 'signage',
    categoryLabel: 'Signage',
    caption: 'Trilingual regulatory signage board in Marathi, Hindi and English for M/s. Farzi Cafe under Mishash Hospitality.',
    alt: 'Dark blue rectangular printed signage board displaying FL-III licence details and age-limit notices in Marathi, Hindi and English for M/s. Farzi Cafe',
    image: farziLicenceBoard,
    featured: true,
    span: 'span-7',
    ratio: 'wide',
  },
  {
    id: 'grand-icon-flat',
    title: 'The Grand Icon — business cards',
    category: 'cards-stationery',
    categoryLabel: 'Cards & stationery',
    caption: 'Front-and-back visiting card concept in charcoal and gold foil tones for The Grand Icon, Chandrapur.',
    alt: 'Design mockup showing front and back of a dark charcoal and cream business card with gold mandala motifs for The Grand Icon',
    image: grandIconFlat,
    isMockup: true,
    featured: true,
    span: 'span-6',
    ratio: 'square',
  },
  {
    id: 'radisson-mug-logo',
    title: 'Radisson Blu Nagpur — logo mug',
    category: 'branded-merchandise',
    categoryLabel: 'Branded merchandise',
    caption: 'Ceramic mug with crisp single-colour Radisson Blu Nagpur logo print.',
    alt: 'White ceramic coffee mug printed with the dark navy Radisson Blu Nagpur logo resting on a plain white envelope',
    image: radissonMugLogo,
    span: 'span-6',
    ratio: 'wide',
  },
  {
    id: 'metal-signage-letters',
    title: 'Brushed metal signage letters',
    category: 'signage',
    categoryLabel: 'Signage',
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
    caption: 'Rounded-corner dark and light visiting card concept.',
    alt: 'Design mockup of a cream business card leaning against a wall above a dark charcoal rounded-corner card for The Grand Icon',
    image: grandIconAngled,
    isMockup: true,
    span: 'span-6',
    ratio: 'wide',
  },
];

