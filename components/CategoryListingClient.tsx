'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BikeProduct } from '@/lib/bikes-data';
import { useCart } from '@/lib/cart-context';
import { Star, Eye, ShoppingBag, ChevronRight, Gauge, Activity } from 'lucide-react';

interface Props {
  bikes: BikeProduct[];
  categoryLabel: string;
}

export function CategoryListingClient({ bikes, categoryLabel }: Props) {
  const { addBikeToCart, setQuickViewBike, setIsCartOpen } = useCart();

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {bikes.map((bike) => {
          const discountPercent =
            bike.originalPrice && bike.originalPrice > bike.price
              ? Math.round(((bike.originalPrice - bike.price) / bike.originalPrice) * 100)
              : null;

          return (
            <article
              key={bike.id}
              className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden flex flex-col hover:shadow-xl hover:border-slate-300 transition-all duration-200"
            >
              {/* Image & Badges */}
              <div className="relative aspect-4/3 bg-slate-100 overflow-hidden">
                <Link href={`/product/${bike.id}`} className="block w-full h-full">
                  <Image
                    src={bike.image}
                    alt={`${bike.brand} ${bike.name} - Electric Dirt Bike`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                </Link>

                {/* Top Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
                  {bike.badge && (
                    <span className="px-2.5 py-1 rounded-md bg-slate-950/90 backdrop-blur-xs text-lime-400 text-[10px] font-mono font-bold uppercase tracking-wider border border-lime-400/30">
                      {bike.badge}
                    </span>
                  )}
                  {discountPercent && (
                    <span className="px-2 py-0.5 rounded-md bg-red-600 text-white text-[10px] font-mono font-bold">
                      SAVE {discountPercent}%
                    </span>
                  )}
                </div>

                {/* Quick Action Overlay */}
                <div className="absolute top-3 right-3 flex flex-col gap-1.5 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => setQuickViewBike(bike)}
                    aria-label={`Quick view ${bike.name}`}
                    className="p-2 rounded-xl bg-white/95 text-slate-800 hover:text-slate-950 hover:bg-white shadow-md transition-all active:scale-95 cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                    <span className="font-mono font-bold uppercase tracking-wider text-slate-600">
                      {bike.brand}
                    </span>
                    <div className="flex items-center gap-1 text-amber-500 font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{bike.rating}</span>
                      <span className="text-slate-400 font-normal">({bike.reviewCount})</span>
                    </div>
                  </div>

                  <h2 className="text-base font-black text-slate-950 leading-snug group-hover:text-lime-600 transition-colors">
                    <Link href={`/product/${bike.id}`} className="hover:underline">
                      {bike.name}
                    </Link>
                  </h2>

                  <div className="grid grid-cols-3 gap-1.5 my-3 py-2 px-2.5 bg-slate-50 rounded-xl border border-slate-100 text-[11px] font-mono text-slate-600 text-center">
                    <div>
                      <span className="block text-[9px] text-slate-400 uppercase">Top Speed</span>
                      <span className="font-bold text-slate-900">{bike.topSpeed}</span>
                    </div>
                    <div className="border-x border-slate-200/80">
                      <span className="block text-[9px] text-slate-400 uppercase">Range</span>
                      <span className="font-bold text-slate-900">{bike.range}</span>
                    </div>
                    <div>
                      <span className="block text-[9px] text-slate-400 uppercase">Motor</span>
                      <span className="font-bold text-slate-900 truncate block">
                        {bike.motor.split(' ')[0]}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-lg font-black text-slate-950 font-mono">
                        £{bike.price.toLocaleString()}
                      </span>
                      {bike.originalPrice && bike.originalPrice > bike.price && (
                        <span className="text-xs text-slate-400 line-through font-mono">
                          £{bike.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                    {bike.finance && (
                      <span className="text-[10px] text-lime-600 font-mono font-bold block">
                        From {bike.finance}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => {
                        addBikeToCart(bike);
                        setIsCartOpen(true);
                      }}
                      aria-label={`Add ${bike.name} to Cart`}
                      className="p-2 rounded-xl bg-lime-400 hover:bg-lime-300 text-slate-950 transition-all active:scale-95 cursor-pointer shadow-xs"
                    >
                      <ShoppingBag className="w-4 h-4" />
                    </button>
                    <Link
                      href={`/product/${bike.id}`}
                      className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-mono font-bold transition-all flex items-center gap-1"
                    >
                      <span>View</span>
                      <ChevronRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
