import React from 'react';
import { Check, CheckCircle2, PhoneCall, Sparkles, ArrowRight } from 'lucide-react';

interface PricingSectionProps {
  onSelectPackage: (packageName: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPackage }) => {
  return (
    <section id="pakketten" className="py-20 max-w-6xl mx-auto px-4 sm:px-6">
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1 rounded-full border border-indigo-200">
          Transparante Tarieven
        </span>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
          Kies jouw AI Lead Engine Pakket
        </h2>
        <p className="text-slate-600 mt-3 text-base sm:text-lg">
          Volledig voor je ingericht, getraind op jouw prijzen en binnen 48 uur live op je bestaande website.
        </p>
      </div>

      {/* Package Cards */}
      <div className="grid md:grid-cols-2 gap-8 items-stretch max-w-4xl mx-auto">
        {/* Pro & Performance (Featured) */}
        <div className="bg-slate-900 text-white rounded-3xl border-2 border-indigo-500 p-8 sm:p-9 flex flex-col justify-between shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

          {/* Badge */}
          <div className="absolute -top-3.5 right-6 bg-emerald-500 text-slate-950 text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider shadow-md">
            Meest Gekozen
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">
              Compleet Pakket
            </span>
            <h3 className="text-2xl font-bold mt-1 text-white">
              Pro & Performance
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed">
              Haalt afgehaakte bezoekers terug, blokkeert nep-leads en analyseert klantfoto&apos;s.
            </p>

            <div className="my-7 pb-6 border-b border-slate-800">
              <span className="text-4xl sm:text-5xl font-black text-white">€ 50</span>
              <span className="text-sm text-slate-400 ml-2 font-medium">/ maand (excl. btw)</span>
              <div className="text-xs text-emerald-400 font-semibold mt-2 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Geen installatiekosten • Maandelijks opzegbaar</span>
              </div>
            </div>

            <ul className="space-y-3.5 text-sm text-slate-200">
              <li className="flex items-start gap-2.5">
                <Check className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>3-Stappen Prijs- & Adviescalculator</strong></span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Lead-Recovery:</strong> mailt afhakers automatisch</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>OTP-Verificatie:</strong> 100% echte leads via code</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Onbeperkte Foto-Uploads</strong> + AI Voor-Schouw</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>2-Weg Sync & AVG</strong> auto-cleaner</span>
              </li>
            </ul>
          </div>

          <button
            type="button"
            onClick={() => onSelectPackage('Pro & Performance (€50/mnd)')}
            className="mt-8 w-full py-4 text-center rounded-2xl bg-emerald-500 hover:bg-emerald-400 active:scale-[0.99] text-slate-950 font-black transition-all shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 text-base cursor-pointer"
          >
            <span>Kies Pro & Performance</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Agency & Maatwerk */}
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-9 flex flex-col justify-between shadow-sm hover:border-slate-300 transition-all">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Meerdere Sites / Bureaus
            </span>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">
              Agency & Maatwerk
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">
              Voor bureaus, meervoudige websites of specifieke maatwerkwensen.
            </p>

            <div className="my-7 pb-6 border-b border-slate-100">
              <span className="text-3xl sm:text-4xl font-extrabold text-slate-900">€ 150</span>
              <span className="text-xs text-slate-500 ml-2">/ 4 websites</span>
              <span className="block text-xs text-indigo-600 font-bold mt-2">
                Maatwerk en single-domain v.a. € 75
              </span>
            </div>

            <ul className="space-y-3.5 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                <span><strong>Volledig White-Label</strong> (eigen logo & huisstijl)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                <span>Directe koppeling met eigen CRM / ERP (API / Webhooks)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                <span>Geschikt voor 4 websites tegelijk</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-indigo-600 text-lg leading-none shrink-0 mt-0.5">💬</span>
                <span><strong>Meer websites & aangepaste prijzen bespreekbaar</strong></span>
              </li>
            </ul>
          </div>

          <button
            type="button"
            onClick={() => onSelectPackage('Agency & Maatwerk (€150/mnd)')}
            className="mt-8 w-full py-4 text-center rounded-2xl border-2 border-slate-800 text-slate-800 font-bold hover:bg-slate-50 active:scale-[0.99] transition flex items-center justify-center gap-2 cursor-pointer text-base"
          >
            <span>Vraag Agency Aan</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Telefoon Bot Add-on */}
      <div className="mt-8 bg-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6 max-w-4xl mx-auto relative overflow-hidden">
        <div className="absolute right-0 top-0 w-40 h-40 bg-indigo-600/10 rounded-full blur-2xl pointer-events-none" />

        <div className="space-y-2 text-center md:text-left relative z-10">
          <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-xs font-bold border border-indigo-500/30">
            Nieuwe Optie
          </span>
          <h3 className="text-xl sm:text-2xl font-bold flex items-center justify-center md:justify-start gap-2">
            <PhoneCall className="w-5 h-5 text-emerald-400" />
            <span>Automatische Telefoonbeantwoording (Telefoon Bot)</span>
          </h3>
          <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
            Laat binnenkomende telefoontjes direct en slim beantwoorden door een AI-telefoonbot die direct afspraken inplant of vragen afhandelt, zelfs buiten kantooruren.
          </p>
        </div>

        <div className="text-center shrink-0 relative z-10 w-full md:w-auto">
          <span className="block text-xs text-slate-400">Vanaf</span>
          <span className="text-3xl font-extrabold text-emerald-400">€ 125</span>
          <span className="text-xs text-slate-400 ml-1">/ maand</span>
          <button
            type="button"
            onClick={() => onSelectPackage('Telefoon Bot Add-on (€125/mnd)')}
            className="mt-3 block w-full md:w-auto px-6 py-3 bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white font-bold rounded-xl text-sm transition shadow-lg cursor-pointer"
          >
            Meer Info & Demo →
          </button>
        </div>
      </div>
    </section>
  );
};
