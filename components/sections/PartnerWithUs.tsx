import { Wrench, Package, ArrowRight, Phone, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';
import { generateCallLink, generateWhatsAppLink } from '@/lib/utils';

const whatsappMsg =
  "Hi Life Cool Air Conditioner! I'd like to partner with you as a ";

export function PartnerWithUs() {
  return (
    <section className="bg-gray-900 py-12 sm:py-16 lg:py-20">
      <div className="container-app">
        <div className="text-center mb-10 lg:mb-12">
          <p className="text-xs font-medium uppercase tracking-widest text-sky-300 mb-2">
            Partner With Us
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3 tracking-tight">
            Grow With Life Cool Air Conditioner
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto text-sm sm:text-base">
            Join our technician network or supply us with quality appliances.
            We pay on time, every time.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-5 lg:gap-6">
          {/* Technician Card */}
          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6 lg:p-8 flex flex-col">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-12 w-12 rounded-xl bg-sky-500/15 text-sky-300 flex items-center justify-center">
                <Wrench className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-sky-300 font-semibold">
                  For Technicians
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  Join Our Service Network
                </h3>
              </div>
            </div>

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-5">
              Certified AC, fridge and home-appliance technicians — get steady
              jobs, on-time payouts, and a steady flow of service requests
              from customers across Pune and India.
            </p>

            <ul className="space-y-2 mb-6 text-sm text-gray-200">
              <li className="flex items-start gap-2">
                <span className="mt-0.5 h-4 w-4 rounded-full bg-sky-500 text-white flex items-center justify-center flex-shrink-0 text-[10px]">
                  ✓
                </span>
                Verified leads from real customers
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 h-4 w-4 rounded-full bg-sky-500 text-white flex items-center justify-center flex-shrink-0 text-[10px]">
                  ✓
                </span>
                Weekly payouts with transparent rates
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 h-4 w-4 rounded-full bg-sky-500 text-white flex items-center justify-center flex-shrink-0 text-[10px]">
                  ✓
                </span>
                30-day service warranty on every job
              </li>
            </ul>

            <div className="mt-auto flex flex-col sm:flex-row gap-2">
              <a
                href={generateWhatsAppLink(
                  whatsappMsg + 'certified technician.',
                  SITE_CONFIG.whatsapp
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white rounded-xl px-4 py-3 font-bold text-sm transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Register on WhatsApp
              </a>
              <a
                href={generateCallLink(SITE_CONFIG.phone)}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-white text-gray-900 rounded-xl px-4 py-3 font-bold text-sm hover:bg-gray-100 transition-colors"
              >
                <Phone className="h-4 w-4" />
                Call to Register
              </a>
            </div>
          </div>

          {/* Vendor Card */}
          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6 lg:p-8 flex flex-col">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-12 w-12 rounded-xl bg-amber-500/15 text-amber-300 flex items-center justify-center">
                <Package className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-amber-300 font-semibold">
                  For Vendors
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  Supply Quality Appliances
                </h3>
              </div>
            </div>

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-5">
              Manufacturers, distributors and dealers — partner with us to
              supply rental-grade ACs, fridges and home appliances. Bulk
              orders, consistent demand, transparent purchase process.
            </p>

            <ul className="space-y-2 mb-6 text-sm text-gray-200">
              <li className="flex items-start gap-2">
                <span className="mt-0.5 h-4 w-4 rounded-full bg-amber-500 text-white flex items-center justify-center flex-shrink-0 text-[10px]">
                  ✓
                </span>
                Recurring bulk orders for the rental fleet
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 h-4 w-4 rounded-full bg-amber-500 text-white flex items-center justify-center flex-shrink-0 text-[10px]">
                  ✓
                </span>
                Long-term purchase agreements
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 h-4 w-4 rounded-full bg-amber-500 text-white flex items-center justify-center flex-shrink-0 text-[10px]">
                  ✓
                </span>
                On-time payment via UPI / Bank transfer
              </li>
            </ul>

            <div className="mt-auto flex flex-col sm:flex-row gap-2">
              <a
                href={`mailto:${SITE_CONFIG.adminEmail}?subject=Vendor%20Registration%20Enquiry`}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-gray-900 rounded-xl px-4 py-3 font-bold text-sm transition-colors"
              >
                <ArrowRight className="h-4 w-4" />
                Email Us to Register
              </a>
              <a
                href={generateWhatsAppLink(
                  whatsappMsg + 'vendor / supplier.',
                  SITE_CONFIG.whatsapp
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-white text-gray-900 rounded-xl px-4 py-3 font-bold text-sm hover:bg-gray-100 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}