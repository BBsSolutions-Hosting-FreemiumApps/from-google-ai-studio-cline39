import React, { useState } from 'react';
import { Zap, Menu, X, ArrowRight } from 'lucide-react';

interface HeaderProps {
  onOpenOrderModal: (packageTitle?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenOrderModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80 transition-all">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <span className="w-8 h-8 rounded-lg bg-indigo-600 text-white font-bold flex items-center justify-center shadow-md shadow-indigo-600/25 group-hover:scale-105 transition-transform">
            <Zap className="w-4 h-4 fill-current text-white" />
          </span>
          <span className="font-extrabold text-lg tracking-tight text-slate-900">
            AI Lead<span className="text-indigo-600">Engine</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
          <a
            href="#live-demo"
            className="hover:text-indigo-600 transition font-medium"
          >
            Probeer Demo
          </a>
          <a
            href="#alle-functies"
            className="hover:text-indigo-600 transition"
          >
            Alle 8 Functies
          </a>
          <a
            href="#roi-calculator"
            className="hover:text-indigo-600 transition font-bold text-indigo-600 flex items-center gap-1.5"
          >
            <span>Bereken je Winst</span>
            <span className="text-[10px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200">
              Live
            </span>
          </a>
          <a
            href="#pakketten"
            className="hover:text-indigo-600 transition"
          >
            Pakketten
          </a>
          <a
            href="#faq"
            className="hover:text-indigo-600 transition"
          >
            FAQ
          </a>
        </nav>

        {/* Right CTA */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={() => onOpenOrderModal('Pro & Performance')}
            className="bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition shadow-sm flex items-center gap-1.5 group cursor-pointer"
          >
            <span>Binnen 48u Live</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition"
            aria-label="Toggle navigatie"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 animate-fadeIn">
          <a
            href="#live-demo"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-medium text-slate-700 hover:text-indigo-600"
          >
            Probeer Demo
          </a>
          <a
            href="#alle-functies"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-medium text-slate-700 hover:text-indigo-600"
          >
            Alle 8 Functies
          </a>
          <a
            href="#roi-calculator"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-bold text-indigo-600"
          >
            Bereken je Winst (Calculator)
          </a>
          <a
            href="#pakketten"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-medium text-slate-700 hover:text-indigo-600"
          >
            Pakketten & Prijzen
          </a>
          <a
            href="#faq"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-medium text-slate-700 hover:text-indigo-600"
          >
            Veelgestelde Vragen
          </a>
          <div className="pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenOrderModal('Pro & Performance');
              }}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-xl shadow-md text-center flex items-center justify-center gap-2"
            >
              <span>Binnen 48u Live →</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
