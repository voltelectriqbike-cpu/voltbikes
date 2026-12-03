'use client';

import React from 'react';
import { useCart } from '@/lib/cart-context';
import {
  X,
  ShieldCheck,
  BatteryCharging,
  FileText,
  RotateCcw,
  Lock,
  Zap,
  CheckCircle2
} from 'lucide-react';

export function LegalModal() {
  const { activeLegalModal, setActiveLegalModal } = useCart();

  if (!activeLegalModal) return null;

  return (
    <div
      id="legal-modal-backdrop"
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in"
      onClick={() => setActiveLegalModal(null)}
    >
      <div
        id="legal-modal-content"
        className="w-full max-w-3xl bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 sm:p-8 relative my-8 max-h-[85vh] flex flex-col justify-between animate-in zoom-in-95 text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setActiveLegalModal(null)}
          className="absolute top-5 right-5 p-2 text-slate-400 hover:text-slate-950 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Content Scrollable Area */}
        <div className="overflow-y-auto pr-2 space-y-6">
          
          {/* Privacy Policy */}
          {activeLegalModal === 'privacy' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 text-cyan-700">
                <FileText className="w-6 h-6 text-cyan-600" />
                <h3 className="text-2xl font-black text-slate-950">Privacy Policy</h3>
              </div>
              <p className="text-xs text-slate-500">Last updated: August 2026</p>

              <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <h4 className="font-bold text-slate-950 text-base">1. Rider Information Collection</h4>
                <p>
                  Volt Bikes Technologies Inc. (&quot;Volt&quot;) collects only information necessary to fulfill your orders, provide telemetric GPS tracking services via the VoltOS companion application, and deliver warranty support. We never sell, lease, or monetize your personal commute data or GPS routing history to third-party advertisers.
                </p>

                <h4 className="font-bold text-slate-950 text-base">2. GPS Telemetry &amp; Anti-Theft Tracking</h4>
                <p>
                  When connected to the VoltOS app, ride telemetry (speed, cadence, battery temperature, distance) is stored with end-to-end encryption. Satellite GPS anti-theft location pins are only broadcasted when the owner explicitly toggles &quot;Stolen Bike Recovery Mode&quot; or requests emergency roadside assistance.
                </p>

                <h4 className="font-bold text-slate-950 text-base">3. Payment Details &amp; Security</h4>
                <p>
                  No payment credentials, card numbers, or wallet keys are collected on this storefront. Payment details and secure completion instructions for your chosen method are provided directly after each order is placed.
                </p>
              </div>
            </div>
          )}

          {/* Terms of Service */}
          {activeLegalModal === 'terms' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 text-lime-700">
                <Lock className="w-6 h-6 text-lime-600" />
                <h3 className="text-2xl font-black text-slate-950">Terms of Service</h3>
              </div>
              <p className="text-xs text-slate-500">Effective from 2026-2027 Model Year</p>

              <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <h4 className="font-bold text-slate-950 text-base">1. Vehicle Classification &amp; Local Laws</h4>
                <p>
                  Volt electric bicycles are engineered to conform with Class 1, Class 2, and Class 3 electric bicycle standards (750W maximum motor output, 20 MPH throttle, 28 MPH assisted pedal speed). Riders are responsible for complying with local municipal helmet mandates and path restrictions.
                </p>

                <h4 className="font-bold text-slate-950 text-base">2. 2-Year Comprehensive Warranty Terms</h4>
                <p>
                  The Volt 2-Year Warranty covers original manufacturer defects across the hydroformed frame, battery pack, motor hub, controller electronics, and hydraulic disc brake calipers. Wear-and-tear items (brake pads, tire rubber, tubes, chain lubrication) are excluded from manufacturing warranty after initial 30 days.
                </p>

                <h4 className="font-bold text-slate-950 text-base">3. Authorized Modifications</h4>
                <p>
                  Tampering with internal motor controller firmware to exceed 750W motor safety limits voids the manufacturer warranty and cancels electric powertrain certification.
                </p>
              </div>
            </div>
          )}

          {/* Shipping & Return Policy */}
          {activeLegalModal === 'shipping' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 text-emerald-700">
                <RotateCcw className="w-6 h-6 text-emerald-600" />
                <h3 className="text-2xl font-black text-slate-950">Shipping &amp; Return Policy</h3>
              </div>
              <p className="text-xs text-slate-500">14-Day At-Home Trial Guarantee</p>

              <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <h4 className="font-bold text-slate-950 text-base">1. Insured Freight Delivery</h4>
                <p>
                  Orders placed before 2:00 PM PST are packaged and dispatched within 24 hours. Standard freight delivery takes 3 to 5 business days. Every shipment is fully insured against carrier damage.
                </p>

                <h4 className="font-bold text-slate-950 text-base">2. 14-Day At-Home Risk-Free Trial</h4>
                <p>
                  We want you to love every single commute. You have 14 days from delivery date to test ride your Volt bike for up to 30 odometer miles. If you decide it isn&apos;t the perfect fit, contact support for a prepaid return shipping label in the original box.
                </p>

                <h4 className="font-bold text-slate-950 text-base">3. White-Glove Assembled Service</h4>
                <p>
                  For customers who choose White-Glove Assembled Delivery (+£79), a certified bike technician unboxes, tunes the hydraulic brakes and gear index, installs pedals, tests electrical systems, and delivers the bike directly to your doorstep 100% ready to ride.
                </p>
              </div>
            </div>
          )}

          {/* Battery Safety Guide */}
          {activeLegalModal === 'battery' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 text-lime-700">
                <BatteryCharging className="w-6 h-6 text-lime-600" />
                <h3 className="text-2xl font-black text-slate-950">Battery Safety &amp; Care Guide</h3>
              </div>
              <p className="text-xs text-slate-500">Samsung &amp; LG 21700 Automotive Cell Maintenance</p>

              <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <div className="p-4 rounded-2xl bg-lime-50 border border-lime-200 text-lime-900 text-xs">
                  <strong className="block text-sm font-bold text-lime-950 mb-1">Key Best Practice:</strong>
                  For maximum battery longevity (1,000+ cycles), store and charge your lithium battery between 50°F and 77°F (10°C to 25°C) and avoid prolonged direct desert sunlight while parked.
                </div>

                <h4 className="font-bold text-slate-950 text-base">1. Smart Charging Recommendations</h4>
                <ul className="list-disc pl-5 space-y-1 text-slate-600">
                  <li>Always use the official Volt GaN Smart Charger included with your bike.</li>
                  <li>You do not need to fully discharge the battery before recharging. Lithium 21700 cells have zero memory effect.</li>
                  <li>Unplug the charger once the indicator LED shifts from solid Red (charging) to solid Green (100% balanced).</li>
                </ul>

                <h4 className="font-bold text-slate-950 text-base">2. Winter &amp; Cold Weather Riding</h4>
                <p>
                  Like all electric vehicles, riding in sub-freezing temperatures temporarily reduces battery range by 15% to 20%. Store the removable battery indoors at room temperature before sliding it onto the frame for your morning ride.
                </p>

                <h4 className="font-bold text-slate-950 text-base">3. Water &amp; Cleaning Precautions</h4>
                <p>
                  Volt battery packs are rated IPX6 heavy rain spray resistant. However, never submerge the battery in deep standing water and never use a high-pressure industrial power washer directly on the charging port pins.
                </p>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="pt-6 mt-4 border-t border-slate-200 flex justify-end">
          <button
            onClick={() => setActiveLegalModal(null)}
            className="px-6 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-white font-bold text-xs transition-colors cursor-pointer"
          >
            Close Document
          </button>
        </div>

      </div>
    </div>
  );
}
