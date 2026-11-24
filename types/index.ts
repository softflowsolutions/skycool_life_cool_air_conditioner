export interface RentalPackage {
  durationMonths: number;
  label: string;
  price: number;
  monthlyEquivalent?: number;
  notes?: string;
  isPopular?: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  subCategory: string;
  brand: string;
  images: string[];
  description: string;
  longDescription: string;
  specifications: Record<string, string>;
  pricing: {
    monthly: number;
    quarterly: number;
    halfYearly: number;
    yearly: number;
  };
  rentalPackages?: RentalPackage[];
  dailyPrice?: number | string;
  priceNotes?: string;
  shippingNote?: string;
  comingSoon?: boolean;
  deposit: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  tags: string[];
  features: string[];
  energyRating: string;
  warranty: string;
  capacity: string;
  type: string;
}

/**
 * Top-level rent category slug. The Home Appliances brief lists 10 main
 * categories plus a `combo` placeholder; legacy `'ac' | 'fridge'` are kept
 * so the older `/rent/ac` and `/rent/fridge` URLs continue to render.
 *
 * `Service.category` deliberately does NOT use this union — services are
 * only ever grouped under `'ac'` (cool/heat) or `'fridge'` (cold storage).
 */
export type ProductCategory =
  | 'air-conditioners'
  | 'air-coolers'
  | 'washing-machines'
  | 'refrigerators'
  | 'inverters'
  | 'geysers'
  | 'water-purifiers'
  | 'microwaves-ovens'
  | 'room-heaters'
  | 'induction-cooktops'
  | 'combo'
  | 'ac'
  | 'fridge';

/**
 * Slugs accepted on `/service/[category]`. The new appliance URLs use the
 * full Home Appliances slugs (`air-conditioners`, `refrigerators`, etc.).
 * Legacy `'ac'` and `'fridge'` are kept so older links keep resolving.
 */
export type ServiceCategorySlug =
  | 'air-conditioners'
  | 'air-coolers'
  | 'washing-machines'
  | 'refrigerators'
  | 'inverters'
  | 'geysers'
  | 'water-purifiers'
  | 'microwaves-ovens'
  | 'room-heaters'
  | 'induction-cooktops'
  | 'ac'
  | 'fridge';

export interface Service {
  id: string;
  slug: string;
  name: string;
  category: ServiceCategorySlug;
  subCategory: string;
  description: string;
  longDescription: string;
  startingPrice: number;
  images: string[];
  features: string[];
  duration: string;
  warranty: string;
  rating: number;
  reviewCount: number;
  comingSoon?: boolean;
  notes?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  rating: number;
  text: string;
  avatar?: string;
  product?: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: 'rental' | 'service' | 'payments' | 'general';
}

export interface Enquiry {
  name: string;
  phone: string;
  email: string;
  address: string;
  category: 'rent' | 'service';
  subCategory: string;
  parentCategory?: string;
  product: string;
  quantity?: number;
  duration?: string;
  preferredDate?: string;
  preferredTime?: string;
  message?: string;
  city?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  parent: string | null;
  icon: string;
  description?: string;
  image?: string;
}