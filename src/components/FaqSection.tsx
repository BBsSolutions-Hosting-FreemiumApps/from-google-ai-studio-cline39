import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FaqItem {
  q: string;
  a: string;
}

const FAQS: FaqItem[] = [
  {
    q: 'Werkt dit op mijn huidige website zonder een nieuwe te laten bouwen?',
    a: 'Ja, absoluut! Je hoeft niets opnieuw te bouwen. Je plakt eenvoudigweg één regeltje script in je website (WordPress, Webflow, Wix, Squarespace, Shopify of op maat gemaakte HTML). Binnen enkele minuten draait de widget op jouw eigen domein.',
  },
  {
    q: 'Hoe snel kunnen we live gaan?',
    a: 'Binnen 48 uur na aanlevering van jouw gewenste diensten en prijsformules richten wij de complete AI Lead Engine voor je in, testen we de foto-upload en verificatie, en staat het live.',
  },
  {
    q: 'Hoe berekent de AI de juiste prijs?',
    a: 'Wij trainen de rekenmodule op jouw eigen calculatieregels (bijvoorbeeld vaste starttarieven, staffels per m², toeslagen voor spoed en merkvoorkeuren). De AI geeft jouw klanten direct een realistische bandbreedte zodat ze niet schrikken en direct converteren.',
  },
  {
    q: 'Wat doet de Lead-Recovery functie precies?',
    a: 'Veel bezoekers vullen stap 1 of 2 in maar haken af zodra ze moeten betalen of bellen. Ons systeem slaat tussentijdse invoer veilig op en verstuurt na 15 minuten een vriendelijke herinnering waarmee de klant met 1 klik zijn berekening afrondt.',
  },
  {
    q: 'Kan ik leads koppelen aan mijn huidige CRM of WhatsApp?',
    a: 'Zeker. We ondersteunen koppelingen via Webhooks, Zapier, Make en directe integraties met Teamleader, Exact Online, HubSpot, Pipedrive, ActiveCampaign en WhatsApp Business.',
  },
  {
    q: 'Zit ik vast aan een langdurig contract?',
    a: 'Nee. AI Lead Engine is maandelijks opzegbaar. Geen verborgen kosten, geen lock-ins.',
  },
];

export const FaqSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-20 bg-slate-100/60 border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-white px-3.5 py-1 rounded-full border border-slate-200 shadow-2xs">
            Vragen & Antwoorden
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3 tracking-tight">
            Veelgestelde vragen over de AI Lead Engine
          </h2>
          <p className="text-slate-600 mt-2 text-sm sm:text-base">
            Alles wat je moet weten over installatie, compatibiliteit en rendement.
          </p>
        </div>

        <div className="space-y-3.5">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs transition-all"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 font-bold text-slate-900 hover:text-indigo-600 transition-colors cursor-pointer"
                >
                  <span className="text-base sm:text-lg flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-indigo-500 shrink-0" />
                    <span>{item.q}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-indigo-600' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100 animate-fadeIn">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
