import React, { useState } from 'react';
import { ChecklistItem, ChecklistCategory } from '../types';
import { Lock, Server, Building, Code2, AlertCircle, CheckCircle2 } from 'lucide-react';

const masterChecklist: ChecklistItem[] = [
  // --- 1. HUKUK & KVKK ---
  {
    id: 'l1',
    category: 'legal',
    title: 'VERBİS Durum Analizi',
    description: 'Yıllık bilanço ve çalışan sayısı (2 kişi) limitinin altındasınız. VERBİS kaydı zorunlu olmayabilir ANCAK KVKK uyumluluğu (Aydınlatma Metni, Saklama Politikası) ZORUNLUDUR.',
    critical: true
  },
  {
    id: 'l2',
    category: 'legal',
    title: 'Aydınlatma Metinleri',
    description: 'Müşteriye poliçe keserken "Açık Rıza Beyanı" ve "Aydınlatma Metni" dijital veya fiziki olarak onaylatılmalı.',
    critical: true
  },
  {
    id: 'l3',
    category: 'legal',
    title: 'Veri İşleyen Sözleşmesi',
    description: 'Verisunucu.net (Hosting firması) ile aranızda KVKK uyumlu "Veri İşleyen - Veri Sorumlusu" ek protokolü imzalanmalı.',
    critical: false
  },
  {
    id: 'l4',
    category: 'legal',
    title: 'ETBİS Kaydı',
    description: 'Eğer kendi web siteniz üzerinden satış/tahsilat yapacaksanız ETBİS kaydı yapılmalı. Sadece CRM kullanacaksanız gerekmez.',
    critical: false
  },
  
  // --- 2. SUNUCU GÜVENLİĞİ (VDS) ---
  {
    id: 's1',
    category: 'server',
    title: 'Türkiye Lokasyon Zorunluluğu',
    description: 'Kişisel veriler (TCKN, Adres, Sağlık) yurt dışına çıkarılamaz. Sunucu fiziksel olarak Türkiye sınırlarında olmalı.',
    critical: true
  },
  {
    id: 's2',
    category: 'server',
    title: 'Firewall (Güvenlik Duvarı)',
    description: 'Windows Firewall üzerinde "Default Deny" politikası uygulanmalı. Sadece VPN (UDP 51820) portu dünyaya açık olmalı. RDP ve SQL kapatılmalı.',
    critical: true
  },
  {
    id: 's3',
    category: 'server',
    title: 'Disk Şifreleme (BitLocker)',
    description: 'Sanal sunucu diski (VHDX) BitLocker ile şifrelenmeli. Hosting firması diski kopyalasa bile verilere erişememeli.',
    critical: true
  },
  {
    id: 's4',
    category: 'server',
    title: 'Otomatik Güncellemeler',
    description: 'Windows Server 2022 güvenlik yamaları otomatik yüklenmeye ayarlanmalı.',
    critical: false
  },

  // --- 3. OFİS & İSTEMCİ (PC) ---
  {
    id: 'o1',
    category: 'office',
    title: 'Yerel Disk Şifreleme',
    description: 'Ofisteki Intel N100 sunucu ve Laptopların diskleri BitLocker ile şifrelenmeli. Hırsızlık durumunda veri sızıntısı önlenir.',
    critical: true
  },
  {
    id: 'o2',
    category: 'office',
    title: 'Temiz Masa Prensibi',
    description: 'Ekranlarda müşteri bilgisi varken PC başından kalkılmamalı. Otomatik ekran kilidi (3 dk) aktif edilmeli.',
    critical: false
  },
  {
    id: 'o3',
    category: 'office',
    title: 'Lisanslı Antivirüs',
    description: 'Ücretsiz Windows Defender yeterlidir ancak "Kurcalamaya Karşı Koruma" özelliği mutlaka açılmalıdır.',
    critical: false
  },

  // --- 4. YAZILIM & CRM ---
  {
    id: 'sw1',
    category: 'software',
    title: 'Loglama (Audit Trails)',
    description: 'CRM yazılımında (Örn: EspoCRM) "Kim, Hangi Kaydı, Ne Zaman Görüntüledi?" logları aktif edilmeli ve 2 yıl saklanmalı.',
    critical: true
  },
  {
    id: 'sw2',
    category: 'software',
    title: 'Güçlü Parola & 2FA',
    description: 'Yönetici ve Personel hesaplarında 2 Aşamalı Doğrulama (Google Authenticator) zorunlu tutulmalı.',
    critical: true
  },
  {
    id: 'sw3',
    category: 'software',
    title: 'Yedekleme Stratejisi',
    description: '3-2-1 Kuralı: 3 kopya veri, 2 farklı medya (Bulut + USB Disk), 1 ofis dışı saklama.',
    critical: true
  }
];

export const ComplianceChecklist: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ChecklistCategory>('legal');

  const filteredItems = masterChecklist.filter(item => item.category === activeTab);

  const tabs: { id: ChecklistCategory; label: string; icon: React.ReactNode }[] = [
    { id: 'legal', label: 'Hukuk & KVKK', icon: <Building size={18} /> },
    { id: 'server', label: 'Sunucu (VDS)', icon: <Server size={18} /> },
    { id: 'office', label: 'Ofis Donanım', icon: <Lock size={18} /> },
    { id: 'software', label: 'CRM Yazılım', icon: <Code2 size={18} /> },
  ];

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden flex flex-col md:flex-row h-auto md:h-[600px]">
      
      {/* Sidebar / Tabs */}
      <div className="w-full md:w-1/4 bg-slate-50 border-r border-slate-200 p-4">
        <h3 className="text-xl font-bold text-slate-900 mb-6 px-4 pt-4">Tam Denetim Listesi</h3>
        <div className="space-y-2">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === tab.id 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' 
                  : 'text-slate-600 hover:bg-white hover:shadow-sm'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
        <div className="mt-8 px-4">
           <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 text-emerald-800 text-xs leading-relaxed">
              <strong className="block mb-1 text-emerald-900">Hedef:</strong>
              Bu liste, 2 kişilik bir acentenin denetimden %100 başarıyla geçmesi için hazırlanmıştır.
           </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 p-8 overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            {tabs.find(t => t.id === activeTab)?.icon}
            {tabs.find(t => t.id === activeTab)?.label} Gereksinimleri
          </h2>
          <span className="text-xs font-bold bg-slate-100 text-slate-500 px-3 py-1 rounded-full">
            {filteredItems.length} Madde
          </span>
        </div>

        <div className="grid gap-4">
          {filteredItems.map((item) => (
            <div key={item.id} className={`p-5 rounded-xl border transition-all hover:shadow-md ${
                item.critical ? 'bg-red-50/50 border-red-100' : 'bg-white border-slate-100'
            }`}>
              <div className="flex items-start gap-4">
                <div className={`mt-1 shrink-0 ${item.critical ? 'text-red-500' : 'text-blue-500'}`}>
                   {item.critical ? <AlertCircle size={20} /> : <CheckCircle2 size={20} />}
                </div>
                <div>
                   <h4 className={`text-base font-bold ${item.critical ? 'text-red-900' : 'text-slate-900'}`}>
                     {item.title}
                     {item.critical && <span className="ml-2 text-[10px] uppercase bg-red-100 text-red-700 px-2 py-0.5 rounded border border-red-200">Kritik Zorunluluk</span>}
                   </h4>
                   <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                     {item.description}
                   </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};