import Image from 'next/image';
import { Metadata } from 'next';
import { Camera, Warehouse, Package, Truck, Users } from 'lucide-react';
import { Breadcrumb } from '@/components/shared/Breadcrumb';
import { CTASection } from '@/components/sections/CTASection';
import { SITE_CONFIG } from '@/lib/constants';
import { GALLERY_GROUPS } from '@/lib/gallery';

export const metadata: Metadata = {
  title: `Gallery — ${SITE_CONFIG.name}`,
  description: `Real photos from ${SITE_CONFIG.name} — warehouse, product inventory, installation team and delivery fleet. See the appliances we keep in stock before you rent.`,
  alternates: { canonical: `${SITE_CONFIG.url}/gallery` },
};

const iconForGroup: Record<string, typeof Warehouse> = {
  warehouse: Warehouse,
  products: Package,
  team: Users,
  delivery: Truck,
};

export default function GalleryPage() {
  const totalImages = GALLERY_GROUPS.reduce((n, g) => n + g.images.length, 0);

  return (
    <>
      {/* ===== Hero ===== */}
      <section className="bg-gray-50">
        <div className="container-app py-8 lg:py-12">
          <Breadcrumb items={[{ label: 'Gallery' }]} />
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-medium uppercase tracking-widest text-accent-600 mb-2 flex items-center justify-center gap-2">
              <Camera className="h-4 w-4" />
              Real Photos, Real Stock
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-3">
              Gallery
            </h1>
            <p className="text-gray-600 text-sm sm:text-base lg:text-lg">
              Take a look inside our Pune warehouse, the appliances we stock,
              and the team that handles delivery and installation.
              {totalImages > 0 && ` ${totalImages} real photos and counting.`}
            </p>
          </div>
        </div>
      </section>

      {/* ===== Sections ===== */}
      {GALLERY_GROUPS.map((group) => {
        const Icon = iconForGroup[group.id as string] ?? Camera;
        return (
          <section key={group.id} className="container-app section-padding">
            <div className="mb-6 lg:mb-8">
              <div className="flex items-center gap-3 mb-2">
                <div className="h-10 w-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-gray-900">
                  {group.title}
                </h2>
              </div>
              <p className="text-sm sm:text-base text-gray-600 max-w-2xl">
                {group.description}
              </p>
            </div>

            {group.images.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center text-sm text-gray-500">
                No photos in this section yet.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {group.images.map((img, idx) => (
                  <figure
                    key={img.src + idx}
                    className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-xl transition-all"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <figcaption className="px-4 py-3 text-xs sm:text-sm text-gray-700">
                      {img.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          </section>
        );
      })}

      {/* ===== CTA ===== */}
      <CTASection />

      {/* ===== How to add your own photos ===== */}
      <section className="bg-gray-50">
        <div className="container-app py-10 lg:py-14">
          <div className="max-w-3xl mx-auto bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 shadow-sm">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-gray-900 mb-3">
              How to add or change photos on this page
            </h2>
            <ol className="list-decimal list-inside space-y-2 text-sm sm:text-base text-gray-700 leading-relaxed">
              <li>
                Drop the new photo (JPEG / PNG, 1600px+ wide) into{' '}
                <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">
                  public/images/gallery/
                </code>
                .
              </li>
              <li>
                Add an entry to the matching array in{' '}
                <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">
                  lib/gallery.ts
                </code>{' '}
                with the <code className="text-xs">src</code>,{' '}
                <code className="text-xs">alt</code> and{' '}
                <code className="text-xs">caption</code>.
              </li>
              <li>Save the file — the gallery page updates automatically.</li>
            </ol>
            <p className="text-xs text-gray-500 mt-4">
              See the project README for full instructions.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
