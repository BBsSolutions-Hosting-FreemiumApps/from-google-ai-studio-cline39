import React, { useState, useId } from 'react';
import { X, CheckCircle, Zap, Shield, ArrowRight } from 'lucide-react';

interface PackageModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPackage: string;
}

export const PackageModal: React.FC<PackageModalProps> = ({
  isOpen,
  onClose,
  selectedPackage,
}) => {
  const websiteInputId = useId();
  const nameInputId = useId();
  const emailInputId = useId();
  const phoneInputId = useId();
  const brancheSelectId = useId();

  const [website, setWebsite] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [branche, setBranche] = useState('Warmtepompen & Installatietechniek');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative overflow-hidden animate-scaleUp">
        {/* Close Button */}
        <button
          onClick={handleReset}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
                <Zap className="w-5 h-5 fill-current" />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                Binnen 48 uur live
              </span>
            </div>

            <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Start jouw AI Lead Engine
            </h3>
            <p className="text-sm text-slate-600 mt-1 mb-6">
              Gekozen pakket:{' '}
              <strong className="text-indigo-600 font-bold">{selectedPackage || 'Pro & Performance'}</strong>
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor={websiteInputId} className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                  Bestaande website URL *
                </label>
                <input
                  type="text"
                  id={websiteInputId}
                  required
                  placeholder="bijv. www.jouwbedrijf.nl"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor={nameInputId} className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                    Contactpersoon *
                  </label>
                  <input
                    type="text"
                    id={nameInputId}
                    required
                    placeholder="Voor- en achternaam"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition"
                  />
                </div>
                <div>
                  <label htmlFor={phoneInputId} className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                    Telefoonnummer *
                  </label>
                  <input
                    type="tel"
                    id={phoneInputId}
                    required
                    placeholder="06 12345678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition"
                  />
                </div>
              </div>

              <div>
                <label htmlFor={emailInputId} className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                  Zakelijk e-mailadres *
                </label>
                <input
                  type="email"
                  id={emailInputId}
                  required
                  placeholder="info@jouwbedrijf.nl"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition"
                />
              </div>

              <div>
                <label htmlFor={brancheSelectId} className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                  Branche / Type dienst
                </label>
                <select
                  id={brancheSelectId}
                  value={branche}
                  onChange={(e) => setBranche(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition bg-white"
                >
                  <option value="Warmtepompen & Installatietechniek">Warmtepompen & Installatietechniek</option>
                  <option value="Zonnepanelen & Thuisbatterijen">Zonnepanelen & Thuisbatterijen</option>
                  <option value="Airconditioning & Klimaat">Airconditioning & Klimaat</option>
                  <option value="Bouw, Verbouw & Renovatie">Bouw, Verbouw & Renovatie</option>
                  <option value="Schilder- & Stukadoorswerk">Schilder- & Stukadoorswerk</option>
                  <option value="Zakelijke dienstverlening & Anders">Zakelijke dienstverlening & Anders</option>
                </select>
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  className="w-full py-4 px-6 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] text-white font-bold rounded-2xl shadow-lg shadow-indigo-600/25 transition flex items-center justify-center gap-2 text-base cursor-pointer"
                >
                  <span>Activeer Binnen 48 Uur</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-xs text-slate-500 pt-1">
                <Shield className="w-3.5 h-3.5 text-emerald-600" />
                <span>Geen verplichtingen • Vrijblijvende preview voor jouw site</span>
              </div>
            </form>
          </div>
        ) : (
          <div className="py-6 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle className="w-9 h-9" />
            </div>

            <h3 className="text-2xl font-extrabold text-slate-900">
              Aanvraag succesvol ontvangen!
            </h3>

            <p className="text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
              Bedankt <strong className="text-slate-900">{name}</strong>. Onze implementatie-specialist bereidt de preview voor op basis van <span className="font-mono text-indigo-600 font-semibold">{website}</span> en neemt binnen 2 uur contact met je op via <strong className="text-slate-900">{phone}</strong>.
            </p>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-left space-y-1.5 text-slate-700">
              <div className="flex justify-between">
                <span className="text-slate-500">Pakket:</span>
                <span className="font-bold">{selectedPackage}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">E-mailadres:</span>
                <span className="font-semibold">{email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Geselecteerde branche:</span>
                <span>{branche}</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleReset}
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl transition text-sm cursor-pointer"
              >
                Sluiten & Terug naar Website
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
