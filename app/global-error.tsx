'use client';

import React from 'react';
import Link from 'next/link';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#090d16] text-slate-100 flex items-center justify-center p-4 font-sans">
        <div className="max-w-md w-full text-center bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
          <div className="w-16 h-16 rounded-2xl bg-amber-400/10 text-amber-400 flex items-center justify-center mx-auto mb-6">
            <AlertTriangle className="w-8 h-8" />
          </div>
          <span className="text-xs font-mono text-amber-400 tracking-widest uppercase font-bold">System Recovery</span>
          <h1 className="text-2xl font-black text-white mt-2 font-mono tracking-tight">
            APPLICATION ERROR
          </h1>
          <p className="text-sm text-slate-400 mt-3 leading-relaxed">
            An unrecoverable system exception was caught. Click below to reload the application.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => reset()}
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold text-xs uppercase tracking-wider font-mono transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              Reload App
            </button>
            <Link
              href="/"
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase tracking-wider font-mono transition-all flex items-center justify-center gap-2"
            >
              Go to Home
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
