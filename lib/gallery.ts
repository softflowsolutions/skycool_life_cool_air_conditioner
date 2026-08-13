/**
 * GALLERY CONFIG — single source of truth for images shown on
 * `/gallery`. To add or change a gallery image, add or edit an entry
 * in one of the arrays below.
 *
 * Steps to add / replace an image:
 *   1. Drop the new JPEG/PNG into  public/images/gallery/
 *      (use the same filename you reference here, e.g. `warehouse-03.jpg`).
 *   2. Add or update an object in the matching array:
 *        { src: '/images/gallery/warehouse-03.jpg',
 *          alt: 'Warehouse rack with stacked AC units',
 *          caption: 'Pune warehouse — 200+ units ready for dispatch' }
 *   3. Save this file. The `/gallery` page re-reads it on every request
 *      (no rebuild needed for development).
 *
 * Image guidelines:
 *   - Width: 1600px or wider for full-screen viewing.
 *   - Format: JPEG (preferred) or PNG. Keep files under ~500KB.
 *   - Filenames: lowercase, hyphen-separated, no spaces (e.g. `ac-1t.jpg`).
 *   - Always write a descriptive `alt` text for accessibility.
 */

export type GalleryCategory = 'warehouse' | 'products' | 'team' | 'delivery';

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export interface GalleryGroup {
  id: GalleryCategory | (string & {});
  title: string;
  description: string;
  images: GalleryImage[];
}

export const GALLERY_GROUPS: GalleryGroup[] = [
  {
    id: 'warehouse',
    title: 'Our Warehouse',
    description:
      'Real photos from our Pune warehouse where every AC, fridge and appliance is inspected, serviced and packed before dispatch.',
    images: [
      {
        src: '/images/gallery/warehouse-01.jpg',
        alt: 'Pune warehouse exterior with loading bay',
        caption: 'Pune warehouse — main loading bay',
      },
      {
        src: '/images/gallery/warehouse-02.jpg',
        alt: 'Indoor warehouse racks with stacked AC units',
        caption: 'Indoor racks — 200+ AC units ready',
      },
      {
        src: '/images/gallery/warehouse-03.jpg',
        alt: 'Service and testing area for incoming appliances',
        caption: 'Pre-dispatch inspection & testing area',
      },
    ],
  },
  {
    id: 'products',
    title: 'Products We Stock',
    description:
      'The actual product range we keep in stock — from window ACs to French-door fridges, washing machines and more.',
    images: [
      {
        src: '/images/gallery/products-01.jpg',
        alt: 'Row of window AC units on display',
        caption: 'Window ACs — 1 ton to 2 ton',
      },
      {
        src: '/images/gallery/products-02.jpg',
        alt: 'Split AC indoor units mounted on a test wall',
        caption: 'Split & inverter ACs — ready for installation',
      },
      {
        src: '/images/gallery/products-03.jpg',
        alt: 'Single and double door refrigerators in stock',
        caption: 'Single, double & side-by-side fridges',
      },
      {
        src: '/images/gallery/products-04.jpg',
        alt: 'Washing machines stacked in warehouse',
        caption: 'Front-load & top-load washing machines',
      },
    ],
  },
  {
    id: 'team',
    title: 'Service In Action',
    description:
      'Our delivery and installation teams at work — the people who actually bring the appliance home and set it up.',
    images: [
      {
        src: '/images/gallery/team-01.jpg',
        alt: 'Technician installing a split AC indoor unit',
        caption: 'Split AC installation — Pune customer site',
      },
      {
        src: '/images/gallery/team-02.jpg',
        alt: 'Delivery van loaded with rental appliances',
        caption: 'Same-day delivery fleet',
      },
    ],
  },
  {
    id: 'delivery',
    title: 'Delivery & Setup',
    description:
      'Last-mile delivery and on-site setup — the final step before you switch on the AC.',
    images: [
      {
        src: '/images/gallery/delivery-01.jpg',
        alt: 'Customer receiving a fridge delivery at home',
        caption: 'Home delivery — fridge handover',
      },
      {
        src: '/images/gallery/delivery-02.jpg',
        alt: 'Completed AC installation in a customer living room',
        caption: 'Completed AC installation',
      },
    ],
  },
];

/** Flat list of all images across every group — useful for a single grid view. */
export const ALL_GALLERY_IMAGES: GalleryImage[] = GALLERY_GROUPS.flatMap(
  (g) => g.images
);
