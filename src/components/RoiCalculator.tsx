import React, { useState } from 'react';
import {
  Calculator,
  Sliders,
  RotateCcw,
  Copy,
  Check,
  TrendingUp,
  AlertTriangle,
  Info,
} from 'lucide-react';

export const RoiCalculator: React.FC = () => {
  // State variables matching the HTML logic
  const [visitors, setVisitors] = useState<number>(140);
  const [orderValue, setOrderValue] = useState<number>(40);
  const [uplift, setUplift] = useState<number>(1.0);
  const [copied, setCopied] = useState<boolean>(false);

  // Formatter for EUR
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('nl-NL', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(val);
  };

  // Calculations
  const monthlyOrders = visitors * (uplift / 100);
  const yearlyOrders = 12 * monthlyOrders;
  const monthlyRevenue = monthlyOrders * orderValue;
  const yearlyRevenue = 12 * monthlyRevenue;

  // Handlers
  const handleVisitorsChange = (val: number) => {
    const clamped = Math.min(1000, Math.max(10, isNaN(val) ? 10 : val));
    setVisitors(clamped);
  };

  const handleOrderValueChange = (val: number) => {
    const clamped = Math.min(1000, Math.max(5, isNaN(val) ? 5 : val));
    setOrderValue(clamped);
  };

  const resetDefaults = () => {
    setVisitors(140);
    setOrderValue(40);
    setUplift(1.0);
  };

  const copySummary = () => {
    const summaryText = `--- AI Conversie Rekenvoorbeeld ---
- Bezoekers die lead volledig volgden: ${visitors}
- Orderwaarde per uur: € ${orderValue}
- Verwachte AI Uplift: +${uplift.toFixed(1)}%
- Extra Geschatte Omzet per Maand: ${formatCurrency(monthlyRevenue)}
- Extra Geschatte Omzet per Jaar: ${formatCurrency(yearlyRevenue)}`;

    navigator.clipboard.writeText(summaryText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    });
  };

  return (
    <section id="roi-calculator" className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="space-y-8">
        {/* Header Banner */}
        <div className="text-center space-y-3 bg-white p-6 sm:p-10 rounded-3xl shadow-sm border border-slate-200/80 relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-44 h-44 bg-blue-100 rounded-full blur-2xl pointer-events-none opacity-60" />
          <div className="absolute -bottom-12 -left-12 w-44 h-44 bg-indigo-100 rounded-full blur-2xl pointer-events-none opacity-60" />

          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200/70 tracking-wide uppercase">
            <Calculator className="w-4 h-4 text-blue-600" />
            <span>Interactieve Conversie Calculator</span>
          </span>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight max-w-3xl mx-auto leading-tight">
            Rekenvoorbeeld: Hoeveel extra opbrengst haal jij uit bezoekers die de lead volledig gevolgd hebben?
          </h2>

          <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto font-normal">
            Schuif of typ het aantal bezoekers (10 tot 1.000) en je orderwaarde per uur in en zie direct het resultaat.
          </p>
        </div>

        {/* 2-Column Calculator Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Input parameters */}
          <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-slate-200 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              {/* Box Top */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Sliders className="w-5 h-5 text-blue-600" />
                  <span>Invoer Parameters</span>
                </h3>
                <button
                  type="button"
                  onClick={resetDefaults}
                  className="text-xs text-slate-500 hover:text-blue-600 font-medium transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Herstel standaard (140, 1%, €40)</span>
                </button>
              </div>

              {/* Slider 1: Visitors */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label htmlFor="visitorsInput" className="text-sm font-bold text-slate-900 block">
                    Bezoekers die lead volledig volgden
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      id="visitorsInput"
                      min="10"
                      max="1000"
                      step="10"
                      value={visitors}
                      onChange={(e) => handleVisitorsChange(parseInt(e.target.value, 10))}
                      className="w-32 px-3 py-2 text-right font-black text-slate-900 bg-white border-2 border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg transition-all"
                    />
                  </div>
                </div>
                <input
                  type="range"
                  min="10"
                  max="1000"
                  step="10"
                  value={visitors}
                  onChange={(e) => handleVisitorsChange(parseInt(e.target.value, 10))}
                  className="calc-range w-full"
                />
                <div className="flex justify-between text-xs text-slate-400 font-medium">
                  <span>10</span>
                  <span>500</span>
                  <span>1.000 max</span>
                </div>
              </div>

              {/* Slider 2: Order Value */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label htmlFor="orderValueInput" className="text-sm font-bold text-slate-900 block">
                    Orderwaarde per uur (€)
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500 font-bold">
                      €
                    </span>
                    <input
                      type="number"
                      id="orderValueInput"
                      min="5"
                      max="1000"
                      step="5"
                      value={orderValue}
                      onChange={(e) => handleOrderValueChange(parseFloat(e.target.value))}
                      className="w-32 pl-8 pr-3 py-2 text-right font-black text-slate-900 bg-white border-2 border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg transition-all"
                    />
                  </div>
                </div>
                <input
                  type="range"
                  min="5"
                  max="500"
                  step="5"
                  value={Math.min(500, orderValue)}
                  onChange={(e) => handleOrderValueChange(parseFloat(e.target.value))}
                  className="calc-range w-full"
                />
                <div className="flex justify-between text-xs text-slate-400 font-medium">
                  <span>€ 5</span>
                  <span>€ 250</span>
                  <span>€ 500+</span>
                </div>
              </div>

              {/* Uplift Selection */}
              <div className="space-y-3 pt-4 border-t border-slate-100">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-bold text-slate-900">
                    Verwachte AI Conversiestijging
                  </label>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    +{uplift.toFixed(1)}% conversie
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[1.0, 2.0, 3.0, 4.0].map((val) => {
                    const isActive = uplift === val;
                    return (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setUplift(val)}
                        className={`py-2 px-1 text-center rounded-xl border font-bold text-xs transition-all cursor-pointer ${
                          isActive
                            ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                            : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {val}%
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Live Result Display */}
          <div className="lg:col-span-6 bg-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col justify-between border border-slate-800 relative overflow-hidden">
            <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-blue-600/25 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -left-16 -top-16 w-64 h-64 bg-emerald-600/15 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 space-y-6">
              {/* Header */}
              <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                <div>
                  <span className="text-xs font-bold text-blue-400 tracking-wider uppercase">
                    Live Rekenresultaat
                  </span>
                  <h3 className="text-xl font-extrabold text-white">
                    Geschatte Extra Omzet
                  </h3>
                </div>
                <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full text-xs font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Direct Rendement
                </span>
              </div>

              {/* Monthly Result Card */}
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/15 hover:border-blue-400/50 transition-all group">
                <div className="flex justify-between items-center mb-1">
                  <p className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Extra Omzet Per Maand
                  </p>
                  <TrendingUp className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform" />
                </div>
                <div className="text-3xl sm:text-5xl font-black text-emerald-400 tracking-tight my-2">
                  {formatCurrency(monthlyRevenue)}
                </div>
                <div className="flex justify-between items-center text-xs text-slate-300 pt-2 border-t border-white/10">
                  <span>Extra bestellingen / maand:</span>
                  <strong className="text-white text-sm">
                    {monthlyOrders.toFixed(1).replace('.', ',')} verkopen
                  </strong>
                </div>
              </div>

              {/* Yearly Result Card */}
              <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 hover:border-blue-400/30 transition-all">
                <p className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                  Extra Omzet Per Jaar
                </p>
                <div className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight my-2">
                  {formatCurrency(yearlyRevenue)}
                </div>
                <div className="flex justify-between items-center text-xs text-slate-400 pt-2 border-t border-white/10">
                  <span>Totale jaarlijkse meerwaarde:</span>
                  <strong className="text-slate-200">
                    {Math.round(yearlyOrders)} verkopen / jaar
                  </strong>
                </div>
              </div>
            </div>

            {/* Bottom Copy Button */}
            <div className="relative z-10 mt-8 pt-6 border-t border-slate-800 space-y-4">
              <button
                type="button"
                onClick={copySummary}
                className="w-full py-3.5 px-4 rounded-xl font-bold text-xs text-slate-900 bg-gradient-to-r from-emerald-400 to-teal-300 hover:from-emerald-300 hover:to-teal-200 transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-slate-900" />
                    <span>Gekopieerd naar klembord!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-slate-900" />
                    <span>Kopieer Rekenresultaat Samenvatting</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-3xl shadow-sm text-amber-950 space-y-2">
          <div className="flex items-center gap-2 font-bold text-amber-900 text-base">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
            <span>Belangrijke Disclaimer &amp; Voorwaarden</span>
          </div>
          <p className="text-xs text-amber-900/90 leading-relaxed">
            <strong>Let op:</strong> Dit betreft een indicatief rekenvoorbeeld ter illustratie van de potentie van prijsduidelijke AI-conversie-optimalisatie. De getoonde bedragen en conversiestijgingen zijn een schatting en <strong>worden expliciet niet gegarandeerd</strong>.
          </p>
        </div>
      </div>
    </section>
  );
};
