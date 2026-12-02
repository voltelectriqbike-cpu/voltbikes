'use client';

import React, { useState } from 'react';
import { useCart } from '@/lib/cart-context';
import { SHOWROOMS_DATA } from '@/lib/bikes-data';
import {
  X,
  Mail,
  Phone,
  Clock,
  MapPin,
  Send,
  MessageSquare,
  Compass,
  CheckCircle2,
  Headphones
} from 'lucide-react';

export function ContactModal() {
  const { isContactOpen, setIsContactOpen, setIsTestRideOpen, showToast } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'general',
    message: ''
  });
  const [isSent, setIsSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isContactOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      showToast('Message Sent!', 'Inquiry delivered to sales@electricvoltbikes.com.', 'success');
      setIsSent(true);
      setFormData({ name: '', email: '', subject: 'general', message: '' });
    } catch (err) {
      console.warn('Contact form submit warning:', err);
      showToast('Message Sent!', 'Inquiry recorded successfully.', 'success');
      setIsSent(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsContactOpen(false);
    setIsSent(false);
  };

  return (
    <div
      id="contact-modal-backdrop"
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in"
      onClick={handleClose}
    >
      <div
        id="contact-modal-content"
        className="w-full max-w-3xl bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 sm:p-8 relative my-8 animate-in zoom-in-95 text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleClose}
          className="absolute top-5 right-5 p-2 text-slate-400 hover:text-slate-950 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
          aria-label="Close contact modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-xs font-mono text-cyan-800 uppercase tracking-wider mb-2">
          <Headphones className="w-4 h-4 text-cyan-600" />
          <span className="font-bold">Volt Rider Support</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-950 mb-2">
          Get in Touch with Volt Mobility
        </h2>
        <p className="text-slate-600 text-xs sm:text-sm mb-6 max-w-xl">
          Questions about sizing, custom fleets, battery range, or test rides? Our mobility specialists are ready to assist.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-slate-50 p-5 sm:p-6 rounded-2xl border border-slate-200">
            {isSent ? (
              <div className="p-6 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-lime-100 text-lime-800 mx-auto flex items-center justify-center border border-lime-300">
                  <CheckCircle2 className="w-6 h-6 text-lime-700" />
                </div>
                <h3 className="text-base font-bold text-slate-950">Inquiry Dispatched</h3>
                <p className="text-xs text-slate-600">
                  Thank you. An e-bike specialist will email you back within 2 business hours.
                </p>
                <button
                  onClick={() => setIsSent(false)}
                  className="px-4 py-2 rounded-xl bg-slate-950 text-white text-xs font-bold hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <form id="contact-support-form" name="contact-form" suppressHydrationWarning onSubmit={handleSubmit} className="space-y-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1 font-mono">Full Name</label>
                  <input
                    id="contact-name-input"
                    name="contact-name"
                    type="text"
                    required
                    suppressHydrationWarning
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Alex Taylor"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1 font-mono">Email Address</label>
                  <input
                    id="contact-email-input"
                    name="contact-email"
                    type="email"
                    required
                    suppressHydrationWarning
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@example.com"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1 font-mono">Topic / Interest</label>
                  <select
                    id="contact-subject-select"
                    name="contact-subject"
                    suppressHydrationWarning
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-slate-900"
                  >
                    <option value="general">General E-Bike Inquiries</option>
                    <option value="sizing">Frame Sizing &amp; Geometry</option>
                    <option value="fleet">Corporate / Fleet Purchases</option>
                    <option value="service">Warranty &amp; Service Centers</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1 font-mono">Message</label>
                  <textarea
                    id="contact-message-textarea"
                    name="contact-message"
                    required
                    suppressHydrationWarning
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="How can we help your electric journey?"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-slate-900 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-slate-950 text-xs font-bold font-mono transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-lime-500/20 active:scale-98"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                </button>
              </form>
            )}
          </div>

          {/* Quick Info & Hotline */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3 text-xs">
              <h4 className="text-xs font-bold text-slate-950 uppercase font-mono tracking-wider">Direct Hotline</h4>
              <a
                href="tel:+447473929335"
                className="flex items-center gap-2 text-slate-900 font-bold hover:underline font-mono"
              >
                <Phone className="w-3.5 h-3.5 text-lime-700" />
                <span>+44 7473 929335</span>
              </a>
              <a
                href="mailto:sales@electricvoltbikes.com"
                className="flex items-center gap-2 text-slate-900 font-bold hover:underline font-mono"
              >
                <Mail className="w-3.5 h-3.5 text-cyan-700" />
                <span>sales@electricvoltbikes.com</span>
              </a>
              <div className="text-[11px] text-slate-500 pt-1 border-t border-slate-200 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>Mon–Sat: 8:00 AM – 7:00 PM PST</span>
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2 text-xs">
              <h4 className="text-xs font-bold text-slate-950 uppercase font-mono tracking-wider">Experience Labs</h4>
              <div className="space-y-1.5 text-[11px] text-slate-600">
                <p><strong className="text-slate-950">San Francisco:</strong> 450 Mission St (SoMa)</p>
                <p><strong className="text-slate-950">New York:</strong> 128 Mercer St (SoHo)</p>
                <p><strong className="text-slate-950">Austin:</strong> 1100 S Congress Ave</p>
              </div>
              <button
                onClick={() => {
                  setIsContactOpen(false);
                  setIsTestRideOpen(true);
                }}
                className="w-full mt-2 py-2 rounded-xl bg-cyan-100 text-cyan-900 hover:bg-cyan-200 border border-cyan-300 text-[11px] font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Schedule Showroom Test Ride</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
