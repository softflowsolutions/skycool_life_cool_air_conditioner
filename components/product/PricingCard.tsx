import { Truck, Shield, Calendar, Info, Clock, AlertCircle } from 'lucide-react';
import type { Product } from '@/types';
import { formatPrice } from '@/lib/utils';

interface PricingCardProps {
  product: Product;
}

export function PricingCard({ product }: PricingCardProps) {
  // If product is Coming Soon, do NOT display prices
  if (product.comingSoon) {
    return (
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-5 sm:p-6 text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500 text-white mb-3 shadow-sm">
          <Clock className="h-3.5 w-3.5" />
          Coming Soon
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-1.5">Rentals Starting Soon</h3>
        <p className="text-xs sm:text-sm text-gray-600 max-w-md mx-auto leading-relaxed mb-4">
          This product is currently being added to our rental inventory. Pricing plans and online booking will be available shortly.
        </p>
        <div className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-white border border-amber-200 text-xs font-semibold text-amber-800">
          <AlertCircle className="h-4 w-4 text-amber-600" />
          Pricing & Enquiries Temporarily Unavailable
        </div>
      </div>
    );
  }

  // Active product pricing from sheet
  const packages = product.rentalPackages && product.rentalPackages.length > 0
    ? product.rentalPackages
    : [
        { label: '1 Month', price: product.pricing.monthly, durationMonths: 1 },
        { label: '3 Months', price: product.pricing.quarterly, durationMonths: 3 },
        { label: '6 Months', price: product.pricing.halfYearly, durationMonths: 6 },
        { label: '12 Months', price: product.pricing.yearly, durationMonths: 12 },
      ];

  const primaryMonthly = product.pricing.monthly > 0 ? product.pricing.monthly : Math.round(packages[0].price / (packages[0].durationMonths || 1));

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-5 shadow-sm">
      {/* Top headline price */}
      <div className="flex items-baseline justify-between gap-2 mb-1">
        <div>
          <div className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide">Starting Package</div>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="text-3xl sm:text-4xl font-extrabold text-gray-900">
              {formatPrice(packages[0].price)}
            </span>
            <span className="text-xs sm:text-sm text-gray-500 font-medium">/ {packages[0].label}</span>
          </div>
        </div>
        {product.deposit === 0 && (
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
            <Shield className="h-3.5 w-3.5" />
            Zero Deposit
          </span>
        )}
      </div>

      {/* Daily Price Highlight if available */}
      {product.dailyPrice && (
        <div className="flex items-center gap-2 bg-sky-50 border border-sky-200 text-sky-900 px-3 py-2 rounded-lg text-xs font-semibold my-3">
          <Calendar className="h-4 w-4 text-sky-600 flex-shrink-0" />
          <span>
            1 Day Rental:{' '}
            <strong className="text-sky-700 font-bold">
              {typeof product.dailyPrice === 'number'
                ? `₹${product.dailyPrice.toLocaleString('en-IN')} / day`
                : product.dailyPrice}
            </strong>
          </span>
        </div>
      )}

      {/* Trust Badges */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-600 mb-4 pb-3 border-b border-gray-200">
        <span className="flex items-center gap-1">
          <Truck className="h-3.5 w-3.5 text-gray-500" />
          {product.priceNotes?.toLowerCase().includes('installation included')
            ? 'Installation Included'
            : 'Fast Delivery & Setup'}
        </span>
        <span className="flex items-center gap-1">
          <Shield className="h-3.5 w-3.5 text-gray-500" />
          {product.deposit > 0 ? `₹${product.deposit.toLocaleString('en-IN')} Deposit` : 'No Hidden Deposit'}
        </span>
      </div>

      {/* Package Plans from price sheet */}
      <div className="space-y-2 mb-4">
        <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
          Available Rental Packages
        </div>
        {packages.map((plan, idx) => {
          const perMonth = plan.monthlyEquivalent || Math.round(plan.price / (plan.durationMonths || 1));
          return (
            <div
              key={idx}
              className={`flex items-center justify-between p-2.5 sm:p-3 rounded-lg border transition-colors ${
                plan.isPopular
                  ? 'bg-sky-50/70 border-sky-300 ring-1 ring-sky-300'
                  : 'bg-gray-50 border-gray-200 hover:bg-gray-100/70'
              }`}
            >
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-bold text-gray-900">{plan.label}</span>
                  {plan.isPopular && (
                    <span className="text-[10px] font-semibold bg-sky-600 text-white px-1.5 py-0.2 rounded">
                      Popular
                    </span>
                  )}
                </div>
                <div className="text-xs text-gray-500">
                  ≈ {formatPrice(perMonth)}/month
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm sm:text-base font-extrabold text-gray-900">
                  {formatPrice(plan.price)}
                </div>
                <div className="text-[10px] text-gray-500">Total Package</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Sheet Notes & Disclaimers */}
      {(product.priceNotes || product.shippingNote) && (
        <div className="mt-3 p-2.5 rounded-lg bg-amber-50/70 border border-amber-200/80 text-xs text-amber-900 space-y-1">
          {product.priceNotes && (
            <div className="flex items-start gap-1.5">
              <Info className="h-3.5 w-3.5 text-amber-700 flex-shrink-0 mt-0.5" />
              <span>{product.priceNotes}</span>
            </div>
          )}
          {product.shippingNote && (
            <div className="flex items-start gap-1.5">
              <Truck className="h-3.5 w-3.5 text-amber-700 flex-shrink-0 mt-0.5" />
              <span>{product.shippingNote}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
