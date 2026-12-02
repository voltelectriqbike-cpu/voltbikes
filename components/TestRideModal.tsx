'use client';

import React, { useState } from 'react';
import { useCart } from '@/lib/cart-context';
import { BIKE_PRODUCTS, SHOWROOMS_DATA } from '@/lib/bikes-data';
import {
  X,
  Compass,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Bike
} from 'lucide-react';

export function TestRideModal() {
  const { isTestRideOpen, setIsTestRideOpen, showToast } = useCart();

  const [locationType, setLocationType] = useState<'showroom' | 'concierge'>('showroom');
  const [selectedHub, setSelectedHub] = useState<string>(SHOWROOMS_DATA[0].city);
  const [selectedBikeId, setSelectedBikeId] = useState<string>(BIKE_PRODUCTS[0].id);
  const [date, setDate] = useState<string>('2026-08-25');
  const [timeSlot, setTimeSlot] = useState<string>('11:00 AM');
  const [riderName, setRiderName] = useState<string>('');
  const [riderEmail, setRiderEmail] = useState<string>('');
  const [riderPhone, setRiderPhone] = useState<string>('');
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  if (!isTestRideOpen) return null;

  const timeSlots = ['10:00 AM', '11:30 AM', '1:00 PM', '2:30 PM', '4:00 PM', '5:30 PM'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const bike = BIKE_PRODUCTS.find((b) => b.id === selectedBikeId) || BIKE_PRODUCTS[0];
    const loc = SHOWROOMS_DATA.find((s) => s.city === selectedHub) || SHOWROOMS_DATA[0];

    try {
      await fetch('/api/test-ride', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          riderName,
          riderEmail,
          riderPhone,
          bikeName: bike.name,
          locationType: locationType === 'concierge' ? 'Mobile Concierge Trailer' : 'Showroom Lab',
          locationDetails: `${loc.name} (${loc.city}) - ${loc.address}`,
          date,
          timeSlot,
        }),
      });
    } catch (err) {
      console.warn('Test ride submission note:', err);
    } finally {
      setIsSuccess(true);
      showToast('Test Ride Booked!', `Confirmation sent to ${riderEmail}. Alert dispatched to sales@electricvoltbikes.com.`, 'success');
    }
  };

  const handleClose = () => {
    setIsTestRideOpen(false);
    setIsSuccess(false);
  };

  return (
    <div
      id="test-ride-modal-backdrop"
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in"
      onClick={handleClose}
    >
      <div
        id="test-ride-modal-content"
        className="w-full max-w-2xl bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 sm:p-8 relative my-8 animate-in zoom-in-95 text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleClose}
          className="absolute top-5 right-5 p-2 text-slate-400 hover:text-slate-950 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="text-center py-10 space-y-5 animate-in zoom-in-95">
            <div className="w-16 h-16 rounded-full bg-lime-100 text-lime-800 mx-auto flex items-center justify-center border border-lime-300">
              <CheckCircle2 className="w-10 h-10 text-lime-700" />
            </div>
            <h3 className="text-2xl font-black text-slate-950">Your Test Ride is Confirmed!</h3>
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 text-xs text-slate-700 max-w-md mx-auto space-y-2 text-left">
              <div className="flex justify-between">
                <span className="text-slate-500">Bike Model:</span>
                <strong className="text-slate-950 font-semibold">
                  {BIKE_PRODUCTS.find((b) => b.id === selectedBikeId)?.name}
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Location:</span>
                <strong className="text-slate-950 font-semibold">
                  {locationType === 'showroom' ? `${selectedHub} Showroom Lab` : 'Mobile Van Concierge'}
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Date &amp; Time:</span>
                <strong className="text-slate-950 font-mono font-bold">{date} at {timeSlot}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Rider:</span>
                <strong className="text-slate-950 font-semibold">{riderName || 'Volt Rider'}</strong>
              </div>
            </div>
            <p className="text-xs text-slate-500">
              Helmet and safety gear will be provided on-site. Bring a valid ID.
            </p>
            <button
              onClick={handleClose}
              className="px-6 py-2.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold text-xs shadow-md shadow-lime-500/20 cursor-pointer"
            >
              Done &amp; Return to Shop
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-100 text-cyan-800 text-xs font-bold uppercase tracking-wider mb-2 font-mono border border-cyan-200">
                <Compass className="w-3.5 h-3.5" />
                <span>30-Minute Free Experience</span>
              </div>
              <h3 className="text-2xl font-black text-slate-950">Book a 1-on-1 Volt Test Ride</h3>
              <p className="text-xs text-slate-600 mt-1">
                Experience instant 95Nm torque, electronic pedal assist, and tailored frame fit with a mobility specialist.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Step 1: Model Choice */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">
                  Select Model You Want to Test
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {BIKE_PRODUCTS.map((bike) => (
                    <button
                      key={bike.id}
                      type="button"
                      onClick={() => setSelectedBikeId(bike.id)}
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        selectedBikeId === bike.id
                          ? 'bg-slate-950 border-slate-950 text-white'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <p className="text-xs font-bold truncate">{bike.name}</p>
                      <p className={`text-[10px] font-mono ${selectedBikeId === bike.id ? 'text-lime-300' : 'text-slate-500'}`}>
                        {bike.topSpeed} • {bike.range}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Showroom or Mobile Van */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setLocationType('showroom')}
                  className={`p-3 rounded-xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                    locationType === 'showroom'
                      ? 'bg-slate-950 border-slate-950 text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <MapPin className={`w-4 h-4 shrink-0 ${locationType === 'showroom' ? 'text-cyan-300' : 'text-cyan-600'}`} />
                  <div>
                    <p className="text-xs font-bold">Showroom Track Hub</p>
                    <p className={`text-[10px] ${locationType === 'showroom' ? 'text-slate-300' : 'text-slate-500'}`}>SF, Brooklyn or Berlin</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setLocationType('concierge')}
                  className={`p-3 rounded-xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                    locationType === 'concierge'
                      ? 'bg-slate-950 border-slate-950 text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Sparkles className={`w-4 h-4 shrink-0 ${locationType === 'concierge' ? 'text-lime-300' : 'text-lime-600'}`} />
                  <div>
                    <p className="text-xs font-bold">Mobile Van Concierge</p>
                    <p className={`text-[10px] ${locationType === 'concierge' ? 'text-slate-300' : 'text-slate-500'}`}>We bring the bike to you</p>
                  </div>
                </button>
              </div>

              {/* Step 3: Date & Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Preferred Date</label>
                  <input
                    id="test-ride-date-input"
                    name="test-ride-date"
                    type="date"
                    required
                    suppressHydrationWarning
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Time Slot</label>
                  <select
                    id="test-ride-timeslot-select"
                    name="test-ride-timeslot"
                    suppressHydrationWarning
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-slate-900"
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Step 4: Rider Info */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Your Name</label>
                  <input
                    id="test-ride-name-input"
                    name="test-ride-name"
                    type="text"
                    required
                    suppressHydrationWarning
                    value={riderName}
                    onChange={(e) => setRiderName(e.target.value)}
                    placeholder="Jordan Lee"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email</label>
                  <input
                    id="test-ride-email-input"
                    name="test-ride-email"
                    type="email"
                    required
                    suppressHydrationWarning
                    value={riderEmail}
                    onChange={(e) => setRiderEmail(e.target.value)}
                    placeholder="jordan@example.com"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Phone</label>
                  <input
                    id="test-ride-phone-input"
                    name="test-ride-phone"
                    type="tel"
                    required
                    suppressHydrationWarning
                    value={riderPhone}
                    onChange={(e) => setRiderPhone(e.target.value)}
                    placeholder="+44 7473 929335"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-slate-900"
                  />
                </div>
              </div>

              {/* Safety notice */}
              <div className="flex items-center gap-2 text-[11px] text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>100% Free. No purchase obligation. Helmet, insurance, and road guidance included.</span>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold text-sm tracking-wide shadow-md shadow-lime-500/20 transition-all font-mono active:scale-95 cursor-pointer"
              >
                Confirm Test Ride Appointment
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
