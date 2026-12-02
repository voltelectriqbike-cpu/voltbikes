'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BikeProduct, Accessory, ACCESSORIES_DATA, SHOP_PRIMARY_CATEGORIES } from '@/lib/bikes-data';
import { useCart } from '@/lib/cart-context';
import {
  Search,
  SlidersHorizontal,
  Star,
  Zap,
  Gauge,
  BatteryCharging,
  Eye,
  ShoppingBag,
  ArrowRight,
  Sparkles,
  ChevronRight,
  ChevronDown,
  Filter,
  Check,
  Bike,
  ShieldCheck,
  Truck
} from 'lucide-react';

interface Props {
  initialBikes: BikeProduct[];
}

export function ShopCatalogClient({ initialBikes }: Props) {
  const { addBikeToCart, addAccessoryToCart, setQuickViewBike, setIsCartOpen, showToast } = useCart();

  // Top-level category tab: 'electric-dirt-bikes' | 'electric-quads' | 'brands' | 'parts-accessories' | 'all'
  const [activeMainCategory, setActiveMainCategory] = useState<string>('electric-dirt-bikes');
  const [activeSubCategory, setActiveSubCategory] = useState<string>('all');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  // Extract unique brands list
  const allBrands = useMemo(() => {
    const set = new Set<string>();
    initialBikes.forEach((b) => set.add(b.brand));
    return Array.from(set).sort();
  }, [initialBikes]);

  // Handle category tab clicks
  const handleSelectMainCategory = (catId: string) => {
    setActiveMainCategory(catId);
    setActiveSubCategory('all');
    if (catId === 'brands') {
      // Keep brand filter active
    } else {
      setSelectedBrand('all');
    }
  };

  // Filter bikes
  const filteredBikes = useMemo(() => {
    if (activeMainCategory === 'parts-accessories') {
      return [];
    }

    let list = [...initialBikes];

    // Filter by main category
    if (activeMainCategory === 'electric-dirt-bikes') {
      list = list.filter((b) => b.parentCategory === 'electric-dirt-bikes');
    } else if (activeMainCategory === 'electric-quads') {
      list = list.filter((b) => b.parentCategory === 'electric-quads');
    }

    // Filter by subcategory
    if (activeSubCategory !== 'all') {
      list = list.filter((b) => b.category === activeSubCategory);
    }

    // Filter by brand
    if (selectedBrand !== 'all') {
      list = list.filter((b) => b.brand.toLowerCase() === selectedBrand.toLowerCase());
    }

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (b) =>
          b.name.toLowerCase().includes(q) ||
          b.brand.toLowerCase().includes(q) ||
          b.tagline.toLowerCase().includes(q) ||
          b.categoryLabel.toLowerCase().includes(q) ||
          b.motor.toLowerCase().includes(q) ||
          b.description.toLowerCase().includes(q)
      );
    }

    // Sort
    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [initialBikes, activeMainCategory, activeSubCategory, selectedBrand, searchQuery, sortBy]);

  // Filter accessories
  const filteredAccessories = useMemo(() => {
    if (activeMainCategory !== 'parts-accessories') {
      return [];
    }

    let list = [...ACCESSORIES_DATA];

    if (activeSubCategory !== 'all') {
      list = list.filter((acc) => acc.category === activeSubCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (acc) =>
          acc.name.toLowerCase().includes(q) ||
          acc.description.toLowerCase().includes(q) ||
          acc.compatible.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    }

    return list;
  }, [activeMainCategory, activeSubCategory, searchQuery, sortBy]);

  const dirtBikeSubcategories = [
    { id: 'all', label: 'All Electric Dirt Bikes' },
    { id: 'adult-offroad', label: 'Adult Off-Road MX' },
    { id: 'road-legal', label: 'Road Legal Dual-Sport (L1e)' },
    { id: 'kids-youth', label: 'Kids & Youth Dirt Bikes' },
    { id: 'balance-bikes', label: 'Electric Balance Bikes' },
  ];

  const quadSubcategories = [
    { id: 'all', label: 'All Electric Quads' },
    { id: 'adult-quads', label: 'Adult 4x4 & Sport Quads' },
    { id: 'youth-quads', label: 'Youth Electric ATVs' },
    { id: 'kids-quads', label: 'Kids Mini Quads (Ages 4-10)' },
    { id: 'utility-quads', label: 'Utility & Farm Quads' },
  ];

  const accessorySubcategories = [
    { id: 'all', label: 'All Parts & Accessories' },
    { id: 'power', label: 'Batteries & Fast Chargers' },
    { id: 'parts', label: 'Sprockets, Chains & Pegs' },
    { id: 'safety', label: 'Helmets & Protection' },
  ];

  return (
    <section id="shop-catalog-section" className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      {/* Category Navigation Bar - Exact 4 User-Requested Categories with Dropdowns */}
      <div className="bg-white border border-slate-200 rounded-3xl p-4 sm:p-6 mb-8 shadow-xs">
        <div className="flex flex-col gap-4">
          
          {/* Main Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 border-b border-slate-100 pb-4">
            
            {/* 1. Electric Dirt Bikes ▾ */}
            <div className="relative">
              <button
                id="cat-btn-electric-dirt-bikes"
                onClick={() => {
                  handleSelectMainCategory('electric-dirt-bikes');
                  setOpenDropdown(openDropdown === 'dirt-bikes' ? null : 'dirt-bikes');
                }}
                className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold font-mono tracking-wide flex items-center gap-2 transition-all cursor-pointer ${
                  activeMainCategory === 'electric-dirt-bikes'
                    ? 'bg-slate-950 text-lime-400 shadow-md ring-2 ring-lime-400/30'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-950'
                }`}
              >
                <span>Electric Dirt Bikes</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openDropdown === 'dirt-bikes' ? 'rotate-180 text-lime-400' : 'text-slate-400'
                  }`}
                />
              </button>

              {openDropdown === 'dirt-bikes' && (
                <div
                  id="dropdown-dirt-bikes"
                  className="absolute top-full left-0 mt-2 w-64 bg-white rounded-2xl border border-slate-200 shadow-xl p-2 z-30 animate-in fade-in zoom-in-95 duration-150"
                >
                  {dirtBikeSubcategories.map((sub) => (
                    <button
                      key={sub.id}
                      onClick={() => {
                        setActiveMainCategory('electric-dirt-bikes');
                        setActiveSubCategory(sub.id);
                        setOpenDropdown(null);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold font-mono transition-colors flex items-center justify-between ${
                        activeMainCategory === 'electric-dirt-bikes' && activeSubCategory === sub.id
                          ? 'bg-lime-50 text-lime-800 font-bold'
                          : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
                      }`}
                    >
                      <span>{sub.label}</span>
                      {activeMainCategory === 'electric-dirt-bikes' && activeSubCategory === sub.id && (
                        <Check className="w-3.5 h-3.5 text-lime-600" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 2. Electric Quads ▾ */}
            <div className="relative">
              <button
                id="cat-btn-electric-quads"
                onClick={() => {
                  handleSelectMainCategory('electric-quads');
                  setOpenDropdown(openDropdown === 'quads' ? null : 'quads');
                }}
                className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold font-mono tracking-wide flex items-center gap-2 transition-all cursor-pointer ${
                  activeMainCategory === 'electric-quads'
                    ? 'bg-slate-950 text-lime-400 shadow-md ring-2 ring-lime-400/30'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-950'
                }`}
              >
                <span>Electric Quads</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openDropdown === 'quads' ? 'rotate-180 text-lime-400' : 'text-slate-400'
                  }`}
                />
              </button>

              {openDropdown === 'quads' && (
                <div
                  id="dropdown-quads"
                  className="absolute top-full left-0 mt-2 w-64 bg-white rounded-2xl border border-slate-200 shadow-xl p-2 z-30 animate-in fade-in zoom-in-95 duration-150"
                >
                  {quadSubcategories.map((sub) => (
                    <button
                      key={sub.id}
                      onClick={() => {
                        setActiveMainCategory('electric-quads');
                        setActiveSubCategory(sub.id);
                        setOpenDropdown(null);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold font-mono transition-colors flex items-center justify-between ${
                        activeMainCategory === 'electric-quads' && activeSubCategory === sub.id
                          ? 'bg-lime-50 text-lime-800 font-bold'
                          : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
                      }`}
                    >
                      <span>{sub.label}</span>
                      {activeMainCategory === 'electric-quads' && activeSubCategory === sub.id && (
                        <Check className="w-3.5 h-3.5 text-lime-600" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 3. Brands */}
            <div className="relative">
              <button
                id="cat-btn-brands"
                onClick={() => {
                  handleSelectMainCategory('brands');
                  setOpenDropdown(openDropdown === 'brands' ? null : 'brands');
                }}
                className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold font-mono tracking-wide flex items-center gap-2 transition-all cursor-pointer ${
                  activeMainCategory === 'brands'
                    ? 'bg-slate-950 text-lime-400 shadow-md ring-2 ring-lime-400/30'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-950'
                }`}
              >
                <span>Brands {selectedBrand !== 'all' ? `(${selectedBrand})` : ''}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openDropdown === 'brands' ? 'rotate-180 text-lime-400' : 'text-slate-400'
                  }`}
                />
              </button>

              {openDropdown === 'brands' && (
                <div
                  id="dropdown-brands"
                  className="absolute top-full left-0 mt-2 w-56 max-h-72 overflow-y-auto bg-white rounded-2xl border border-slate-200 shadow-xl p-2 z-30 animate-in fade-in zoom-in-95 duration-150"
                >
                  <button
                    onClick={() => {
                      setActiveMainCategory('brands');
                      setSelectedBrand('all');
                      setOpenDropdown(null);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold font-mono transition-colors flex items-center justify-between ${
                      selectedBrand === 'all'
                        ? 'bg-lime-50 text-lime-800 font-bold'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
                    }`}
                  >
                    <span>All Brands</span>
                    {selectedBrand === 'all' && <Check className="w-3.5 h-3.5 text-lime-600" />}
                  </button>
                  {allBrands.map((brand) => (
                    <button
                      key={brand}
                      onClick={() => {
                        setActiveMainCategory('brands');
                        setSelectedBrand(brand);
                        setOpenDropdown(null);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold font-mono transition-colors flex items-center justify-between ${
                        selectedBrand === brand
                          ? 'bg-lime-50 text-lime-800 font-bold'
                          : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
                      }`}
                    >
                      <span>{brand}</span>
                      {selectedBrand === brand && <Check className="w-3.5 h-3.5 text-lime-600" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 4. Parts & Accessories */}
            <div className="relative">
              <button
                id="cat-btn-parts-accessories"
                onClick={() => {
                  handleSelectMainCategory('parts-accessories');
                  setOpenDropdown(openDropdown === 'accessories' ? null : 'accessories');
                }}
                className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold font-mono tracking-wide flex items-center gap-2 transition-all cursor-pointer ${
                  activeMainCategory === 'parts-accessories'
                    ? 'bg-slate-950 text-lime-400 shadow-md ring-2 ring-lime-400/30'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-950'
                }`}
              >
                <span>Parts & Accessories</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openDropdown === 'accessories' ? 'rotate-180 text-lime-400' : 'text-slate-400'
                  }`}
                />
              </button>

              {openDropdown === 'accessories' && (
                <div
                  id="dropdown-accessories"
                  className="absolute top-full left-0 mt-2 w-64 bg-white rounded-2xl border border-slate-200 shadow-xl p-2 z-30 animate-in fade-in zoom-in-95 duration-150"
                >
                  {accessorySubcategories.map((sub) => (
                    <button
                      key={sub.id}
                      onClick={() => {
                        setActiveMainCategory('parts-accessories');
                        setActiveSubCategory(sub.id);
                        setOpenDropdown(null);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold font-mono transition-colors flex items-center justify-between ${
                        activeMainCategory === 'parts-accessories' && activeSubCategory === sub.id
                          ? 'bg-lime-50 text-lime-800 font-bold'
                          : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
                      }`}
                    >
                      <span>{sub.label}</span>
                      {activeMainCategory === 'parts-accessories' && activeSubCategory === sub.id && (
                        <Check className="w-3.5 h-3.5 text-lime-600" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* View All */}
            <button
              id="cat-btn-all"
              onClick={() => {
                setActiveMainCategory('all');
                setActiveSubCategory('all');
                setSelectedBrand('all');
                setOpenDropdown(null);
              }}
              className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold font-mono tracking-wide transition-all cursor-pointer ${
                activeMainCategory === 'all'
                  ? 'bg-slate-950 text-lime-400 shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-950'
              }`}
            >
              All Inventory
            </button>
          </div>

          {/* Subcategory Pills Strip for Active Category */}
          {activeMainCategory === 'electric-dirt-bikes' && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs">
              <span className="text-slate-600 font-mono font-semibold shrink-0">Filter Dirt Bikes:</span>
              {dirtBikeSubcategories.map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => setActiveSubCategory(sub.id)}
                  className={`px-3 py-1.5 rounded-xl font-mono text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                    activeSubCategory === sub.id
                      ? 'bg-lime-100 text-lime-900 font-bold border border-lime-300'
                      : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {sub.label}
                </button>
              ))}
            </div>
          )}

          {activeMainCategory === 'electric-quads' && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs">
              <span className="text-slate-600 font-mono font-semibold shrink-0">Filter Quads:</span>
              {quadSubcategories.map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => setActiveSubCategory(sub.id)}
                  className={`px-3 py-1.5 rounded-xl font-mono text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                    activeSubCategory === sub.id
                      ? 'bg-lime-100 text-lime-900 font-bold border border-lime-300'
                      : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {sub.label}
                </button>
              ))}
            </div>
          )}

          {activeMainCategory === 'parts-accessories' && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs">
              <span className="text-slate-600 font-mono font-semibold shrink-0">Filter Parts:</span>
              {accessorySubcategories.map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => setActiveSubCategory(sub.id)}
                  className={`px-3 py-1.5 rounded-xl font-mono text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                    activeSubCategory === sub.id
                      ? 'bg-lime-100 text-lime-900 font-bold border border-lime-300'
                      : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {sub.label}
                </button>
              ))}
            </div>
          )}

          {activeMainCategory === 'brands' && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs">
              <span className="text-slate-600 font-mono font-semibold shrink-0">Select Brand:</span>
              <button
                onClick={() => setSelectedBrand('all')}
                className={`px-3 py-1.5 rounded-xl font-mono text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                  selectedBrand === 'all'
                    ? 'bg-lime-100 text-lime-900 font-bold border border-lime-300'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                All Brands ({initialBikes.length})
              </button>
              {allBrands.map((brand) => {
                const count = initialBikes.filter((b) => b.brand.toLowerCase() === brand.toLowerCase()).length;
                return (
                  <button
                    key={brand}
                    onClick={() => setSelectedBrand(brand)}
                    className={`px-3 py-1.5 rounded-xl font-mono text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                      selectedBrand === brand
                        ? 'bg-lime-100 text-lime-900 font-bold border border-lime-300'
                        : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
                    }`}
                  >
                    {brand} ({count})
                  </button>
                );
              })}
            </div>
          )}

          {/* Search, Brand Filter & Sorting Controls */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center pt-2">
            
            {/* Search input */}
            <div className="md:col-span-6 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search models, specs, batteries, brands..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-lime-400 focus:bg-white transition-all shadow-2xs font-mono"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-700 font-bold cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Brand Filter */}
            <div className="md:col-span-3">
              <select
                aria-label="Filter by Brand"
                value={selectedBrand}
                onChange={(e) => {
                  setSelectedBrand(e.target.value);
                  if (e.target.value !== 'all' && activeMainCategory !== 'brands') {
                    setActiveMainCategory('brands');
                  }
                }}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-xs font-mono font-semibold focus:outline-none focus:ring-2 focus:ring-lime-400"
              >
                <option value="all">All Brands ({allBrands.length})</option>
                {allBrands.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Filter */}
            <div className="md:col-span-3">
              <select
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-xs font-mono font-semibold focus:outline-none focus:ring-2 focus:ring-lime-400"
              >
                <option value="featured">Featured / Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Catalog Results Header Count */}
      <div className="flex items-center justify-between mb-6 px-1">
        <div className="flex items-center gap-2">
          <span className="text-sm font-mono font-bold text-slate-900">
            {activeMainCategory === 'parts-accessories'
              ? `Showing ${filteredAccessories.length} Accessories`
              : `Showing ${filteredBikes.length} Products`}
          </span>
          {(activeSubCategory !== 'all' || selectedBrand !== 'all' || searchQuery) && (
            <span className="text-xs text-lime-700 bg-lime-100 px-2 py-0.5 rounded-md font-mono font-semibold">
              Filtered
            </span>
          )}
        </div>

        <div className="hidden sm:flex items-center gap-4 text-xs text-slate-500 font-mono">
          <span className="flex items-center gap-1">
            <Truck className="w-3.5 h-3.5 text-slate-400" /> Free UK/US Delivery
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-lime-600" /> Warranty Included
          </span>
        </div>
      </div>

      {/* Product Grid: Dirt Bikes & Quads */}
      {activeMainCategory !== 'parts-accessories' && (
        <>
          {filteredBikes.length === 0 ? (
            <div className="text-center py-16 bg-slate-50 rounded-3xl border border-slate-200 p-8">
              <Bike className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-slate-900 font-mono">No matching models found</h3>
              <p className="text-sm text-slate-500 max-w-md mx-auto mt-1 mb-6">
                Try loosening your search term or select another category above.
              </p>
              <button
                onClick={() => {
                  setActiveMainCategory('electric-dirt-bikes');
                  setActiveSubCategory('all');
                  setSelectedBrand('all');
                  setSearchQuery('');
                }}
                className="px-4 py-2 bg-slate-950 text-white rounded-xl text-xs font-mono font-bold hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredBikes.map((bike) => (
                <div
                  key={bike.id}
                  id={`product-card-${bike.id}`}
                  className="bg-white rounded-3xl border border-slate-200 hover:border-slate-300 overflow-hidden shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col group justify-between"
                >
                  <div>
                    {/* Main Product Image */}
                    <div className="relative h-60 w-full bg-slate-100/90 flex items-center justify-center p-4 overflow-hidden border-b border-slate-100">
                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1 pointer-events-none">
                        {bike.badge && (
                          <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold font-mono tracking-wider uppercase bg-slate-950 text-lime-400 shadow-xs">
                            {bike.badge}
                          </span>
                        )}
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold font-mono bg-white/90 text-slate-900 border border-slate-200/80 shadow-2xs">
                          {bike.categoryLabel}
                        </span>
                      </div>

                      {/* Quick View Button */}
                      <button
                        id={`quickview-btn-${bike.id}`}
                        onClick={() => setQuickViewBike(bike)}
                        className="absolute top-3 right-3 z-10 p-2 rounded-xl bg-white/90 hover:bg-white text-slate-700 hover:text-slate-950 shadow-md transition-all active:scale-95 cursor-pointer opacity-90 group-hover:opacity-100"
                        title="Quick View Specs"
                        aria-label={`Quick View ${bike.name}`}
                      >
                        <Eye className="w-4 h-4" />
                      </button>

                      {/* Product Image */}
                      <Link href={`/product/${bike.id}`} className="w-full h-full relative block">
                        <Image
                          src={bike.image}
                          alt={`${bike.brand} ${bike.name}`}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                          referrerPolicy="no-referrer"
                        />
                      </Link>
                    </div>

                    {/* Content Details */}
                    <div className="p-5">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-xs font-mono font-bold text-lime-700 tracking-wide uppercase">
                          {bike.brand}
                        </span>
                        <div className="flex items-center gap-1 text-amber-500 text-xs font-mono font-semibold">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span>{bike.rating}</span>
                          <span className="text-slate-400 text-[10px]">({bike.reviewCount})</span>
                        </div>
                      </div>

                      <Link href={`/product/${bike.id}`} className="block group-hover:text-lime-600 transition-colors">
                        <h3 className="font-bold text-base text-slate-950 line-clamp-1">
                          {bike.name}
                        </h3>
                      </Link>

                      <p className="text-slate-600 text-xs line-clamp-2 mt-1.5 leading-relaxed min-h-8">
                        {bike.tagline || bike.description}
                      </p>

                      {/* Key Specs Row */}
                      <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-slate-100 text-[11px] font-mono">
                        <div className="bg-slate-50 rounded-lg p-1.5 flex items-center gap-1.5 border border-slate-100">
                          <Gauge className="w-3.5 h-3.5 text-lime-600 shrink-0" />
                          <span className="truncate text-slate-700 font-bold">{bike.topSpeed}</span>
                        </div>
                        <div className="bg-slate-50 rounded-lg p-1.5 flex items-center gap-1.5 border border-slate-100">
                          <BatteryCharging className="w-3.5 h-3.5 text-cyan-600 shrink-0" />
                          <span className="truncate text-slate-700 font-bold">{bike.range}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Price & Action Row */}
                  <div className="px-5 pb-5 pt-1">
                    <div className="flex items-baseline justify-between mb-3">
                      <div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-xl font-black text-slate-950 font-mono">
                            £{bike.price.toLocaleString()}
                          </span>
                          {bike.originalPrice && (
                            <span className="text-xs text-slate-400 line-through font-mono">
                              £{bike.originalPrice.toLocaleString()}
                            </span>
                          )}
                        </div>
                        {bike.finance && (
                          <span className="text-[10px] text-slate-600 font-mono block">
                            Finance from <strong className="text-slate-700">{bike.finance}</strong>
                          </span>
                        )}
                      </div>

                      <span className="text-[10px] text-emerald-600 font-mono font-bold flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> In Stock
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => {
                          addBikeToCart(bike);
                          setIsCartOpen(true);
                          showToast('Added to Cart', `${bike.name} added to your basket.`, 'success');
                        }}
                        className="w-full py-2.5 px-3 rounded-xl bg-slate-950 hover:bg-slate-900 text-lime-400 text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-xs active:scale-98"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </button>

                      <Link
                        href={`/product/${bike.id}`}
                        className="w-full py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-mono font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer text-center"
                      >
                        <span>Details</span>
                        <ChevronRight className="w-3 h-3 text-slate-400" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* Parts & Accessories Grid */}
      {activeMainCategory === 'parts-accessories' && (
        <>
          {filteredAccessories.length === 0 ? (
            <div className="text-center py-16 bg-slate-50 rounded-3xl border border-slate-200 p-8">
              <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-slate-900 font-mono">No matching parts found</h3>
              <button
                onClick={() => {
                  setActiveSubCategory('all');
                  setSearchQuery('');
                }}
                className="mt-4 px-4 py-2 bg-slate-950 text-white rounded-xl text-xs font-mono font-bold cursor-pointer"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredAccessories.map((acc) => (
                <div
                  key={acc.id}
                  id={`accessory-card-${acc.id}`}
                  className="bg-white rounded-3xl border border-slate-200 hover:border-slate-300 overflow-hidden shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Accessory Image */}
                    <div className="relative h-52 w-full bg-slate-100 flex items-center justify-center p-4 overflow-hidden border-b border-slate-100">
                      <Image
                        src={acc.image}
                        alt={acc.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-contain p-3"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute top-3 left-3 px-2 py-0.5 rounded-md text-[10px] font-bold font-mono bg-white/90 text-slate-800 border border-slate-200">
                        {acc.category.toUpperCase()}
                      </span>
                    </div>

                    {/* Details */}
                    <div className="p-5">
                      <h3 className="font-bold text-sm text-slate-950 line-clamp-2 leading-snug">
                        {acc.name}
                      </h3>
                      <p className="text-slate-600 text-xs line-clamp-2 mt-2 leading-relaxed">
                        {acc.description}
                      </p>
                      <div className="mt-3 bg-slate-50 rounded-lg p-2 border border-slate-100 text-[11px] font-mono text-slate-600 truncate">
                        <strong>Fit:</strong> {acc.compatible}
                      </div>
                    </div>
                  </div>

                  {/* Price & Add to cart */}
                  <div className="p-5 pt-0">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xl font-black text-slate-950 font-mono">
                        £{acc.price.toLocaleString()}
                      </span>
                      <span className="text-[10px] text-emerald-600 font-mono font-bold">
                        In Stock UK
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        addAccessoryToCart(acc);
                        setIsCartOpen(true);
                        showToast('Added to Cart', `${acc.name} added to your crate.`, 'success');
                      }}
                      className="w-full py-2.5 rounded-xl bg-slate-950 hover:bg-slate-900 text-lime-400 text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-xs active:scale-98"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add to Basket</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
