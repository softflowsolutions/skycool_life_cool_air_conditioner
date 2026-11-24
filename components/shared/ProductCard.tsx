import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag } from 'lucide-react';
import type { Product } from '@/types';
import { formatPrice } from '@/lib/utils';
import { getFeaturedPrice } from '@/lib/featured';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const href = `/rent/${product.category}/${product.subCategory}/${product.slug}`;
  const isComingSoon = Boolean(product.comingSoon);

  return (
    <Link
      href={href}
      className={`group block bg-white border border-gray-200 rounded-lg overflow-hidden transition-shadow hover:shadow-md ${className || ''}`}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] bg-gray-50 overflow-hidden">
        {isComingSoon && (
          <div className="absolute top-2 left-2 z-10">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold tracking-wide uppercase bg-amber-500 text-white shadow-sm">
              Coming Soon
            </span>
          </div>
        )}
        <Image
          src={product.images[0]}
          alt={`${product.name} for rent`}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className={`object-cover transition-transform duration-300 ${isComingSoon ? 'opacity-85 grayscale-[20%]' : 'group-hover:scale-[1.03]'}`}
          loading="lazy"
        />
      </div>

      {/* Content */}
      <div className="p-3.5">
        <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 mb-1 leading-snug min-h-[2.5rem] group-hover:text-gray-700">
          {product.name}
        </h3>

        {/* Price Display / Coming Soon */}
        {isComingSoon ? (
          <div className="flex items-center gap-1.5 mb-2 min-h-[2.5rem]">
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200">
              Coming Soon
            </span>
          </div>
        ) : (
          <div className="space-y-0.5 mb-2 min-h-[2.5rem]">
            <div className="flex items-baseline justify-between gap-1">
              <div className="flex items-baseline gap-1">
                <span className="text-base font-bold text-gray-900">
                  ₹{(product.rentalPackages && product.rentalPackages.length > 0
                    ? product.rentalPackages[0].price
                    : getFeaturedPrice(product)
                  ).toLocaleString('en-IN')}
                </span>
                <span className="text-xs text-gray-500 font-medium">
                  / {product.rentalPackages && product.rentalPackages.length > 0
                    ? product.rentalPackages[0].label
                    : 'month'}
                </span>
              </div>
              {product.dailyPrice && (
                <span className="text-[10px] font-semibold text-sky-700 bg-sky-50 px-1.5 py-0.5 rounded border border-sky-100 whitespace-nowrap">
                  {typeof product.dailyPrice === 'number'
                    ? `₹${product.dailyPrice}/day`
                    : '1 Day Avail.'}
                </span>
              )}
            </div>
            {product.rentalPackages && product.rentalPackages.length > 1 && (
              <div className="text-[11px] text-gray-500 truncate">
                {product.rentalPackages.map((p) => `${p.durationMonths}M: ₹${p.price.toLocaleString('en-IN')}`).join(' · ')}
              </div>
            )}
          </div>
        )}

        {/* Action Button */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500">{product.brand}</span>
          {isComingSoon ? (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-gray-400 bg-gray-100 px-2.5 py-1 rounded cursor-not-allowed">
              Coming Soon
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-gray-900 group-hover:text-red-600 transition-colors">
              <ShoppingBag className="h-3.5 w-3.5" />
              Rent
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}