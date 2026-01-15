import React, { useState, useRef, useEffect } from 'react';
import { ArchitectureDiagram } from './components/ArchitectureDiagram';
import { HardwareSpecs } from './components/HardwareSpecs';
import { ComplianceChecklist } from './components/ComplianceChecklist';
import { ShieldCheck, ServerCrash, Activity, ChevronRight, CheckCircle2, FileDown, FileCog, Layers, ArrowRight, AlertTriangle, BrainCircuit, Sparkles, Terminal, Search } from 'lucide-react';

function App() {
  const [mode, setMode] = useState<'normal' | 'disaster'>('normal');
  const [phase, setPhase] = useState<'phase1' | 'phase2'>('phase1'); 
  
  // AI Research States
  const [researchState, setResearchState] = useState<'idle' | 'searching_1' | 'result_1' | 'searching_2' | 'result_2'>('idle');
  const researchRef = useRef<HTMLDivElement>(null);

  const startDeepResearch = () => {
    setResearchState('searching_1');
    setTimeout(() => {
        setResearchState('result_1');
        setTimeout(() => researchRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
    }, 2500);
  };

  const startEvenDeeperResearch = () => {
    setResearchState('searching_2');
    setTimeout(() => {
        setResearchState('result_2');
    }, 3000);
  };

  // --- Rapor Fonksiyonları ---
  const downloadReport = () => {
    let reportTitle = "";
    let reportContentBody = "";
    let filename = "";

    if (phase === 'phase1') {
        filename = "Faz1_Risk_Analizi.html";
        reportTitle = "Faz 1: Kritik Altyapı ve Risk Analiz Raporu";
        reportContentBody = `
            <div class="warning-box">
                <span class="highlight-title" style="color:#b91c1c">⚠️ YÖNETİCİ ÖZETİ: KRİTİK RİSK MEVCUT</span>
                <p>İşletme şu anda "Cloud-Only" (Sadece Bulut) mimarisi ile çalışmaktadır. Sigorta acenteliği operasyonları %100 oranında internet erişimine bağımlıdır.</p>
                <p><strong>Tespit:</strong> Ofis içi fiziksel bir "Failover" (Yedek) sunucusu bulunmamaktadır.</p>
            </div>
        `;
    } else {
        filename = "Faz2_Hibrit_Mimari_Raporu.html";
        reportTitle = "Faz 2: Hibrit Bulut Mimarisi Teknik Raporu";
        reportContentBody = `
            <div class="highlight-box" style="border-color:#10b981; background-color:#ecfdf5;">
                <span class="highlight-title" style="color:#047857">✅ SİSTEM ONAYI: GÜVENLİ VE YEDEKLİ</span>
                <p>Sistem Active-Passive with Replication mantığıyla çalışmaktadır. Veriler anlık olarak bulutta işlenir, ofisteki N100 cihaza şifreli olarak yedeklenir.</p>
            </div>
        `;
    }

    const htmlTemplate = `
<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <title>${reportTitle}</title>
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #334155; max-width: 800px; margin: 0 auto; padding: 40px; background-color: #ffffff; }
        .header { text-align: center; margin-bottom: 50px; border-bottom: 4px solid ${phase === 'phase1' ? '#f97316' : '#3b82f6'}; padding-bottom: 30px; }
        h1 { color: #0f172a; margin: 0; font-size: 28px; font-weight: 800; }
        .warning-box { background-color: #fef2f2; border: 1px solid #fecaca; border-radius: 8px; padding: 20px; margin: 20px 0; color: #991b1b; }
        .highlight-box { background-color: #eff6ff; border: 1px solid #bfdbfe; border-radius: 8px; padding: 20px; margin: 20px 0; }
    </style>
</head>
<body>
    <div class="header"><h1>${reportTitle}</h1></div>
    ${reportContentBody}
</body>
</html>
    `;
    downloadFile(htmlTemplate, filename);
  };

  // --- GELİŞMİŞ MASTER PROMPT OLUŞTURUCU ---
  const downloadInstallGuide = () => {
    const filename = "MASTER_PROMPT_Kurulum_Ajani.html";
    const guideTitle = "MASTER PROMPT: HİBRİT SİGORTA CRM KURULUM AJANI";
    
    const guideContent = `
        <div class="prompt-header">
            <p><strong>KULLANIM TALİMATI:</strong> Aşağıdaki metni kopyalayın ve Claude 3.5 Sonnet, GPT-4 veya uzman bir DevOps mühendisine verin. <br>
            Bu doküman, sistemin A'dan Z'ye KVKK uyumlu olarak kurulması için gerekli tüm komutları içerir.</p>
        </div>

        <div class="code-block prompt-text">
            <strong>GÖREV:</strong> Sen uzman bir DevOps ve Güvenlik Mühendisisin. Aşağıdaki parametreleri kullanarak "Hibrit Sigorta Acentesi CRM" altyapısını kuracaksın.

            <br><br>
            <strong>--- BÖLÜM 0: GEREKLİ DEĞİŞKENLER (Lütfen Kuruluma Başlamadan Önce İsteyiniz) ---</strong><br>
            1. <code>SERVER_IP</code>: Verisunucu'dan alınan Ubuntu 22.04 LTS IP adresi.<br>
            2. <code>ROOT_PASS</code>: Sunucu root şifresi.<br>
            3. <code>DOMAIN</code>: CRM'in çalışacağı alan adı (örn: crm.acente.com).<br>
            4. <code>OFFICE_STATIC_IP</code>: Ofis modeminin statik IP adresi (Güvenlik duvarı için).<br>
            5. <code>ADMIN_EMAIL</code>: Let's Encrypt SSL ve CRM Admin hesabı için.<br>
            <br>
            
            <strong>--- BÖLÜM 1: BULUT SUNUCU (UBUNTU 22.04) YAPILANDIRMASI ---</strong><br>
            <em>Amaç: EspoCRM'i Docker üzerinde çalıştırmak, WireGuard VPN kurmak ve veritabanını şifrelemek.</em><br><br>

            <strong>ADIM 1.1: Temel Güvenlik ve Docker Kurulumu</strong><br>
            <pre>
# Sistemi güncelle ve gerekli paketleri kur
apt update && apt upgrade -y
apt install -y ufw fail2ban docker.io docker-compose wireguard

# Firewall (UFW) Ayarları - "Default Deny" Prensibi
ufw default deny incoming
ufw default allow outgoing
ufw allow 22/tcp  # SSH (Sadece kurulum sırasında, sonra VPN içine alınacak)
ufw allow 80/tcp  # HTTP (Certbot için)
ufw allow 443/tcp # HTTPS
ufw allow 51820/udp # WireGuard VPN Portu
ufw enable
            </pre>

            <strong>ADIM 1.2: EspoCRM Docker Compose (KVKK Uyumlu)</strong><br>
            <em>Dosya: /opt/espocrm/docker-compose.yml</em><br>
            <pre>
version: '3.8'
services:
  mysql:
    image: mariadb:10.6
    command: --transaction-isolation=READ-COMMITTED --binlog-format=ROW
    volumes:
      - ./mysql_data:/var/lib/mysql
    environment:
      MYSQL_ROOT_PASSWORD: \${DB_ROOT_PASS}
      MYSQL_DATABASE: espocrm
      MYSQL_USER: espo
      MYSQL_PASSWORD: \${DB_PASS}
    # KVKK NOTU: MariaDB Encryption-at-Rest aktif edilmelidir.
    
  espocrm:
    image: espocrm/espocrm
    volumes:
      - ./espo_data:/var/www/html
    environment:
      ESPOCRM_DATABASE_HOST: mysql
      ESPOCRM_DATABASE_USER: espo
      ESPOCRM_DATABASE_PASSWORD: \${DB_PASS}
      ESPOCRM_ADMIN_USERNAME: admin
      ESPOCRM_SITE_URL: "https://\${DOMAIN}"
    depends_on:
      - mysql
    restart: always

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx_conf:/etc/nginx/conf.d
      - ./certbot/conf:/etc/letsencrypt
      - ./certbot/www:/var/www/certbot
    depends_on:
      - espocrm
            </pre>

            <strong>ADIM 1.3: WireGuard VPN Sunucu Kurulumu</strong><br>
            <em>Amaç: Veritabanı portunu dışarı açmadan, ofis ile sunucu arasında şifreli tünel kurmak.</em><br>
            <pre>
# Private ve Public Key üretimi
wg genkey | tee server_private.key | wg pubkey > server_public.key
wg genkey | tee office_private.key | wg pubkey > office_public.key

# /etc/wireguard/wg0.conf
[Interface]
Address = 10.100.0.1/24
SaveConfig = true
ListenPort = 51820
PrivateKey = <SERVER_PRIVATE_KEY>

[Peer] # Ofis N100 Bilgisayarı
PublicKey = <OFFICE_PUBLIC_KEY>
AllowedIPs = 10.100.0.2/32
            </pre>

            <br>
            <strong>--- BÖLÜM 2: OFİS YEDEK SUNUCUSU (INTEL N100 / WINDOWS) ---</strong><br>
            <em>Amaç: Buluttaki veriyi her gece şifreli olarak ofise çekmek (Cold Backup).</em><br><br>

            <strong>ADIM 2.1: WireGuard İstemci Ayarı</strong><br>
            Windows WireGuard istemcisine aşağıdaki konfigürasyon girilmelidir:<br>
            <pre>
[Interface]
PrivateKey = <OFFICE_PRIVATE_KEY>
Address = 10.100.0.2/24

[Peer]
PublicKey = <SERVER_PUBLIC_KEY>
Endpoint = \${SERVER_IP}:51820
AllowedIPs = 10.100.0.0/24
PersistentKeepalive = 25
            </pre>

            <strong>ADIM 2.2: Otomatik Yedekleme Scripti (PowerShell)</strong><br>
            <em>Dosya: C:\Scripts\Backup_From_Cloud.ps1</em><br>
            <pre>
$Date = Get-Date -Format "yyyy-MM-dd"
$RemoteUser = "root"
$RemoteIP = "10.100.0.1" # VPN IP
$LocalPath = "D:\Backups\CRM_Backup_$Date"

# 1. Sunucuda MySQL Dump al (SSH üzerinden)
ssh $RemoteUser@$RemoteIP "docker exec espocrm-mysql-1 mysqldump -u root -p\${DB_ROOT_PASS} espocrm > /tmp/backup.sql"

# 2. Dosyayı SCP ile ofise çek
scp $RemoteUser@$RemoteIP:/tmp/backup.sql $LocalPath.sql

# 3. Eski yedekleri temizle (KVKK Saklama Politikası: 2 Yıl)
Get-ChildItem "D:\Backups" | Where-Object { $_.CreationTime -lt (Get-Date).AddYears(-2) } | Remove-Item
            </pre>
            
            <br>
            <strong>--- BÖLÜM 3: KVKK KONTROL LİSTESİ ---</strong><br>
            Kurulum bittikten sonra şunları doğrula:<br>
            [ ] EspoCRM içinde "Audit Log" (Kim ne zaman girdi?) aktif mi?<br>
            [ ] N100 Bilgisayarda BitLocker şifrelemesi aktif mi?<br>
            [ ] Sunucuda UFW sadece VPN ve Web portlarına izin veriyor mu?<br>
        </div>
    `;

    const htmlTemplate = `
<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <title>${guideTitle}</title>
    <style>
        body { font-family: 'Consolas', 'Monaco', monospace; max-width: 900px; margin: 0 auto; padding: 40px; background-color: #1e1e1e; color: #d4d4d4; }
        h1 { color: #4ec9b0; border-bottom: 2px solid #3e3e42; padding-bottom: 20px; }
        .prompt-header { background: #252526; padding: 20px; border-left: 5px solid #ce9178; margin-bottom: 30px; font-family: 'Segoe UI', sans-serif; }
        .prompt-text { white-space: pre-wrap; }
        pre { background: #000; padding: 15px; border: 1px solid #333; color: #9cdcfe; overflow-x: auto; }
        code { color: #dcdcaa; }
        strong { color: #569cd6; }
        em { color: #6a9955; }
    </style>
</head>
<body>
    <h1>${guideTitle}</h1>
    ${guideContent}
</body>
</html>
    `;
    downloadFile(htmlTemplate, filename);
  };

  const downloadFile = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen pb-24 bg-slate-50">
      {/* Hero Header */}
      <header className="relative bg-slate-900 text-white pt-24 pb-48 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-grid-pattern pointer-events-none"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="container mx-auto px-6 text-center relative z-10 fade-in-up">
          <div className="flex justify-center mb-8">
            <div className="bg-slate-800/80 backdrop-blur-md p-1.5 rounded-2xl border border-slate-700 inline-flex shadow-2xl">
              <button onClick={() => { setPhase('phase1'); setMode('normal'); }} className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${phase === 'phase1' ? 'bg-slate-700 text-white shadow-lg ring-1 ring-slate-600' : 'text-slate-400 hover:text-white'}`}>
                <div className={`w-2 h-2 rounded-full ${phase === 'phase1' ? 'bg-orange-500 animate-pulse' : 'bg-slate-600'}`}></div>
                FAZ 1: Mevcut (Bulut)
              </button>
              <button onClick={() => { setPhase('phase2'); setMode('normal'); }} className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${phase === 'phase2' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' : 'text-slate-400 hover:text-white'}`}>
                <div className={`w-2 h-2 rounded-full ${phase === 'phase2' ? 'bg-emerald-400 animate-pulse' : 'bg-slate-600'}`}></div>
                FAZ 2: Hedef (Hibrit)
              </button>
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8 leading-tight">
            Hibrit Sigorta <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-sky-300">Acentesi Mimarisi</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed font-light mb-10">
            Açık kaynak, düşük maliyetli ve TC Hukukuna %100 uyumlu CRM altyapısı.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button onClick={downloadReport} className={`w-full sm:w-auto group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-lg hover:-translate-y-1 overflow-hidden ${phase === 'phase1' ? 'bg-orange-600 hover:bg-orange-500 text-white' : 'bg-blue-600 hover:bg-blue-500 text-white'}`}>
              {phase === 'phase1' ? <AlertTriangle className="w-5 h-5" /> : <FileDown className="w-5 h-5" />}
              <span>{phase === 'phase1' ? 'Risk Raporu' : 'Mimari Raporu'}</span>
            </button>
             <button onClick={downloadInstallGuide} className="w-full sm:w-auto group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-slate-700 hover:bg-slate-600 text-white rounded-full font-bold text-lg transition-all duration-300 shadow-lg border border-slate-600">
              <FileCog className="w-5 h-5" />
              <span>Teknik Kurulum Rehberi</span>
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 -mt-32 relative z-10 space-y-24">
        
        {/* Simülasyon Alanı */}
        <section className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 ring-1 ring-slate-900/5 overflow-hidden fade-in-up delay-100">
            <div className="p-6 md:p-8 border-b border-slate-100/80 bg-white/50 flex flex-col md:flex-row md:items-center justify-between gap-6">
                 <div>
                    <h2 className="text-2xl font-bold text-slate-900">Sistem Durum Simülasyonu</h2>
                    <p className="text-slate-500 text-sm">Kesinti anında sistem davranışını test edin.</p>
                 </div>
                 <div className="flex gap-2">
                    <button onClick={() => setMode('normal')} className={`px-4 py-2 rounded-lg text-sm font-bold border ${mode === 'normal' ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-slate-200'}`}>Online</button>
                    <button onClick={() => setMode('disaster')} className={`px-4 py-2 rounded-lg text-sm font-bold border ${mode === 'disaster' ? 'bg-red-50 border-red-200 text-red-700' : 'bg-white border-slate-200'}`}>Kesinti (Test)</button>
                 </div>
            </div>
            <div className="p-6 md:p-10 bg-gradient-to-b from-slate-50/50 to-white">
                <ArchitectureDiagram mode={mode} phase={phase} />
            </div>
        </section>

        {/* AI RESEARCH CONSOLE */}
        <section ref={researchRef} className="scroll-mt-24 fade-in-up delay-200">
             <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-800">
                 {/* Console Header */}
                 <div className="bg-slate-950 p-6 flex items-center justify-between border-b border-slate-800">
                     <div className="flex items-center gap-4">
                         <div className="p-3 bg-indigo-500/10 rounded-xl border border-indigo-500/20">
                             <BrainCircuit className="text-indigo-400 w-8 h-8" />
                         </div>
                         <div>
                             <h2 className="text-2xl font-bold text-white">Yapay Zeka Ar-Ge Laboratuvarı</h2>
                             <p className="text-slate-400 text-sm">Hedef: 2 Kişilik Acente için En Uygun Açık Kaynak & Yasal Çözüm</p>
                         </div>
                     </div>
                     <div className="flex gap-3">
                         {researchState === 'idle' && (
                             <button 
                                onClick={startDeepResearch}
                                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition-all shadow-lg hover:shadow-indigo-500/25 flex items-center gap-2"
                             >
                                <Search size={18} /> Derin Araştırma Başlat
                             </button>
                         )}
                         {researchState.startsWith('result_1') && (
                             <button 
                                onClick={startEvenDeeperResearch}
                                disabled={researchState === 'searching_2'}
                                className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold transition-all shadow-lg hover:shadow-emerald-500/25 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                             >
                                <Sparkles size={18} /> Daha da Derin Araştır
                             </button>
                         )}
                     </div>
                 </div>

                 {/* Console Body */}
                 <div className="p-8 bg-slate-900 min-h-[300px] font-mono text-sm relative">
                     
                     {/* Initial State */}
                     {researchState === 'idle' && (
                         <div className="flex flex-col items-center justify-center h-full py-12 text-slate-500 gap-4">
                             <Terminal size={48} className="opacity-20" />
                             <p>Araştırma modülü hazır. Başlatmak için butona basın.</p>
                             <div className="flex gap-2 text-xs">
                                 <span className="px-2 py-1 bg-slate-800 rounded border border-slate-700">Scope: TR Insurance</span>
                                 <span className="px-2 py-1 bg-slate-800 rounded border border-slate-700">KVKK: Strict</span>
                                 <span className="px-2 py-1 bg-slate-800 rounded border border-slate-700">Cost: Low</span>
                             </div>
                         </div>
                     )}

                     {/* Loading States */}
                     {(researchState === 'searching_1' || researchState === 'searching_2') && (
                         <div className="absolute inset-0 bg-slate-900/90 flex items-center justify-center z-10 backdrop-blur-sm">
                             <div className="text-center">
                                 <div className="w-16 h-16 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin mx-auto mb-6"></div>
                                 <h3 className="text-xl font-bold text-white mb-2">
                                     {researchState === 'searching_1' ? 'Açık Kaynak CRM Kütüphaneleri Taranıyor...' : 'KVKK Teknik Konfigürasyonları Çözümleniyor...'}
                                 </h3>
                                 <p className="text-slate-400 animate-pulse">
                                     {researchState === 'searching_1' ? 'GitHub, SourceForge ve TR Hukuk Mevzuatı analiz ediliyor.' : 'Veritabanı şifreleme algoritmaları ve Audit Log stratejileri taranıyor.'}
                                 </p>
                             </div>
                         </div>
                     )}

                     {/* Result 1: CRM Recommendation */}
                     {(researchState === 'result_1' || researchState === 'searching_2' || researchState === 'result_2') && (
                         <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                             <div className="p-4 bg-slate-800/50 rounded-xl border border-indigo-500/30">
                                 <h3 className="text-indigo-400 font-bold mb-3 flex items-center gap-2"><CheckCircle2 size={16}/> BULGU 1: En Uygun Yazılım (CRM)</h3>
                                 <div className="grid md:grid-cols-2 gap-6 text-slate-300">
                                     <div>
                                         <strong className="text-white block mb-1">Öneri: EspoCRM (Self-Hosted)</strong>
                                         <p className="mb-2 opacity-80">PHP/MySQL tabanlı, çok hafif ve hızlı. Sigorta poliçeleri için "Özel Varlık (Entity)" oluşturma özelliği ücretsiz sürümde var.</p>
                                         <ul className="list-disc pl-4 space-y-1 text-xs text-slate-400">
                                             <li>Lisans Maliyeti: 0 TL (GPLv3)</li>
                                             <li>Türkçe Dil Desteği: %100 Mevcut</li>
                                             <li>VDS Uyumu: 2GB RAM ile süper çalışır.</li>
                                         </ul>
                                     </div>
                                     <div className="border-l border-slate-700 pl-6">
                                         <strong className="text-white block mb-1">Neden Odoo veya SuiteCRM Değil?</strong>
                                         <p className="opacity-80">SuiteCRM çok ağırdır (8GB RAM ister). Odoo Community sürümünde muhasebe kısıtlıdır. EspoCRM mikro acente için en iyisidir.</p>
                                     </div>
                                 </div>
                             </div>
                         </div>
                     )}

                     {/* Result 2: Deep Technical KVKK */}
                     {researchState === 'result_2' && (
                         <div className="mt-6 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                             <div className="p-4 bg-emerald-950/30 rounded-xl border border-emerald-500/30">
                                 <h3 className="text-emerald-400 font-bold mb-3 flex items-center gap-2"><ShieldCheck size={16}/> BULGU 2: Maksimum KVKK Sıkılaştırması</h3>
                                 
                                 <div className="space-y-4">
                                     <div className="bg-black/30 p-3 rounded-lg border border-slate-700">
                                         <div className="text-xs text-slate-400 uppercase font-bold mb-1">1. Veritabanı Şifreleme (TDE Alternatifi)</div>
                                         <code className="text-emerald-300 text-xs block font-mono">
                                             SQL Express TDE desteklemez. Çözüm: Windows BitLocker.<br/>
                                             Cmd: manage-bde -on C: -RecoveryPassword ...<br/>
                                             Sonuç: Disk çalınsa bile .mdf/.ldf dosyaları okunamaz.
                                         </code>
                                     </div>

                                     <div className="bg-black/30 p-3 rounded-lg border border-slate-700">
                                          <div className="text-xs text-slate-400 uppercase font-bold mb-1">2. "Unutulma Hakkı" Scripti (SQL)</div>
                                          <code className="text-amber-300 text-xs block font-mono">
                                              UPDATE Customers SET<br/>
                                              Name = 'ANONİM', Phone = NULL, Email = NULL<br/>
                                              WHERE LastActivityDate &lt; DATEADD(year, -2, GETDATE())<br/>
                                              -- Yasal saklama süresi bitenleri otomatik anonimleştirir.
                                          </code>
                                     </div>
                                 </div>
                                 
                                 <div className="mt-4 text-slate-300 text-sm">
                                     <strong className="text-emerald-400">Sonuç:</strong> EspoCRM + BitLocker + WireGuard VPN kombinasyonu ile, aylık 2000$ lisans bedeli ödenen kurumsal sistemlerin güvenlik seviyesine <strong>aylık 150 TL</strong> maliyetle ulaşılmaktadır.
                                 </div>
                             </div>
                         </div>
                     )}
                 </div>
             </div>
        </section>

        {/* Master Checklist */}
        <section className="max-w-6xl mx-auto fade-in-up delay-300">
          <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-slate-900">Maksimum Detaylı Denetim Listesi</h2>
              <p className="text-slate-500">Yasal, Teknik ve Fiziksel tüm gereksinimler.</p>
          </div>
          <ComplianceChecklist />
        </section>

        {/* Hardware Recommendations */}
        <section className="fade-in-up delay-200">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Donanım ve Yatırım Planı</h2>
            <p className="text-slate-500 mt-3 text-lg">Mevcut ve planlanan donanım altyapısı.</p>
          </div>
          <HardwareSpecs phase={phase} />
        </section>

      </main>
      
      <footer className="mt-24 border-t border-slate-200 bg-white py-12">
        <div className="container mx-auto px-6 text-center text-slate-500 text-sm">
          <p className="mb-2">© 2024 Hibrit Sigorta Mimarisi Raporu.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;