/**
 * Homepage Promotional Banners
 * ============================
 *
 * The `<BannerCarousel />` displays promotional banner graphics located in
 * `public/banner/`. Each banner includes its own artwork and callout text,
 * so the carousel renders the full image cleanly without text overlays.
 */

export interface Banner {
  /** Unique stable id used as React key. */
  id: string;
  /** Banner image URL under `public/banner/`. */
  image: string;
  /** Accessible title / alt text. */
  title?: string;
  /** Supporting description. */
  subtitle?: string;
  /** Target URL when a user clicks the banner. */
  ctaText?: string;
  /** Target link for banner navigation. */
  ctaLink?: string;
  /** Optional label. */
  badge?: string;
}

/**
 * Autoplay interval (ms) for the banner carousel.
 */
export const BANNER_AUTOPLAY_MS = 4500;

export const BANNERS: Banner[] = [
  {
    id: 'ac-rental-welcome-offer',
    image: '/banner/AC%20Rental%20Welcome%20Offer.png',
    title: 'All Type of AC on Rent — Welcome Offer',
    subtitle: 'Split AC, Window AC, Portable AC, Tower AC, Ductable AC & Cassette AC on rent.',
    ctaText: 'Rent AC Now',
    ctaLink: '/rent/air-conditioners',
    badge: 'Welcome Offer',
  },
  {
    id: 'cooler-rentals-summer-offer',
    image: '/banner/Cooler%20Rentals%20Summer%20Offer%20Banner.png',
    title: 'All Type of Cooler on Rent — Summer Offer',
    subtitle: 'Powerful cooling with reliable service and affordable rentals.',
    ctaText: 'Rent Cooler Now',
    ctaLink: '/rent/air-coolers',
    badge: 'Summer Offer',
  },
  {
    id: 'complete-ac-solutions',
    image: '/banner/Complete%20AC%20Solutions%20by%20RENTBIGBAZAR.png',
    title: 'AC Services — Complete AC Solutions',
    subtitle: 'Repair, Installation, Maintenance, Gas Refilling, Deep Servicing & AMC.',
    ctaText: 'Book AC Service',
    ctaLink: '/service/air-conditioners',
    badge: 'AC Services',
  },
  {
    id: 'fridge-rentals-summer-offer',
    image: '/banner/Fridge%20Rentals_%20Welcome%20Summer%20Offer.png',
    title: 'All Type of Fridge on Rent — Welcome Offer',
    subtitle: 'Single Door, Double Door, Side-by-Side & French Door refrigerators.',
    ctaText: 'Explore Fridges',
    ctaLink: '/rent/refrigerators',
    badge: 'Welcome Offer',
  },
  {
    id: 'washing-machine-rental-offer',
    image: '/banner/Washing%20Machine%20Rental%20Welcome%20Offer.png',
    title: 'All Type of Washing Machine on Rent',
    subtitle: 'Front Load, Top Load & Semi-Automatic washing machines on affordable rentals.',
    ctaText: 'Explore Washing Machines',
    ctaLink: '/rent/washing-machines',
    badge: 'Welcome Offer',
  },
  {
    id: 'refrigerator-services-care',
    image: '/banner/Refrigerator%20Services%20Professional%20Care%20Banner.png',
    title: 'Refrigerator Services — Complete Care',
    subtitle: 'Repair, installation, gas refilling, compressor repair, deep cleaning & AMC.',
    ctaText: 'Book Fridge Service',
    ctaLink: '/service/refrigerators',
    badge: 'Services',
  },
  {
    id: 'washing-machine-services',
    image: '/banner/Washing%20Machine%20Services%20by%20RentBigBazar.png',
    title: 'Washing Machine Services — Complete Care',
    subtitle: 'Repair, installation, drum cleaning, drainage repair & AMC.',
    ctaText: 'Book Washing Machine Service',
    ctaLink: '/service/washing-machines',
    badge: 'Services',
  },
  {
    id: 'ac-technician-partner-program',
    image: '/banner/AC%20Technician%20Partner%20Program%20Banner.png',
    title: 'AC Technicians Wanted — Partner Program',
    subtitle: 'Join our technician partner network for regular AC service work.',
    ctaText: 'Register Now',
    ctaLink: '/contact/technician',
    badge: 'Partner Program',
  },
  {
    id: 'ac-technician-partner-recruitment',
    image: '/banner/AC%20Technician%20Partner%20Recruitment%20Banner.png',
    title: 'AC Technicians Wanted — Join Our Partner Network',
    subtitle: 'Priority service opportunities, repair, maintenance & installation leads.',
    ctaText: 'Register Now',
    ctaLink: '/contact/technician',
    badge: 'Partner Network',
  },
  {
    id: 'fridge-technicians-wanted',
    image: '/banner/Fridge%20Technicians%20Wanted.png',
    title: 'Fridge Technicians Wanted — Partner Program',
    subtitle: 'Get regular refrigerator repair, maintenance & installation service work.',
    ctaText: 'Register Now',
    ctaLink: '/contact/technician',
    badge: 'Hiring',
  },
  {
    id: 'washing-machine-technicians-wanted',
    image: '/banner/Washing%20Machine%20Technicians%20Wanted%20Banner.png',
    title: 'Washing Machine Technicians Wanted — Partner Program',
    subtitle: 'Get regular washing machine repair, maintenance & installation work.',
    ctaText: 'Register Now',
    ctaLink: '/contact/technician',
    badge: 'Hiring',
  },
];
