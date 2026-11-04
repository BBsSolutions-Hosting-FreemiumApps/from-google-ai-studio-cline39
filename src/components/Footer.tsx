import React from 'react';
import { Zap, Mail, ShieldCheck, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-14 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-10 border-b border-slate-800">
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
            <span className="w-9 h-9 rounded-xl bg-indigo-600 text-white font-bold flex items-center justify-center shadow-md shadow-indigo-600/30">
              <Zap className="w-5 h-5 fill-current text-white" />
            </span>
            <div>
              <span className="font-black text-xl tracking-tight text-white">
                AI Lead<span className="text-indigo-400">Engine</span>
              </span>
              <p className="text-xs text-slate-400 mt-0.5">
                Verander je bestaande website in een automatische offertemachine.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-slate-300">
            <a href="#live-demo" className="hover:text-white transition">Live Demo</a>
            <a href="#alle-functies" className="hover:text-white transition">Alle 8 Functies</a>
            <a href="#roi-calculator" className="hover:text-white transition">ROI Calculator</a>
            <a href="#pakketten" className="hover:text-white transition">Pakketten</a>
            <a href="#faq" className="hover:text-white transition">FAQ</a>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-300 bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-700">
            <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
            <a href="mailto:benjamin@myfreemium.app" className="hover:text-white transition">
              benjamin@myfreemium.app
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>AVG & GDPR Compliant • SSL Encrypted • Gehost in de EU</span>
          </div>

          <p className="text-center sm:text-right">
            &copy; {new Date().getFullYear()} AI Lead Engine. Alle rechten voorbehouden.
          </p>
        </div>
      </div>
    </footer>
  );
};
