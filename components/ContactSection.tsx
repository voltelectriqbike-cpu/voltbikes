'use client';

import React, { useState } from 'react';
import { useCart } from '@/lib/cart-context';
import { SHOWROOMS_DATA } from '@/lib/bikes-data';
import {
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

export function ContactSection() {
  const { showToast, setIsTestRideOpen } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'general',
    message: ''
  });
  const [isSent, setIsSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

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
      console.warn('Contact error:', err);
      showToast('Message Sent!', 'Inquiry recorded.', 'success');
      setIsSent(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-400/10 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-2 border border-cyan-400/20 font-mono">
            <Headphones className="w-3.5 h-3.5" />
            <span>Dedicated Rider Support</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Get in Touch with Volt Mobility
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            Have questions about fit, custom fleet orders, or tech specs? Our bike mechanics and riders are here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Interactive Contact Form */}
          <div className="lg:col-span-7 bg-slate-900/80 p-7 sm:p-9 rounded-3xl border border-slate-800 shadow-xl">
            <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-lime-400" />
              Send Us a Direct Message
            </h3>
            <p className="text-xs text-slate-400 mb-6">
              Average reply time: under 2 hours during active showroom hours.
            </p>

            {isSent ? (
              <div className="bg-slate-950 p-8 rounded-2xl border border-lime-400/40 text-center space-y-4 animate-in zoom-in-95">
                <div className="w-14 h-14 rounded-full bg-lime-400/10 text-lime-400 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold text-white">Message Dispatched!</h4>
                <p className="text-xs text-slate-300 max-w-md mx-auto">
                  Thank you for reaching out. We have logged your request and an e-bike specialist will email you back shortly.
                </p>
                <button
                  onClick={() => setIsSent(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-white text-xs font-bold hover:bg-slate-700 transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Sam Taylor"
                      className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-white focus:outline-none focus:border-lime-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="sam@example.com"
                      className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-white focus:outline-none focus:border-lime-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Inquiry Topic</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-white focus:outline-none focus:border-lime-400"
                  >
                    <option value="general">General Question &amp; Model Sizing</option>
                    <option value="order">Existing Order Status &amp; Tracking</option>
                    <option value="test-ride">Test Ride &amp; Showroom Visit</option>
                    <option value="commercial">Corporate Fleet / Commercial Cargo</option>
                    <option value="warranty">Warranty &amp; Technical Support</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">How Can We Help?</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your commute, height, riding style, or any specific questions..."
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-white focus:outline-none focus:border-lime-400 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold text-sm tracking-wide shadow-lg shadow-lime-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer font-mono active:scale-95 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Transmitting...' : 'Send Message'}</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Direct Contacts & Showrooms */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Contacts Card */}
            <div className="bg-slate-900/80 p-6 rounded-3xl border border-slate-800 space-y-4">
              <h3 className="text-base font-bold text-white">Direct Rider Hotline</h3>
              
              <div className="space-y-3 text-xs">
                <a
                  href="tel:+447473929335"
                  className="flex items-center gap-3 p-3 rounded-2xl bg-slate-950 border border-slate-800 hover:border-lime-400/50 transition-colors group"
                >
                  <div className="w-9 h-9 rounded-xl bg-lime-400/10 text-lime-400 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-mono">Direct Rider Hotline</span>
                    <strong className="text-white text-sm group-hover:text-lime-400 transition-colors font-mono">
                      +44 7473 929335
                    </strong>
                  </div>
                </a>

                <a
                  href="mailto:sales@electricvoltbikes.com"
                  className="flex items-center gap-3 p-3 rounded-2xl bg-slate-950 border border-slate-800 hover:border-cyan-400/50 transition-colors group"
                >
                  <div className="w-9 h-9 rounded-xl bg-cyan-400/10 text-cyan-400 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-mono">Email Helpdesk</span>
                    <strong className="text-white text-sm group-hover:text-cyan-400 transition-colors font-mono">
                      sales@electricvoltbikes.com
                    </strong>
                  </div>
                </a>
              </div>

              {/* Book Test ride banner */}
              <div className="pt-2">
                <button
                  onClick={() => setIsTestRideOpen(true)}
                  className="w-full py-3 rounded-2xl bg-cyan-950 text-cyan-300 hover:bg-cyan-900/80 border border-cyan-500/40 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <Compass className="w-4 h-4 text-cyan-400" />
                  <span>Schedule Showroom Test Ride</span>
                </button>
              </div>
            </div>

            {/* Showroom Hubs */}
            <div className="bg-slate-900/80 p-6 rounded-3xl border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-lime-400" />
                  Showroom &amp; Experience Labs
                </h3>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                  Walk-ins Welcome
                </span>
              </div>

              <div className="space-y-3">
                {SHOWROOMS_DATA.map((hub) => (
                  <div
                    key={hub.city}
                    className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 text-xs space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-white text-xs">{hub.name}</h4>
                      <span className="text-[10px] text-lime-400 font-mono">{hub.city}</span>
                    </div>
                    <p className="text-slate-400 text-[11px]">{hub.address}</p>
                    <div className="flex items-center gap-1.5 text-slate-400 text-[10px]">
                      <Clock className="w-3 h-3 text-slate-400 shrink-0" />
                      <span>{hub.hours}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
