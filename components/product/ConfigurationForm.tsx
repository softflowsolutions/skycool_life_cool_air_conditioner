'use client';

import { useState, useMemo } from 'react';
import { Minus, Plus, Phone, MapPin, Calendar, ShieldCheck, MessageCircle, AlertCircle, Clock } from 'lucide-react';
import type { Product } from '@/types';
import { CITIES, SITE_CONFIG } from '@/lib/constants';
import { cn, formatPrice, generateWhatsAppLink, generateCallLink } from '@/lib/utils';

interface ConfigurationFormProps {
  product: Product;
}

export function ConfigurationForm({ product }: ConfigurationFormProps) {
  // If product is Coming Soon, render disabled view (no enquiry generation, grayed out buttons)
  if (product.comingSoon) {
    return (
      <div className="bg-gray-50 rounded-2xl p-6 sm:p-8 border-2 border-dashed border-gray-300 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-300">
          <Clock className="h-3.5 w-3.5" />
          Coming Soon
        </div>
        <h3 className="font-display font-bold text-xl sm:text-2xl text-gray-800">
          Enquiries & Bookings Currently Unavailable
        </h3>
        <p className="text-sm text-gray-600 max-w-lg mx-auto leading-relaxed">
          <strong>{product.name}</strong> is currently arriving in our catalog. Rental configuration, online booking, and enquiry submissions are temporarily closed for this item.
        </p>

        {/* Grayed out disabled action buttons */}
        <div className="pt-2 max-w-md mx-auto space-y-2.5">
          <button
            type="button"
            disabled
            className="w-full inline-flex items-center justify-center gap-2 bg-gray-200 text-gray-400 border border-gray-300 rounded-xl px-6 py-3.5 font-bold text-base cursor-not-allowed select-none opacity-60"
          >
            <MessageCircle className="h-5 w-5" />
            Order on WhatsApp (Disabled)
          </button>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled
              className="inline-flex items-center justify-center gap-2 bg-gray-100 text-gray-400 border border-gray-200 rounded-xl px-4 py-3 font-bold text-sm cursor-not-allowed select-none opacity-60"
            >
              <Phone className="h-4 w-4" />
              Call (Disabled)
            </button>
            <button
              type="button"
              disabled
              className="inline-flex items-center justify-center gap-2 bg-gray-100 text-gray-400 border border-gray-200 rounded-xl px-4 py-3 font-bold text-sm cursor-not-allowed select-none opacity-60"
            >
              <Calendar className="h-4 w-4" />
              Enquiry Closed
            </button>
          </div>
        </div>
        <div className="text-xs text-gray-500 pt-1 flex items-center justify-center gap-1.5">
          <AlertCircle className="h-3.5 w-3.5 text-gray-400" />
          Buttons are disabled because this product is marked Coming Soon.
        </div>
      </div>
    );
  }

  // Active product rental packages from price sheet
  const packages = product.rentalPackages && product.rentalPackages.length > 0
    ? product.rentalPackages
    : [
        { label: '1 Month', price: product.pricing.monthly, durationMonths: 1 },
        { label: '3 Months', price: product.pricing.quarterly, durationMonths: 3 },
        { label: '6 Months', price: product.pricing.halfYearly, durationMonths: 6 },
        { label: '12 Months', price: product.pricing.yearly, durationMonths: 12 },
      ];

  const [selectedIdx, setSelectedIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [city, setCity] = useState(CITIES[0]);
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedPkg = packages[selectedIdx] || packages[0];
  const total = useMemo(() => selectedPkg.price * quantity, [selectedPkg, quantity]);
  const monthlyTotal = useMemo(
    () => Math.round(total / (selectedPkg.durationMonths || 1)),
    [total, selectedPkg]
  );

  const whatsappMessage = `Hi ${SITE_CONFIG.name} Team! 🧊

I want to rent the following:

📦 Product: ${product.name}
🏷️ Brand: ${product.brand}
📊 Capacity: ${product.capacity}
🔢 Quantity: ${quantity}
⏱️ Package: ${selectedPkg.label}
📍 City: ${city}
💰 Total Package: ${formatPrice(total)}
📅 Monthly Equivalent: ${formatPrice(monthlyTotal)}
${product.shippingNote ? `🚚 Note: ${product.shippingNote}` : ''}

Please confirm availability and share payment details.

---
Sent from: ${SITE_CONFIG.name} website`;

  const handleWhatsApp = () => {
    if (!agreed) {
      setError('Please accept the Terms & Conditions to proceed.');
      return;
    }
    setError(null);
    window.open(generateWhatsAppLink(whatsappMessage, SITE_CONFIG.whatsapp), '_blank');
  };

  return (
    <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg border border-gray-100 space-y-5">
      <div>
        <h3 className="font-display font-bold text-lg text-gray-900 mb-3">Configure Your Rental</h3>

        {/* Package Selection */}
        <div>
          <label className="text-xs uppercase tracking-wider font-semibold text-gray-500 mb-2 block">
            Rental Package
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
            {packages.map((pkg, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={cn(
                  'px-3 py-2.5 rounded-xl text-sm font-semibold transition-all border-2 text-center',
                  selectedIdx === idx
                    ? 'bg-accent text-white border-transparent shadow-sm'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400'
                )}
              >
                <div>{pkg.label}</div>
                <div className="text-[11px] opacity-80 mt-0.5">
                  {formatPrice(pkg.price)}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Daily Rental Note if applicable */}
      {product.dailyPrice && (
        <div className="bg-sky-50 border border-sky-200 text-sky-800 rounded-xl p-3 text-xs flex items-center gap-2">
          <Calendar className="h-4 w-4 text-sky-600 flex-shrink-0" />
          <span>
            Need this on a daily basis? Daily rental is available at{' '}
            <strong>
              {typeof product.dailyPrice === 'number'
                ? `₹${product.dailyPrice.toLocaleString('en-IN')}/day`
                : product.dailyPrice}
            </strong>
            . Select your package above or reach us on WhatsApp.
          </span>
        </div>
      )}

      {/* Quantity */}
      <div>
        <label className="text-xs uppercase tracking-wider font-semibold text-gray-500 mb-2 block">
          Quantity
        </label>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            disabled={quantity <= 1}
            className="h-10 w-10 rounded-xl bg-gray-100 hover:bg-gray-200 disabled:opacity-40 flex items-center justify-center text-gray-700"
            aria-label="Decrease quantity"
          >
            <Minus className="h-4 w-4" />
          </button>
          <div className="flex-1 text-center">
            <span className="font-display text-2xl font-bold text-gray-900">{quantity}</span>
            <span className="text-xs text-gray-500 ml-2">units</span>
          </div>
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(10, q + 1))}
            disabled={quantity >= 10}
            className="h-10 w-10 rounded-xl bg-gray-100 hover:bg-gray-200 disabled:opacity-40 flex items-center justify-center text-gray-700"
            aria-label="Increase quantity"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* City */}
      <div>
        <label className="text-xs uppercase tracking-wider font-semibold text-gray-500 mb-2 block">
          Delivery City
        </label>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="input-base pl-10 pr-8 appearance-none bg-no-repeat bg-right cursor-pointer"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='12' viewBox='0 0 12 12' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M3 4.5L6 7.5L9 4.5' stroke='%236B7280' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E")`,
              backgroundPosition: 'right 1rem center',
            }}
          >
            {CITIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Price Summary */}
      <div className="bg-gray-900 rounded-2xl p-4 sm:p-5 text-white">
        <div className="flex justify-between items-baseline mb-1.5">
          <span className="text-sm opacity-90">Total for {selectedPkg.label} ({quantity} {quantity === 1 ? 'unit' : 'units'})</span>
          <span className="font-display text-2xl sm:text-3xl font-extrabold">{formatPrice(total)}</span>
        </div>
        <div className="flex justify-between items-center text-xs sm:text-sm opacity-90">
          <span>≈ {formatPrice(monthlyTotal)}/month per unit</span>
          {product.deposit === 0 && (
            <span className="bg-white/20 px-2 py-0.5 rounded-full font-bold text-[11px]">
              Zero Deposit
            </span>
          )}
        </div>
      </div>

      {/* CTA Buttons */}
      <div className="space-y-2.5">
        <button
          type="button"
          onClick={handleWhatsApp}
          className="w-full inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white rounded-xl px-6 py-3.5 font-bold text-base shadow-md transition-all active:scale-[0.98]"
        >
          <MessageCircle className="h-5 w-5" />
          Order on WhatsApp
        </button>
        <div className="grid grid-cols-2 gap-2">
          <a
            href={generateCallLink(SITE_CONFIG.phone)}
            className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-white rounded-xl px-4 py-3 font-bold text-sm shadow-md transition-all"
          >
            <Phone className="h-4 w-4" />
            Call Now
          </a>
          <a
            href="#enquiry"
            className="inline-flex items-center justify-center gap-2 bg-white border-2 border-sky-500 text-sky-600 hover:bg-sky-50 rounded-xl px-4 py-3 font-bold text-sm transition-all"
          >
            <Calendar className="h-4 w-4" />
            Send Enquiry
          </a>
        </div>
      </div>

      {/* Terms Checkbox */}
      <div>
        <label className="flex items-start gap-2 cursor-pointer group">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => {
              setAgreed(e.target.checked);
              if (e.target.checked) setError(null);
            }}
            className="mt-0.5 h-4 w-4 rounded border-gray-300 text-sky-600 focus:ring-sky-500 cursor-pointer flex-shrink-0"
          />
          <span className="text-xs text-gray-600 leading-relaxed">
            I agree to the{' '}
            <a href="/terms" target="_blank" rel="noopener noreferrer" className="text-sky-600 hover:underline font-semibold">
              Terms & Conditions
            </a>
            {' '}and{' '}
            <a href="/privacy" target="_blank" rel="noopener noreferrer" className="text-sky-600 hover:underline font-semibold">
              Privacy Policy
            </a>
            . I understand that submitting this enquiry does not guarantee availability.
          </span>
        </label>
        {error && (
          <p className="text-xs text-red-600 mt-1.5 flex items-center gap-1">
            <ShieldCheck className="h-3 w-3" />
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
