import React, { useState, useId } from 'react';
import {
  Flame,
  Snowflake,
  Sun,
  ClipboardList,
  Upload,
  CheckCircle2,
  Lock,
  ArrowRight,
  ArrowLeft,
  FileText,
  Trash2,
  Download,
  RotateCcw,
  Sparkles,
  PhoneCall,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { ServiceOption } from '../types';

const SERVICES: ServiceOption[] = [
  {
    id: 'warmtepomp',
    title: 'Hybride / All-Electric Warmtepomp',
    icon: '🔥',
    basePrice: 3800,
    pricePerSqm: 12,
    description: 'ISDE-subsidie tot € 3.200 mogelijk',
    subsidieEligible: true,
  },
  {
    id: 'airco',
    title: 'Airco Systeem (Koelen & Verwarmen)',
    icon: '❄️',
    basePrice: 1650,
    pricePerSqm: 8,
    description: 'A+++ energieklasse, fluisterstil',
  },
  {
    id: 'zonnepanelen',
    title: 'Zonnepanelen + Thuisbatterij',
    icon: '☀️',
    basePrice: 4200,
    pricePerSqm: 15,
    description: '0% BTW-tarief & directe besparing',
  },
  {
    id: 'onderhoud_advies',
    title: 'Totaaladvies & Verduurzaming',
    icon: '📋',
    basePrice: 1200,
    pricePerSqm: 10,
    description: 'Inclusief NEN-warmteverliesberekening',
  },
];

interface UploadedFile {
  id: string;
  name: string;
  size: string;
  previewUrl?: string;
}

export const LeadEngineWidget: React.FC = () => {
  const scopeSliderId = useId();
  const notesTextareaId = useId();
  const nameInputId = useId();
  const locationInputId = useId();
  const emailInputId = useId();
  const phoneInputId = useId();
  const otpInputId = useId();

  // Widget step: 1, 2, 3, 'otp', 'loading', 'success'
  const [currentStep, setCurrentStep] = useState<number | 'otp' | 'loading' | 'success'>(1);

  // Form State
  const [selectedService, setSelectedService] = useState<ServiceOption>(SERVICES[0]);
  const [scopeSqm, setScopeSqm] = useState<number>(120);
  const [urgency, setUrgency] = useState<string>('Regulier (Binnen 1-3 maanden)');
  const [urgencyMultiplier, setUrgencyMultiplier] = useState<number>(1.0);
  const [extraNotes, setExtraNotes] = useState<string>('');
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);

  // Step 3 Inputs
  const [leadName, setLeadName] = useState<string>('');
  const [leadLocation, setLeadLocation] = useState<string>('');
  const [leadEmail, setLeadEmail] = useState<string>('');
  const [leadPhone, setLeadPhone] = useState<string>('');

  // OTP State
  const [otpCode, setOtpCode] = useState<string>('');
  const [otpError, setOtpError] = useState<string>('');
  const [validationError, setValidationError] = useState<string>('');

  // Calculated estimates
  const rawBase = (selectedService.basePrice + scopeSqm * selectedService.pricePerSqm) * urgencyMultiplier;
  const estimatedMin = 50 * Math.round((0.92 * rawBase) / 50);
  const estimatedMax = 50 * Math.round((1.08 * rawBase) / 50);

  // Scope label
  const getScopeLabel = (sqm: number) => {
    if (sqm < 90) return `${sqm} m² (Compact)`;
    if (sqm > 180) return `${sqm} m² (Groot / Ruim)`;
    return `${sqm} m² (Gemiddeld)`;
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles: UploadedFile[] = Array.from(e.target.files).map((file, idx) => ({
        id: `${Date.now()}-${idx}`,
        name: file.name,
        size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        previewUrl: file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined,
      }));
      setUploadedFiles((prev) => [...prev, ...newFiles]);
    }
  };

  const removeFile = (id: string) => {
    setUploadedFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const addSamplePhoto = () => {
    setUploadedFiles((prev) => [
      ...prev,
      {
        id: `sample-${Date.now()}`,
        name: 'meterkast-en-buitenmuur.jpg',
        size: '1.8 MB',
        previewUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=400&q=80',
      },
    ]);
  };

  const handleStep3Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadName.trim()) {
      setValidationError('Vul je volledige naam in.');
      return;
    }
    if (!leadLocation.trim()) {
      setValidationError('Vul je postcode of woonplaats in.');
      return;
    }
    if (!leadEmail.trim() || !leadEmail.includes('@')) {
      setValidationError('Vul een geldig e-mailadres in.');
      return;
    }
    if (!leadPhone.trim() || leadPhone.replace(/\D/g, '').length < 8) {
      setValidationError('Vul een geldig telefoonnummer in (minimaal 8 cijfers).');
      return;
    }

    setValidationError('');
    setCurrentStep('otp');
  };

  const handleVerifyOtp = () => {
    if (otpCode.trim() === '4829') {
      setOtpError('');
      setCurrentStep('loading');
      setTimeout(() => {
        setCurrentStep('success');
      }, 2000);
    } else {
      setOtpError("Onjuiste code. Typ '4829' voor deze demo.");
    }
  };

  const resetDemo = () => {
    setCurrentStep(1);
    setSelectedService(SERVICES[0]);
    setScopeSqm(120);
    setUrgency('Regulier (Binnen 1-3 maanden)');
    setUrgencyMultiplier(1.0);
    setExtraNotes('');
    setUploadedFiles([]);
    setLeadName('');
    setLeadLocation('');
    setLeadEmail('');
    setLeadPhone('');
    setOtpCode('');
    setOtpError('');
    setValidationError('');
  };

  const downloadQuotationSummary = () => {
    const textContent = `AI LEAD ENGINE — VOORLOPIG ADVIESTRAPPORT
Datum: ${new Date().toLocaleDateString('nl-NL')}
Klant: ${leadName || 'Aanvrager'}
Locatie: ${leadLocation || 'Nederland'}
E-mail: ${leadEmail || 'Onbekend'}
Telefoon: ${leadPhone || 'Onbekend'}

GEKOZEN DIENST
${selectedService.title}
Geschatte oppervlakte: ${scopeSqm} m²
Gewenste termijn: ${urgency}

PRIJSINDICATIE
Verwachte investeringsrange: € ${estimatedMin.toLocaleString('nl-NL')} - € ${estimatedMax.toLocaleString('nl-NL')} (incl. montage & btw)
${selectedService.subsidieEligible ? 'Geschatte ISDE-subsidie: ca. € 2.100 - € 3.200 retour' : 'Energie-efficiëntieklasse: A+++'}

VOLGENDE STAP
Onze technisch specialist neemt binnen 2 uur via WhatsApp contact met je op om de situatie te verifiëren.
Bedankt voor je aanvraag!`;

    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `AI-Offerte-${selectedService.id}-${Date.now().toString().slice(-4)}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Header info for steps
  const getHeaderInfo = () => {
    if (currentStep === 1) return { label: 'Stap 1 van 3: Wensen & Omvang', percent: '33%' };
    if (currentStep === 2) return { label: 'Stap 2 van 3: Urgentie & Foto Upload', percent: '66%' };
    if (currentStep === 3) return { label: 'Stap 3 van 3: Contactgegevens', percent: '100%' };
    if (currentStep === 'otp') return { label: 'Beveiligingscheck (OTP Code)', percent: '95%' };
    if (currentStep === 'loading') return { label: 'AI Analyseren & Genereren...', percent: '98%' };
    return { label: 'Offerte Voltooid & Verzonden', percent: '100%' };
  };

  const stepInfo = getHeaderInfo();

  return (
    <section id="live-demo" className="py-16 max-w-3xl mx-auto px-4 sm:px-6 -mt-10 relative z-20">
      <div className="w-full bg-white rounded-3xl shadow-2xl border border-slate-200/90 overflow-hidden transition-all">
        {/* Top Dark Header */}
        <div className="bg-slate-900 text-white p-6 sm:p-7 relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-44 h-44 bg-indigo-600/25 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -left-10 -bottom-10 w-44 h-44 bg-emerald-500/15 rounded-full blur-2xl pointer-events-none" />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                Live Pro Demo (Inclusief OTP & Foto-Upload)
              </span>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                Bereken jouw investering in 60 sec.
              </h2>
            </div>

            <div className="bg-slate-800/90 border border-slate-700/80 rounded-2xl px-4 py-2.5 text-left sm:text-right shrink-0 shadow-inner">
              <span className="block text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                Geschatte Indicatie
              </span>
              <span className="text-lg sm:text-xl font-extrabold text-emerald-400">
                € {estimatedMin.toLocaleString('nl-NL')} - € {estimatedMax.toLocaleString('nl-NL')}
              </span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-5 relative z-10">
            <div className="flex justify-between text-xs text-slate-300 mb-1.5 font-medium">
              <span>{stepInfo.label}</span>
              <span className="font-bold text-emerald-400">{stepInfo.percent}</span>
            </div>
            <div className="w-full bg-slate-800/90 h-2.5 rounded-full overflow-hidden p-0.5 border border-slate-700/60">
              <div
                className="bg-gradient-to-r from-indigo-500 via-teal-400 to-emerald-400 h-full rounded-full transition-all duration-500 ease-out shadow-sm"
                style={{ width: stepInfo.percent }}
              />
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8">
          {/* Honeypot hidden input */}
          <div className="hidden" aria-hidden="true">
            <input type="text" name="company_website_hp" tabIndex={-1} autoComplete="off" />
          </div>

          {/* STEP 1: Wensen & Omvang */}
          {currentStep === 1 && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <label className="block text-sm font-bold text-slate-900 mb-3">
                  1. Waar kunnen we je mee helpen? *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {SERVICES.map((srv) => {
                    const isSelected = selectedService.id === srv.id;
                    return (
                      <button
                        key={srv.id}
                        type="button"
                        onClick={() => setSelectedService(srv)}
                        className={`text-left p-4 rounded-2xl border-2 transition-all flex items-start gap-3.5 cursor-pointer ${
                          isSelected
                            ? 'border-indigo-600 bg-indigo-50/70 shadow-sm ring-2 ring-indigo-600/20'
                            : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50/80'
                        }`}
                      >
                        <span className="text-2xl p-2 rounded-xl bg-white shadow-xs border border-slate-100 shrink-0">
                          {srv.icon}
                        </span>
                        <div className="flex-1 min-w-0">
                          <span className="block text-sm font-bold text-slate-900 leading-snug">
                            {srv.title}
                          </span>
                          <span className="inline-block text-xs font-semibold text-indigo-600 mt-1">
                            Vanaf € {srv.basePrice.toLocaleString('nl-NL')}
                          </span>
                          {srv.description && (
                            <span className="block text-[11px] text-slate-500 mt-0.5 truncate">
                              {srv.description}
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Scope Slider */}
              <div className="bg-slate-50/90 border border-slate-200/90 rounded-2xl p-4 sm:p-5">
                <div className="flex justify-between items-center mb-3">
                  <label htmlFor={scopeSliderId} className="text-sm font-bold text-slate-900">
                    2. Geschatte omvang / woonoppervlakte:
                  </label>
                  <span className="text-sm font-black text-indigo-700 bg-white border border-indigo-200 px-3.5 py-1 rounded-xl shadow-xs">
                    {getScopeLabel(scopeSqm)}
                  </span>
                </div>

                <input
                  type="range"
                  id={scopeSliderId}
                  min="50"
                  max="350"
                  step="10"
                  value={scopeSqm}
                  onChange={(e) => setScopeSqm(parseInt(e.target.value, 10))}
                  className="calc-range w-full"
                />

                <div className="flex justify-between text-xs text-slate-500 font-medium mt-2">
                  <span>Klein (50 m²)</span>
                  <span>Gemiddeld (150 m²)</span>
                  <span>Groot / Zakelijk (350+ m²)</span>
                </div>
              </div>

              {/* Next Button */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="w-full py-4 px-6 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] text-white font-bold rounded-2xl shadow-lg shadow-indigo-600/25 transition-all flex items-center justify-center gap-2 text-base cursor-pointer"
                >
                  <span>Volgende stap: Urgentie & Situatie</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Urgentie & Foto Upload */}
          {currentStep === 2 && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <label className="block text-sm font-bold text-slate-900 mb-2.5">
                  3. Wat is de gewenste uitvoertermijn? *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { label: '⚡ Spoed', sub: 'Binnen 2-4 wkn', full: 'Spoed (Binnen 2-4 weken)', mult: 1.1, color: 'text-amber-600' },
                    { label: '📅 Regulier', sub: '1 tot 3 maanden', full: 'Regulier (Binnen 1-3 maanden)', mult: 1.0, color: 'text-indigo-600' },
                    { label: '🔍 Oriënterend', sub: 'Over 3+ maanden', full: 'Oriënterend (> 3 maanden)', mult: 1.0, color: 'text-slate-600' },
                  ].map((item) => {
                    const isSelected = urgency === item.full;
                    return (
                      <button
                        key={item.full}
                        type="button"
                        onClick={() => {
                          setUrgency(item.full);
                          setUrgencyMultiplier(item.mult);
                        }}
                        className={`p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'border-indigo-600 bg-indigo-50/70 shadow-sm ring-2 ring-indigo-600/20'
                            : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50'
                        }`}
                      >
                        <span className={`block text-xs font-bold ${item.color}`}>
                          {item.label}
                        </span>
                        <span className="text-sm font-medium text-slate-800">
                          {item.sub}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Photo Upload (Pro Feature) */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-sm font-bold text-slate-900">
                    4. Upload foto&apos;s van de huidige situatie (Optioneel - Pro Feature)
                  </label>
                  <button
                    type="button"
                    onClick={addSamplePhoto}
                    className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 underline flex items-center gap-1 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Voeg voorbeeldfoto toe</span>
                  </button>
                </div>
                <p className="text-xs text-slate-500 mb-2.5">
                  Onze AI analyseert de foto&apos;s direct voor een nog scherpere offerte (meterkast, dak, leidingen).
                </p>

                <div className="border-2 border-dashed border-slate-300 hover:border-indigo-400 rounded-2xl p-4 text-center transition bg-slate-50/50">
                  <input
                    type="file"
                    id="project-files"
                    multiple
                    accept="image/*,.pdf"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <label
                    htmlFor="project-files"
                    className="cursor-pointer flex flex-col items-center justify-center gap-1.5"
                  >
                    <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center">
                      <Upload className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">
                      Klik om foto&apos;s of documenten te selecteren
                    </span>
                    <span className="text-xs text-slate-400">
                      JPG, PNG, HEIC of PDF (max 15MB)
                    </span>
                  </label>
                </div>

                {/* Uploaded files preview list */}
                {uploadedFiles.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {uploadedFiles.map((file) => (
                      <div
                        key={file.id}
                        className="flex items-center justify-between p-2.5 bg-slate-100/80 rounded-xl text-xs border border-slate-200"
                      >
                        <div className="flex items-center gap-2.5 overflow-hidden">
                          {file.previewUrl ? (
                            <img
                              src={file.previewUrl}
                              alt={file.name}
                              className="w-8 h-8 rounded-lg object-cover shrink-0 border border-slate-300"
                            />
                          ) : (
                            <FileText className="w-5 h-5 text-indigo-600 shrink-0" />
                          )}
                          <div className="truncate">
                            <span className="font-semibold text-slate-800 block truncate">
                              {file.name}
                            </span>
                            <span className="text-slate-400 text-[10px]">{file.size}</span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFile(file.id)}
                          className="p-1 hover:text-red-600 text-slate-400 transition"
                          title="Verwijder bestand"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Extra notes */}
              <div>
                <label htmlFor={notesTextareaId} className="block text-sm font-bold text-slate-900 mb-1.5">
                  5. Specifieke wensen of bijzonderheden
                </label>
                <textarea
                  id={notesTextareaId}
                  rows={2}
                  value={extraNotes}
                  onChange={(e) => setExtraNotes(e.target.value)}
                  placeholder="Bijv. bereikbaarheid woning, specifieke merken (Daikin, Vaillant), meterkast al 3-fase..."
                  className="w-full rounded-2xl border border-slate-200 p-3.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="px-5 py-3.5 border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold rounded-2xl transition flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Terug</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentStep(3)}
                  className="flex-1 py-3.5 px-6 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-lg shadow-indigo-600/20 transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Laatste stap: Gegevens invullen</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Contactgegevens */}
          {currentStep === 3 && (
            <form onSubmit={handleStep3Submit} className="space-y-4 animate-fadeIn">
              <div className="bg-emerald-50 border border-emerald-200/80 rounded-2xl p-4 flex items-start gap-3">
                <span className="text-emerald-600 text-xl mt-0.5">✨</span>
                <div className="text-xs sm:text-sm text-emerald-900 leading-relaxed">
                  <strong className="font-bold text-emerald-950">Jouw berekening staat klaar!</strong>{' '}
                  Vul je gegevens in. Na verzending sturen we ter verificatie een 4-cijferige code om je rapport direct te ontgrendelen.
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor={nameInputId} className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Voor- en achternaam *
                  </label>
                  <input
                    type="text"
                    id={nameInputId}
                    required
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    placeholder="Jan de Vries"
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition"
                  />
                </div>
                <div>
                  <label htmlFor={locationInputId} className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Postcode / Woonplaats *
                  </label>
                  <input
                    type="text"
                    id={locationInputId}
                    required
                    value={leadLocation}
                    onChange={(e) => setLeadLocation(e.target.value)}
                    placeholder="3511 AB / Utrecht"
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor={emailInputId} className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    E-mailadres *
                  </label>
                  <input
                    type="email"
                    id={emailInputId}
                    required
                    value={leadEmail}
                    onChange={(e) => setLeadEmail(e.target.value)}
                    placeholder="jan@voorbeeld.nl"
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition"
                  />
                </div>
                <div>
                  <label htmlFor={phoneInputId} className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Telefoonnummer (WhatsApp) *
                  </label>
                  <input
                    type="tel"
                    id={phoneInputId}
                    required
                    value={leadPhone}
                    onChange={(e) => setLeadPhone(e.target.value)}
                    placeholder="06 12345678"
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition"
                  />
                </div>
              </div>

              {validationError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-600 font-medium">
                  {validationError}
                </div>
              )}

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="px-5 py-3.5 border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold rounded-2xl transition flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Terug</span>
                </button>
                <button
                  type="submit"
                  className="flex-1 py-4 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl shadow-lg shadow-emerald-600/25 transition flex items-center justify-center gap-2 text-base cursor-pointer"
                >
                  <span>Ontvang Direct Mijn AI-Offerte Op Maat</span>
                  <Sparkles className="w-5 h-5" />
                </button>
              </div>
            </form>
          )}

          {/* OTP VERIFICATION SCREEN */}
          {currentStep === 'otp' && (
            <div className="py-6 text-center space-y-5 animate-fadeIn">
              <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto text-2xl font-bold shadow-inner">
                <Lock className="w-7 h-7" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-3.5 py-1 rounded-full border border-amber-200">
                  E-mailverificatie (Pro Feature)
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-3">
                  Voer de 4-cijferige code in
                </h3>
                <p className="text-sm text-slate-600 mt-1 max-w-sm mx-auto">
                  We hebben ter demonstratie een code gestuurd naar{' '}
                  <strong className="text-slate-900 font-bold">{leadEmail || 'jouw e-mail'}</strong>.
                </p>
                <div className="mt-2 inline-block bg-amber-50 border border-amber-200 px-3 py-1 rounded-xl text-xs text-amber-900">
                  Demo code:{' '}
                  <span className="font-mono font-black text-amber-950 bg-amber-200/70 px-2 py-0.5 rounded">
                    4829
                  </span>
                </div>
              </div>

              <div className="max-w-xs mx-auto space-y-2">
                <label htmlFor={otpInputId} className="sr-only">
                  4-cijferige verificatiecode
                </label>
                <input
                  type="text"
                  id={otpInputId}
                  maxLength={4}
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                  placeholder="4829"
                  className="w-full text-center tracking-widest text-3xl font-mono rounded-2xl border-2 border-indigo-500 py-3.5 focus:outline-none focus:ring-4 focus:ring-indigo-100 transition shadow-inner font-bold text-slate-900"
                />

                <div className="flex items-center justify-between text-xs pt-1">
                  <button
                    type="button"
                    onClick={() => setOtpCode('4829')}
                    className="text-indigo-600 font-semibold hover:underline cursor-pointer"
                  >
                    ⚡ Vul demo code 4829 in
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentStep(3)}
                    className="text-slate-500 hover:text-slate-700 cursor-pointer"
                  >
                    Wijzig e-mail
                  </button>
                </div>

                {otpError && (
                  <p className="text-xs text-red-600 font-semibold mt-1">
                    {otpError}
                  </p>
                )}
              </div>

              <div className="pt-2 max-w-xs mx-auto">
                <button
                  type="button"
                  onClick={handleVerifyOtp}
                  className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShieldCheck className="w-5 h-5" />
                  <span>Verifieer & Ontgrendel Rapport</span>
                </button>
              </div>
            </div>
          )}

          {/* LOADING SCREEN */}
          {currentStep === 'loading' && (
            <div className="py-14 text-center space-y-6 animate-fadeIn">
              <div className="w-20 h-20 rounded-3xl bg-indigo-600 text-white flex items-center justify-center mx-auto ai-pulse shadow-xl shadow-indigo-600/30">
                <Sparkles className="w-9 h-9 animate-spin" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-slate-900">
                  AI verwerkt gegevens & foto&apos;s...
                </h3>
                <p className="text-sm text-slate-500 max-w-sm mx-auto">
                  Specificaties doorrekenen, actuele materiaalkosten vergelijken en adviesrapport opstellen.
                </p>
              </div>
              <div className="flex justify-center items-center gap-4 text-xs text-slate-400 font-medium">
                <span className="flex items-center gap-1 text-emerald-600">
                  <CheckCircle2 className="w-4 h-4" /> Bestanden gecontroleerd
                </span>
                <span className="flex items-center gap-1 text-emerald-600">
                  <CheckCircle2 className="w-4 h-4" /> Tarieven berekend
                </span>
              </div>
            </div>
          )}

          {/* SUCCESS SCREEN */}
          {currentStep === 'success' && (
            <div className="py-4 space-y-6 animate-fadeIn">
              <div className="text-center space-y-3">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3.5 py-1 rounded-full border border-emerald-200">
                    100% Geverifieerde Lead & Rapport Klaar
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
                    Jouw AI-Adviesrapport is verzonden!
                  </h3>
                  <p className="text-sm text-slate-600 mt-1 max-w-md mx-auto">
                    We hebben de volledige specificatie en indicatie verstuurd naar{' '}
                    <strong className="text-slate-900">{leadEmail}</strong>.
                  </p>
                </div>
              </div>

              {/* Summary Card */}
              <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-5 space-y-3">
                <div className="flex justify-between items-center text-sm border-b border-slate-200/80 pb-2.5">
                  <span className="text-slate-500 font-medium">Klantnaam:</span>
                  <span className="font-semibold text-slate-900">{leadName}</span>
                </div>
                <div className="flex justify-between items-center text-sm border-b border-slate-200/80 pb-2.5">
                  <span className="text-slate-500 font-medium">Locatie:</span>
                  <span className="font-semibold text-slate-900">{leadLocation}</span>
                </div>
                <div className="flex justify-between items-center text-sm border-b border-slate-200/80 pb-2.5">
                  <span className="text-slate-500 font-medium">Gekozen traject:</span>
                  <span className="font-semibold text-slate-900 flex items-center gap-1.5">
                    <span>{selectedService.icon}</span>
                    <span>{selectedService.title}</span>
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm border-b border-slate-200/80 pb-2.5">
                  <span className="text-slate-500 font-medium">Geschatte indicatie:</span>
                  <span className="font-extrabold text-emerald-600 text-base">
                    € {estimatedMin.toLocaleString('nl-NL')} - € {estimatedMax.toLocaleString('nl-NL')}
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500 font-medium">Verwachte reactietijd:</span>
                  <span className="font-bold text-indigo-600 flex items-center gap-1">
                    <Clock className="w-4 h-4 text-indigo-500" />
                    <span>Binnen 2 uur (WhatsApp)</span>
                  </span>
                </div>
              </div>

              {/* AI Report Breakdown Box */}
              <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white rounded-2xl p-5 space-y-4 shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-emerald-400" />
                    <span className="font-bold text-sm text-white">AI Inspectie & Technisch Advies</span>
                  </div>
                  <span className="text-[11px] font-mono text-indigo-300 bg-indigo-950/60 px-2 py-0.5 rounded border border-indigo-800">
                    NEN-7120 Compliant
                  </span>
                </div>

                <div className="space-y-2 text-xs text-slate-300">
                  <div className="flex justify-between">
                    <span>Hardware & gecertificeerde componenten:</span>
                    <span className="font-semibold text-white">
                      ca. € {Math.round(rawBase * 0.62).toLocaleString('nl-NL')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Vakbekwame installatie & aansluiting:</span>
                    <span className="font-semibold text-white">
                      ca. € {Math.round(rawBase * 0.38).toLocaleString('nl-NL')}
                    </span>
                  </div>
                  {selectedService.subsidieEligible && (
                    <div className="flex justify-between text-emerald-400 font-medium pt-1 border-t border-slate-800">
                      <span>Geschatte ISDE subsidieaftrek:</span>
                      <span>tot -€ 2.650,- retour</span>
                    </div>
                  )}
                  {uploadedFiles.length > 0 && (
                    <div className="text-[11px] text-indigo-200 bg-indigo-950/80 p-2.5 rounded-xl border border-indigo-800/80 mt-2">
                      📸 <strong>{uploadedFiles.length} foto(&apos;s) geanalyseerd:</strong> Meterkastcapaciteit en leidingtraject zijn compatibel voor montage zonder bouwkundige ingrepen.
                    </div>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={downloadQuotationSummary}
                  className="flex-1 py-3.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer text-sm"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Offerte Samenvatting (.txt)</span>
                </button>
                <button
                  type="button"
                  onClick={resetDemo}
                  className="py-3.5 px-5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-2xl transition flex items-center justify-center gap-2 cursor-pointer text-sm"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Start Nieuwe Berekening</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
