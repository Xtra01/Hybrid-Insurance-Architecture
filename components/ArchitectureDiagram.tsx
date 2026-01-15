import React from 'react';
import { Server, Laptop, Cloud, Database, Wifi, ShieldCheck, AlertTriangle, AlertOctagon, CheckCircle2 } from 'lucide-react';

interface Props {
  mode: 'normal' | 'disaster';
  phase: 'phase1' | 'phase2'; // phase1: No PC, phase2: With PC
}

export const ArchitectureDiagram: React.FC<Props> = ({ mode, phase }) => {
  const isNormal = mode === 'normal';
  const hasPC = phase === 'phase2';
  
  // Colors
  const activeColor = "#3b82f6"; // blue-500
  const disasterColor = "#ef4444"; // red-500
  const failoverColor = "#f97316"; // orange-500 (Successful failover)
  
  return (
    <div className="w-full h-[500px] relative select-none">
      <div className="absolute top-4 left-4 z-10">
        <div className={`inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold border shadow-sm transition-colors duration-300 ${isNormal ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-red-50 text-red-700 border-red-200'}`}>
          {isNormal ? (
            <><Wifi className="w-3.5 h-3.5 mr-2" /> ONLINE AĞ</>
          ) : (
             <><AlertTriangle className="w-3.5 h-3.5 mr-2" /> OFFLINE / KESİNTİ</>
          )}
        </div>
      </div>

      <svg className="w-full h-full" viewBox="0 0 800 500">
        <defs>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="2" dy="2" stdDeviation="3" floodColor="#000000" floodOpacity="0.1" />
          </filter>
          <marker id="arrowhead-normal" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill={activeColor} />
          </marker>
          <marker id="arrowhead-disaster" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill={disasterColor} />
          </marker>
          <marker id="arrowhead-failover" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill={failoverColor} />
          </marker>
        </defs>

        {/* --- CLOUD REGION (Top) --- */}
        <g style={{ opacity: isNormal ? 1 : 0.3, transition: 'opacity 0.5s ease', filter: 'url(#shadow)' }}>
            <rect x="200" y="20" width="400" height="150" rx="20" fill="white" stroke={isNormal ? "#0ea5e9" : "#cbd5e1"} strokeWidth="2" strokeDasharray="6,4" />
            <text x="400" y="45" textAnchor="middle" className="text-sm font-bold fill-sky-700 tracking-wide" style={{ fontSize: '13px' }}>☁️ VERISUNUCU (AMD EPYC VDS)</text>
            
            <foreignObject x="250" y="60" width="80" height="90">
                <div className="flex flex-col items-center justify-center h-full">
                    <div className="p-3 bg-sky-50 rounded-xl mb-2 border border-sky-100">
                        <Cloud size={28} className="text-sky-600" />
                    </div>
                    <span className="text-[11px] text-center font-semibold text-slate-600 leading-tight">VPN<br/>Server</span>
                </div>
            </foreignObject>

             <foreignObject x="360" y="60" width="80" height="90">
                <div className="flex flex-col items-center justify-center h-full">
                     <div className="p-3 bg-indigo-50 rounded-xl mb-2 border border-indigo-100">
                        <Database size={28} className="text-indigo-600" />
                    </div>
                    <span className="text-[11px] text-center font-semibold text-slate-600 leading-tight">SQL<br/>Master</span>
                </div>
            </foreignObject>

            <foreignObject x="470" y="60" width="80" height="90">
                <div className="flex flex-col items-center justify-center h-full">
                     <div className="p-3 bg-emerald-50 rounded-xl mb-2 border border-emerald-100">
                        <ShieldCheck size={28} className="text-emerald-600" />
                    </div>
                    <span className="text-[11px] text-center font-semibold text-slate-600 leading-tight">Firewall</span>
                </div>
            </foreignObject>
        </g>

        {/* --- OFFICE REGION (Bottom) --- */}
        <g style={{ filter: 'url(#shadow)' }}>
            <rect x="50" y="300" width="700" height="180" rx="20" fill="white" stroke={isNormal ? "#e2e8f0" : (hasPC ? "#f97316" : "#ef4444")} strokeWidth="2" />
            <text x="400" y="328" textAnchor="middle" className="text-sm font-bold fill-slate-700 tracking-wide" style={{ fontSize: '13px' }}>🏢 OFİS (FİZİKSEL GÜVENLİK ALANI)</text>

            {/* Laptop 1 */}
            <foreignObject x="100" y="360" width="100" height="90">
                <div className="flex flex-col items-center justify-center h-full">
                    <div className="p-3 bg-slate-50 rounded-xl mb-2 border border-slate-200">
                         <Laptop size={28} className="text-slate-700" />
                    </div>
                    <span className="text-[11px] text-center font-semibold text-slate-600">Yönetici</span>
                </div>
            </foreignObject>

            {/* Laptop 2 */}
            <foreignObject x="220" y="360" width="100" height="90">
                 <div className="flex flex-col items-center justify-center h-full">
                     <div className="p-3 bg-slate-50 rounded-xl mb-2 border border-slate-200">
                         <Laptop size={28} className="text-slate-700" />
                    </div>
                    <span className="text-[11px] text-center font-semibold text-slate-600">Personel</span>
                </div>
            </foreignObject>

            {/* Mini PC Safe Zone - DYNAMIC VISUAL BASED ON PHASE */}
            {hasPC ? (
                // PHASE 2: ACTIVE PC
                <g>
                   <rect x="450" y="340" width="250" height="120" rx="12" fill={isNormal ? "#fff7ed" : "#fff"} stroke="#f97316" strokeWidth="2" strokeDasharray="4,3" />
                   <text x="575" y="360" textAnchor="middle" className="text-[10px] fill-orange-600 font-bold uppercase tracking-wider">🔐 Güvenli Kasa / Dolap</text>
                   <foreignObject x="525" y="375" width="100" height="90">
                        <div className="flex flex-col items-center justify-center h-full">
                            <div className={`p-3 rounded-xl mb-2 border transition-colors duration-300 ${isNormal ? 'bg-orange-100 border-orange-200' : 'bg-orange-500 border-orange-600 shadow-lg shadow-orange-200'}`}>
                                <Server size={32} className={`transition-colors duration-300 ${isNormal ? 'text-orange-600' : 'text-white'}`} />
                            </div>
                            <span className="text-[11px] text-center font-bold text-slate-800">Intel N100</span>
                            <span className="text-[9px] text-center text-slate-500 font-medium">(Local SQL)</span>
                        </div>
                    </foreignObject>
                </g>
            ) : (
                // PHASE 1: GHOST PC
                <g>
                    <rect x="450" y="340" width="250" height="120" rx="12" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" strokeDasharray="8,6" />
                    <text x="575" y="360" textAnchor="middle" className="text-[10px] fill-slate-500 font-bold uppercase tracking-wider">Planlanan Yatırım</text>
                    <foreignObject x="525" y="375" width="100" height="90">
                        <div className="flex flex-col items-center justify-center h-full opacity-60 grayscale">
                            <div className="p-3 rounded-xl mb-2 border border-slate-300 bg-slate-100">
                                <Server size={32} className="text-slate-500" />
                            </div>
                            <span className="text-[11px] text-center font-bold text-slate-600">Intel N100</span>
                            <span className="text-[9px] text-center text-slate-400 font-medium">(Henüz Alınmadı)</span>
                        </div>
                    </foreignObject>
                    <rect x="610" y="350" width="80" height="20" rx="4" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1" />
                    <text x="650" y="363" textAnchor="middle" className="text-[9px] fill-slate-500 font-bold">MEVCUT DEĞİL</text>
                </g>
            )}
        </g>

        {/* --- CONNECTIONS --- */}
        
        {/* Normal Mode: Laptop -> Cloud */}
        <g style={{ opacity: isNormal ? 1 : 0, transition: 'opacity 0.3s' }}>
            <path d="M 150 360 C 150 250, 290 250, 290 155" fill="none" stroke={activeColor} strokeWidth="2" markerEnd="url(#arrowhead-normal)" strokeDasharray="5,5" className={isNormal ? "animate-flow-normal" : ""} />
            <path d="M 270 360 C 270 250, 290 250, 290 155" fill="none" stroke={activeColor} strokeWidth="2" markerEnd="url(#arrowhead-normal)" strokeDasharray="5,5" className={isNormal ? "animate-flow-normal" : ""} />
        </g>

        {/* Backup Line (Only in Phase 2 when active) */}
        {hasPC && (
             <g style={{ opacity: isNormal ? 1 : 0, transition: 'opacity 0.3s' }}>
                <path d="M 400 155 C 400 250, 575 250, 575 340" fill="none" stroke="#10b981" strokeWidth="2" strokeDasharray="5,5" className={isNormal ? "animate-flow-normal opacity-50" : ""} />
                <rect x="500" y="225" width="80" height="20" rx="4" fill="white" stroke="#10b981" strokeWidth="1" />
                <text x="540" y="238" textAnchor="middle" className="text-[10px] fill-emerald-600 font-bold">Gece Yedeği</text>
             </g>
        )}

        {/* Disaster Mode Logic */}
        {!isNormal && (
            <g style={{ animation: 'fadeIn 0.5s' }}>
                {/* Cloud X Mark - Always shown in disaster */}
                 <circle cx="400" cy="95" r="30" fill="white" fillOpacity="0.8" />
                 <text x="400" y="115" textAnchor="middle" fontSize="60" className="fill-red-500 opacity-90 font-bold pointer-events-none">×</text>
                 <text x="400" y="140" textAnchor="middle" fontSize="12" className="fill-red-600 font-bold uppercase tracking-widest bg-white">Bağlantı Koptu</text>

                 {hasPC ? (
                     // PHASE 2: FAILOVER SUCCESS
                     <g>
                        <path d="M 150 405 L 450 405" fill="none" stroke={failoverColor} strokeWidth="3" markerEnd="url(#arrowhead-failover)" strokeDasharray="5,5" className="animate-flow-normal" />
                        <path d="M 270 405 L 450 405" fill="none" stroke={failoverColor} strokeWidth="3" markerEnd="url(#arrowhead-failover)" strokeDasharray="5,5" className="animate-flow-normal" />
                        <foreignObject x="300" y="360" width="120" height="40">
                             <div className="flex items-center justify-center gap-2 bg-orange-100 p-1 rounded-full border border-orange-200 shadow-sm">
                                 <CheckCircle2 size={16} className="text-orange-600" />
                                 <span className="text-[10px] font-bold text-orange-700">FAILOVER AKTİF</span>
                             </div>
                        </foreignObject>
                     </g>
                 ) : (
                     // PHASE 1: BROKEN LINK
                     <g>
                        <path d="M 150 405 L 430 405" fill="none" stroke={disasterColor} strokeWidth="2" strokeDasharray="2,5" />
                        <path d="M 270 405 L 430 405" fill="none" stroke={disasterColor} strokeWidth="2" strokeDasharray="2,5" />
                        <foreignObject x="420" y="380" width="50" height="50">
                            <div className="flex items-center justify-center h-full">
                                <div className="bg-white rounded-full p-1 shadow-sm">
                                    <AlertOctagon className="text-red-500 w-8 h-8" />
                                </div>
                            </div>
                        </foreignObject>
                        <text x="400" y="250" textAnchor="middle" fontSize="14" className="fill-red-600 font-bold bg-white" style={{textShadow: '0 0 10px white'}}>⚠️ OFİS SUNUCUSU BULUNAMADI! ÇALIŞMA DURDU.</text>
                     </g>
                 )}
            </g>
        )}

      </svg>
    </div>
  );
};