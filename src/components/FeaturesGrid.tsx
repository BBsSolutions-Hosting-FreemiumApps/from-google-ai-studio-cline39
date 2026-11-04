import React, { useState } from 'react';
import {
  FileCheck2,
  Undo2,
  TrendingUp,
  ShieldCheck,
  Camera,
  BarChart3,
  RefreshCw,
  History,
  X,
  CheckCircle,
} from 'lucide-react';

interface FeatureItem {
  number: number;
  title: string;
  subtitle: string;
  description: string;
  detail: string;
  benefit: string;
  icon: React.ReactNode;
}

const FEATURES: FeatureItem[] = [
  {
    number: 1,
    title: 'AI Prijs- & Adviesrapport',
    subtitle: 'Direct in de mailbox',
    description: 'Berekent live een prijsrange en mailt binnen 60 seconden een deskundig rapport.',
    detail: 'Klanten haken af wanneer ze geen idee hebben van de kosten. Door direct een betrouwbare prijsrange te geven én een merkneutraal adviesrapport in hun mailbox te schieten, vang je leads af vóórdat ze naar concurrenten gaan.',
    benefit: 'Tot 3x hogere offerte-openratio',
    icon: <FileCheck2 className="w-5 h-5 text-indigo-600" />,
  },
  {
    number: 2,
    title: 'Lead-Herstel (Afhakers)',
    subtitle: 'Partial Submissions',
    description: 'Slaat elk veld op en stuurt twijfelaars automatisch een hervat-mail.',
    detail: 'Zodra een bezoeker zijn e-mail invult maar het formulier niet afrondt, registreert het systeem de ingevoerde parameters. Na 15 minuten ontvangt de lead een vriendelijke herinnering om zijn berekening te voltooien.',
    benefit: 'Herstelt tot 24% van de verloren leads',
    icon: <Undo2 className="w-5 h-5 text-indigo-600" />,
  },
  {
    number: 3,
    title: 'Afhaak-Inzichten',
    subtitle: 'Drop-off Insights',
    description: 'Zie exact bij welke vraag bezoekers afhaken om je conversie te optimaliseren.',
    detail: 'Inzichtelijke funnel-statistieken laten zien bij welke stap (wensen, foto-upload, of telefoonnummer) bezoekers haperen. Zo weet je precies waar optimalisatie nodig is.',
    benefit: 'Inzicht in frictiepunten binnen je funnel',
    icon: <TrendingUp className="w-5 h-5 text-indigo-600" />,
  },
  {
    number: 4,
    title: 'E-mail & SMS Code Check',
    subtitle: '100% Geverifieerde Leads',
    description: 'Bezoekers bevestigen hun aanvraag met een 4-cijferige code (OTP).',
    detail: 'Geen fake nummers zoals 06-12345678 of valse e-mailadressen meer. Alleen bezoekers die daadwerkelijk hun code bevestigen komen door, wat je salesteam tientallen uren nabellen scheelt.',
    benefit: '0% tijdverlies aan onbereikbare spookleads',
    icon: <ShieldCheck className="w-5 h-5 text-indigo-600" />,
  },
  {
    number: 5,
    title: 'Onbeperkte Foto-Uploads',
    subtitle: 'AI Voor-Schouw',
    description: "Klanten sturen foto's van hun situatie mee die de AI direct voor je analyseert.",
    detail: 'Klanten kunnen op mobiel direct foto’s uploaden van meterkast, buitengevel of dak. De ingebouwde AI herkent technische knelpunten nog vóór de installateur de bus instapt.',
    benefit: 'Bespaart fysieke schouwen op locatie',
    icon: <Camera className="w-5 h-5 text-indigo-600" />,
  },
  {
    number: 6,
    title: 'Meta Pixel & GA4 Tracking',
    subtitle: 'Ad-Tracking & Waarde (€)',
    description: "Stuurt zowel stappen als de berekende offertewaarde in euro's door naar advertenties.",
    detail: 'Optimaliseer Google Ads en Meta Ads niet alleen op "aantal leads", maar op daadwerkelijk gecalculeerde orderwaarde in euro’s. Zo target het advertentie-algoritme automatisch de meest winstgevende klanten.',
    benefit: 'Lagere CPA & hogere orderwaarden in ads',
    icon: <BarChart3 className="w-5 h-5 text-indigo-600" />,
  },
  {
    number: 7,
    title: '2-Weg Database Sync',
    subtitle: 'Pre-fill links & CRM',
    description: 'Haalt live klantdata op uit je CRM zodat bestaande relaties niets opnieuw invullen.',
    detail: 'Stuur bestaande klanten of nieuwsbrieflezers een unieke pre-fill link waarin hun adres en bekende gegevens al ingevuld staan. Ze hoeven enkel hun nieuwe wens aan te klikken.',
    benefit: 'Snelle upsell en cross-sell bij bestaande database',
    icon: <RefreshCw className="w-5 h-5 text-indigo-600" />,
  },
  {
    number: 8,
    title: 'Auto-AVG & 90d Historie',
    subtitle: 'Privacy & Versiebeheer',
    description: 'Anonimiseert oude persoonsgegevens automatisch en bewaart 90 dagen prijshistorie.',
    detail: 'Volledig in lijn met de AVG/GDPR richtlijnen. Offertes en logs worden 90 dagen bewaard voor audits en prijswijzigingen, waarna onnodige persoonsgegevens netjes worden opgeschoond.',
    benefit: 'Zorgeloos voldoen aan alle Europese privacywetten',
    icon: <History className="w-5 h-5 text-indigo-600" />,
  },
];

export const FeaturesGrid: React.FC = () => {
  const [selectedFeature, setSelectedFeature] = useState<FeatureItem | null>(null);

  return (
    <section id="alle-functies" className="py-20 bg-white border-y border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1 rounded-full border border-indigo-200">
            Alles-in-één Systeem
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
            Alle 8 krachtige functies onder de motorkap
          </h2>
          <p className="text-slate-600 mt-3 text-base sm:text-lg">
            Waar standaard formulier-tools € 89+ per maand rekenen voor losse onderdelen, leveren wij één compleet ingerichte machine.
          </p>
        </div>

        {/* 8 Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feat) => (
            <div
              key={feat.number}
              onClick={() => setSelectedFeature(feat)}
              className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-indigo-500 hover:shadow-lg hover:shadow-indigo-500/5 transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-base shadow-sm group-hover:scale-105 transition-transform">
                    {feat.number}
                  </div>
                  <div className="p-2 rounded-lg bg-white border border-slate-200/80 shadow-xs">
                    {feat.icon}
                  </div>
                </div>

                <h3 className="font-bold text-slate-900 text-base group-hover:text-indigo-600 transition-colors">
                  {feat.title}
                </h3>
                <p className="text-xs text-indigo-600 font-semibold mt-0.5 mb-2.5">
                  {feat.subtitle}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {feat.description}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs font-semibold text-indigo-600">
                <span>Lees details</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Feature Details Modal */}
      {selectedFeature && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-200 relative animate-scaleUp">
            <button
              onClick={() => setSelectedFeature(null)}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-extrabold text-xl shadow-md shadow-indigo-600/30">
                {selectedFeature.number}
              </div>
              <div>
                <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
                  {selectedFeature.subtitle}
                </span>
                <h3 className="text-xl font-bold text-slate-900">
                  {selectedFeature.title}
                </h3>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed mb-5">
              {selectedFeature.detail}
            </p>

            <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-2.5 text-xs text-emerald-900 font-medium mb-6">
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
              <span><strong>Resultaat in de praktijk:</strong> {selectedFeature.benefit}</span>
            </div>

            <button
              onClick={() => setSelectedFeature(null)}
              className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl transition text-sm"
            >
              Sluiten
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
