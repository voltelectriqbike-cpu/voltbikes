'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/lib/cart-context';
import {
  Zap,
  ShoppingBag,
  Menu,
  X,
  Phone,
  ShieldCheck,
  ChevronRight,
  Sparkles,
  Compass
} from 'lucide-react';

export function Header() {
  const { itemCount, subtotal, setIsCartOpen, setIsTestRideOpen, setIsContactOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Shop', href: '/shop' },
    { label: 'About & Tech', href: '/about' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Contact', href: '/contact' },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Top Notification Announcement Bar */}
      <div
        id="top-announcement-bar"
        className="bg-slate-900 text-slate-200 text-xs py-2 px-3 sm:px-4 border-b border-slate-800"
      >
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 overflow-hidden">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-lime-400/20 text-lime-400 font-semibold border border-lime-400/30 text-[11px] shrink-0 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-lime-400 animate-ping" />
              NEW SEASON
            </span>
            <span className="hidden md:inline text-slate-200 truncate">
              Use code <strong className="text-lime-400 font-mono">VOLT10</strong> for 10% off + Free Insured Shipping
            </span>
            <span className="md:hidden text-slate-200 text-[11px] truncate">
              Code: <strong className="text-lime-400 font-mono">VOLT10</strong> (10% off)
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-5 text-slate-300 text-xs shrink-0">
            <button
              id="header-test-ride-top-btn"
              onClick={() => setIsTestRideOpen(true)}
              className="hover:text-cyan-400 transition-colors flex items-center gap-1 cursor-pointer py-1"
            >
              <Compass className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden sm:inline font-medium">Book Test Ride</span>
              <span className="sm:hidden text-[11px] font-medium">Test Ride</span>
            </button>
            <div className="h-3 w-px bg-slate-700 hidden sm:block" />
            <a
              id="header-phone-hotline"
              href="tel:+447473929335"
              className="hover:text-white transition-colors hidden sm:flex items-center gap-1"
            >
              <Phone className="w-3 h-3 text-slate-400" />
              <span>+44 7473 929335</span>
            </a>
            <div className="h-3 w-px bg-slate-700 hidden md:block" />
            <div className="hidden md:flex items-center gap-1 text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-lime-400" />
              <span>2-Yr Warranty</span>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Main Navigation Header */}
      <header
        id="main-sticky-header"
        className={`w-full sticky top-0 z-50 transition-all duration-200 ${
          scrolled
            ? 'bg-white/98 shadow-md border-b border-slate-200 backdrop-blur-md'
            : 'bg-white/95 shadow-xs border-b border-slate-200 backdrop-blur-md'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-3.5 flex items-center justify-between gap-3">
          {/* Brand Logo & Site Icon */}
          <Link
            id="brand-logo-link"
            href="/"
            className="flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-lime-500 rounded-xl p-1 shrink-0"
          >
            <div className="relative w-10 h-10 rounded-xl bg-slate-950 p-1 flex items-center justify-center border border-lime-400/40 shadow-md shadow-lime-500/10 group-hover:scale-105 transition-transform duration-200">
              <Image
                src="/icon.svg"
                alt="Volt Electric Dirt Bikes Site Icon"
                width={32}
                height={32}
                className="w-full h-full object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5 leading-none">
                <span className="text-2xl font-black tracking-tight text-slate-950 font-mono">
                  VOLT
                </span>
                <span className="text-2xl font-bold tracking-wider text-lime-600">
                  BIKES
                </span>
              </div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-slate-600 mt-1 font-mono">
                Electric Dirt Bikes
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Menu Bar */}
          <nav
            id="desktop-nav-menu"
            aria-label="Main Navigation"
            className="hidden md:flex items-center gap-1 bg-slate-100/90 border border-slate-200/90 rounded-full px-3 py-1.5 shadow-2xs"
          >
            {navLinks.map((link) => (
              <Link
                key={link.label}
                id={`nav-link-${link.label.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                href={link.href}
                className="px-3.5 py-1.5 text-xs lg:text-sm font-semibold text-slate-700 hover:text-slate-950 hover:bg-white rounded-full transition-all duration-150 cursor-pointer shadow-none hover:shadow-2xs"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Action Controls & Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Build & Order CTA */}
            <Link
              id="header-order-now-cta"
              href="/shop"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-bold text-slate-950 bg-lime-400 hover:bg-lime-300 active:scale-95 rounded-xl shadow-md shadow-lime-500/20 transition-all font-mono min-h-[44px] cursor-pointer"
            >
              <span>Build &amp; Order</span>
              <ChevronRight className="w-4 h-4" />
            </Link>

            {/* Shopping Cart Trigger Button */}
            <button
              id="header-cart-toggle-btn"
              onClick={() => setIsCartOpen(true)}
              className="relative min-w-[44px] min-h-[44px] p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 transition-all active:scale-95 flex items-center justify-center cursor-pointer"
              aria-label="Open Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5 text-slate-800" />
              {itemCount > 0 && (
                <span
                  id="header-cart-badge"
                  className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-slate-950 text-lime-400 text-[11px] font-bold flex items-center justify-center shadow-md animate-in zoom-in font-mono"
                >
                  {itemCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Hamburger Button */}
            <button
              id="mobile-menu-hamburger-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden min-w-[44px] min-h-[44px] px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-slate-900" /> : <Menu className="w-5 h-5 text-slate-900" />}
              <span className="text-xs font-semibold">Menu</span>
            </button>
          </div>
        </div>

        {/* Mobile Quick-Navigation Row */}
        <div className="md:hidden border-t border-slate-200 bg-slate-50 px-3 py-2 overflow-x-auto no-scrollbar flex items-center gap-1.5">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              id={`mobile-quicklink-${link.label.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              href={link.href}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:text-slate-950 bg-white hover:bg-slate-100 border border-slate-200 whitespace-nowrap transition-colors min-h-[36px] flex items-center cursor-pointer shadow-2xs"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </header>

      {/* Mobile Slide-Out Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-backdrop"
          className="fixed inset-0 z-50 lg:hidden bg-slate-950/60 backdrop-blur-sm flex justify-end animate-in fade-in"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            id="mobile-nav-drawer"
            className="w-4/5 max-w-sm bg-white h-full p-6 flex flex-col justify-between border-l border-slate-200 shadow-2xl animate-in slide-in-from-right"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-slate-950 p-1 flex items-center justify-center border border-lime-400/40">
                    <Image
                      src="/icon.svg"
                      alt="Volt Electric Dirt Bikes Icon"
                      width={24}
                      height={24}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-xl font-bold font-mono text-slate-950">VOLT BIKES</span>
                </div>
                <button
                  id="mobile-nav-close-btn"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-slate-500 hover:text-slate-950 rounded-lg bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-6 flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-4 py-3 text-base font-semibold text-slate-800 hover:text-slate-950 hover:bg-slate-50 rounded-xl transition-colors flex items-center justify-between cursor-pointer border border-transparent hover:border-slate-200"
                  >
                    <span>{link.label}</span>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 space-y-3">
              <button
                id="mobile-test-ride-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsTestRideOpen(true);
                }}
                className="w-full py-3 px-4 rounded-xl bg-cyan-50 text-cyan-900 hover:bg-cyan-100 border border-cyan-200 text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
              >
                <Compass className="w-4 h-4 text-cyan-700" />
                <span>Book Free Test Ride</span>
              </button>
              <Link
                id="mobile-order-now-btn"
                href="/shop"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3 px-4 rounded-xl bg-lime-400 text-slate-950 hover:bg-lime-300 font-bold text-sm text-center block shadow-lg shadow-lime-500/20 cursor-pointer font-mono"
              >
                Explore Full Shop Catalog
              </Link>
              <div className="text-center pt-2">
                <p className="text-xs text-slate-500">Support Helpline: <a href="tel:+447473929335" className="hover:text-slate-900 font-bold">+44 7473 929335</a></p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
