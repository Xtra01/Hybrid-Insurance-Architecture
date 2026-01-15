import React from 'react';
import { HardwareSpec } from '../types';
import { Banknote, Server, CheckCircle2, Cloud, Clock, AlertCircle } from 'lucide-react';

// Specs definitions remain the same
const specs: HardwareSpec[] = [
  {
    type: 'local',
    title: 'Acil Durum Sunucusu',
    subtitle: 'Intel N100 Mini PC',
    priceRange: '10.000 TL',
    recommendedModel: 'Techstorm / Nipogi N100',
    features: [
      'Intel N100 İşlemci (4 Core)',
      '16GB DDR5 RAM (SQL Express için)',
      '512GB NVMe SSD Hızlı Disk',
      'Windows 11 Pro Lisans Dahil',
      'BitLocker Şifreleme Desteği',
      'Fansız/Sessiz Tasarım'
    ]
  },
  {
    type: 'cloud',
    title: 'Ana Bulut Sunucu',
    subtitle: 'Verisunucu Premium VDS',
    priceRange: '~150 TL / Ay',
    recommendedModel: 'VDS-V-TR 8 GB Paket',
    features: [
      'AMD EPYC 7H12 İşlemci (4 Core)',
      '8 GB DDR4 RAM (Win Srv Alt Sınır)',
      '55 GB NVMe SSD Disk',
      '1 Gbit/s Hat & DDoS Koruması',
      'Türkiye Lokasyon (KVKK)',
      '%99.9 Uptime Garantisi'
    ]
  }
];

interface Props {
    phase: 'phase1' | 'phase2';
}

export const HardwareSpecs: React.FC<Props> = ({ phase }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
      {specs.map((spec, idx) => {
        const isLocal = spec.type === 'local';
        
        // Logical check: Is this specific card in a "Pending" state?
        // Only the local card is pending, and only if we are in phase 1.
        const isPending = isLocal && phase === 'phase1';

        // Conditional styles
        const wrapperClass = isPending 
            ? "border-slate-200 border-dashed bg-slate-50/50" // Pending look
            : (isLocal 
                ? "border-orange-100 bg-white shadow-xl hover:shadow-2xl hover:shadow-orange-100 hover:-translate-y-1" // Active Local
                : "border-sky-100 bg-white shadow-xl hover:shadow-2xl hover:shadow-sky-100 hover:-translate-y-1" // Active Cloud
              );

        const textClass = isPending ? "text-slate-500" : "text-slate-900";
        const subTextClass = isPending ? "text-slate-400" : (isLocal ? "text-orange-600" : "text-sky-600");
        
        return (
          <div key={idx} className={`group relative rounded-3xl overflow-hidden border transition-all duration-300 ${wrapperClass}`}>
            
            {/* Status Strip */}
            <div className={`h-2 w-full bg-gradient-to-r ${
                isPending ? 'from-slate-300 to-slate-400' :
                (isLocal ? 'from-orange-400 to-red-400' : 'from-sky-400 to-blue-500')
            }`}></div>
            
            {/* Overlay Label for Pending Item */}
            {isPending && (
                <div className="absolute top-6 right-6 px-3 py-1 bg-amber-100 text-amber-700 text-xs font-bold rounded-full border border-amber-200 flex items-center gap-1">
                    <Clock size={12} />
                    HENÜZ ALINMADI
                </div>
            )}

            {/* Overlay Label for Active Item (Phase 2 Local) */}
            {isLocal && !isPending && (
                 <div className="absolute top-6 right-6 px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full border border-emerald-200 flex items-center gap-1">
                    <CheckCircle2 size={12} />
                    AKTİF YEDEK
                </div>
            )}
            
            <div className="p-8">
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                 <div>
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 ${
                        isPending ? 'bg-slate-100 text-slate-500' : 
                        (isLocal ? 'bg-orange-50 text-orange-600' : 'bg-sky-50 text-sky-600')
                    }`}>
                        {isLocal ? <Server size={14} /> : <Cloud size={14} />}
                        {isPending ? 'Planlanan Donanım' : (isLocal ? 'Aktif Ofis Sunucusu' : 'Mevcut Altyapı')}
                    </div>
                    <h3 className={`text-2xl font-extrabold ${textClass}`}>{spec.title}</h3>
                    <p className={`text-lg font-medium mt-1 ${subTextClass}`}>{spec.subtitle}</p>
                 </div>
                 
                 {/* Icons */}
                 {!isLocal && (
                     <div className="p-3 rounded-2xl bg-sky-100 text-sky-600">
                        <Cloud size={32} strokeWidth={1.5} />
                     </div>
                 )}
                 {isLocal && (
                     <div className={`p-3 rounded-2xl ${isPending ? 'bg-slate-100 text-slate-400' : 'bg-orange-100 text-orange-600'}`}>
                        <Server size={32} strokeWidth={1.5} />
                     </div>
                 )}
              </div>

              {/* Price Tag */}
              <div className={`mb-8 p-4 rounded-xl border flex items-center justify-between ${
                  isPending ? 'bg-slate-100 border-slate-200' : 'bg-slate-50 border-slate-100'
              }`}>
                 <span className="text-sm font-semibold text-slate-500 uppercase">Maliyet</span>
                 <div className={`flex items-center gap-2 font-bold text-xl ${isPending ? 'text-slate-600' : 'text-slate-900'}`}>
                   <Banknote className={`w-5 h-5 ${isPending ? 'text-slate-400' : 'text-emerald-500'}`} />
                   {spec.priceRange}
                 </div>
              </div>

              {/* Model */}
              <div className="mb-8">
                 <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Önerilen Model</span>
                 <p className={`text-lg font-semibold mt-1 border-b pb-2 ${isPending ? 'text-slate-600 border-slate-200' : 'text-slate-800 border-slate-100'}`}>{spec.recommendedModel}</p>
              </div>

              {/* Specs List */}
              <div className="space-y-4">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Teknik Özellikler</span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {spec.features.map((feature, i) => (
                        <li key={i} className={`flex items-start gap-2 text-sm leading-snug ${isPending ? 'text-slate-500' : 'text-slate-600'}`}>
                            <CheckCircle2 className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                                isPending ? 'text-slate-400' : 
                                (isLocal ? 'text-orange-500' : 'text-sky-500')
                            }`} />
                            {feature}
                        </li>
                    ))}
                </ul>
              </div>
              
              {/* Alert for Pending */}
              {isPending && (
                  <div className="mt-6 p-3 bg-amber-50 border border-amber-100 rounded-lg flex gap-2 items-start text-xs text-amber-800">
                      <AlertCircle size={16} className="shrink-0 mt-0.5" />
                      <div>Bu cihaz olmadan ofis interneti kesilirse çalışma durur.</div>
                  </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};