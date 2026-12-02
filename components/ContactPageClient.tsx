'use client';

import React, { useState } from 'react';
import { useCart } from '@/lib/cart-context';
import { Send, CheckCircle2, AlertCircle, Loader2, Mail, Phone, Clock } from 'lucide-react';

export function ContactPageClient() {
  const { showToast } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Question',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to submit inquiry.');
      }

      setIsSubmitted(true);
      showToast('Message Sent!', 'Our technical team will reply within 4 hours.', 'success');
    } catch (err: any) {
      setErrorMessage(err.message || 'An error occurred while submitting. Please try again.');
      showToast('Error', err.message || 'Submission error.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 shadow-lg">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-black text-slate-950 font-mono tracking-tight text-center">
            SEND DIRECT INQUIRY
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-600 text-center">
            Inquiries are routed directly to <strong className="text-slate-900">sales@electricvoltbikes.com</strong>.
          </p>

          {isSubmitted ? (
            <div className="mt-8 p-8 rounded-2xl bg-lime-500/10 border border-lime-500/30 text-center">
              <CheckCircle2 className="w-12 h-12 text-lime-600 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-slate-950 font-mono">Message Received Successfully!</h3>
              <p className="mt-2 text-sm text-slate-700">
                Thank you, <span className="font-bold">{formData.name}</span>. A copy of your inquiry has been sent to{' '}
                <span className="font-bold">{formData.email}</span>, and our specialist team will be in touch shortly.
              </p>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({ name: '', email: '', phone: '', subject: 'General Question', message: '' });
                }}
                className="mt-6 px-6 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-mono font-bold hover:bg-slate-800 transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              {errorMessage && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-slate-700 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Henderson"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-lime-400 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-slate-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. alex@example.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-lime-400 focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-slate-700 mb-1">
                    Phone Number (Optional)
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. +44 7700 900077"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-lime-400 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-slate-700 mb-1">
                    Inquiry Topic
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-lime-400 focus:bg-white"
                  >
                    <option value="General Question">General Question</option>
                    <option value="Custom Build &amp; Tuning">Custom Build &amp; Tuning</option>
                    <option value="Road Legal L1e Registration">Road Legal L1e Registration</option>
                    <option value="Test Ride Booking">Test Ride Booking</option>
                    <option value="B2B / Fleet Inquiries">B2B / Fleet Inquiries</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono font-bold uppercase text-slate-700 mb-1">
                  Your Message *
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about the bike model you are interested in, your riding experience, or questions..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-lime-400 focus:bg-white"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-6 rounded-xl bg-lime-400 hover:bg-lime-300 active:scale-95 text-slate-950 font-bold text-sm font-mono tracking-wide shadow-md shadow-lime-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Transmitting Message...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message to Volt Team</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
