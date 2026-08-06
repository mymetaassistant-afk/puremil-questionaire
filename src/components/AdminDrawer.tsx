import React, { useState, useEffect } from 'react';
import { LeadRecord } from '../types';
import { X, Download, FileSpreadsheet, Send, Search, CheckCircle2, MessageCircle, Copy, Check, ExternalLink, RefreshCw, Key, Code } from 'lucide-react';

interface AdminDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  leads: LeadRecord[];
  onRefreshLeads: () => void;
}

export const AdminDrawer: React.FC<AdminDrawerProps> = ({
  isOpen,
  onClose,
  leads,
  onRefreshLeads
}) => {
  const [activeTab, setActiveTab] = useState<'leads' | 'gsheet' | 'script'>('leads');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('Semua');
  const [webhookUrl, setWebhookUrl] = useState('');
  const [savingSettings, setSavingSettings] = useState(false);
  const [testResult, setTestResult] = useState<string | null>(null);
  const [copiedScript, setCopiedScript] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetch('/api/settings')
        .then((res) => res.json())
        .then((data) => {
          if (data.webhookUrl) setWebhookUrl(data.webhookUrl);
        })
        .catch((err) => console.error('Failed to load settings:', err));
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      (lead.CONTACT_NAME || '').toLowerCase().includes(search.toLowerCase()) ||
      (lead.CONTACT_PHONE || '').includes(search) ||
      (lead.LEAD_ID || '').toLowerCase().includes(search.toLowerCase()) ||
      (lead.PRIMARY_GOAL || '').toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === 'Semua' || lead.STATUS === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleSaveSettings = async () => {
    setSavingSettings(true);
    setTestResult(null);
    try {
      const res = await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ webhookUrl }),
      });
      const data = await res.json();
      if (data.success) {
        setTestResult('Pengaturan Webhook Google Sheet berjaya disimpan!');
      } else {
        setTestResult('Gagal menyimpan tetapan.');
      }
    } catch (err: any) {
      setTestResult('Ralat: ' + err.message);
    } finally {
      setSavingSettings(false);
    }
  };

  const handleTestWebhook = async () => {
    if (!webhookUrl) {
      setTestResult('Sila masukkan Webhook URL terlebih dahulu.');
      return;
    }
    setTestResult('Membuat ujian penghantaran ke Google Sheet...');
    try {
      const testData = {
        LEAD_ID: 'TEST-PM-9999',
        TIMESTAMP: new Date().toLocaleString('ms-MY'),
        BUYER_TYPE: 'Ujian Google Sheet',
        PRIMARY_GOAL: 'Ujian Sambungan Webhook Puremil',
        CHILD_AGE: '2 Tahun',
        ADULT_STATUS: '-',
        MILK_TYPE: 'Susu Formula',
        BRAND: 'Puremil',
        PREFERENCE_NOTE: 'Asli',
        MILK_REJECT: 'Tidak',
        PREVIOUS_TRY_NOTE: '-',
        NIGHT_FEED: '-',
        BOTTLES_PER_DAY: '-',
        OTHER_SYMPTOMS: 'Ujian Sambungan',
        ADULT_ISSUE_DETAIL: '-',
        CONTACT_NAME: 'Ujian Admin Puremil',
        CONTACT_PHONE: '0100000000',
        CONSENT_CONTACT: 'Ya',
        ACTION_TYPE: 'Ujian Sistem',
        NOTES: 'Ini adalah baris ujian dari Sistem Puremil',
        SOURCE: 'Puremil Admin Panel',
        STATUS: 'Baharu',
        BOT_REPLY_SENT: 'Tidak'
      };

      const res = await fetch(webhookUrl.trim(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(testData),
      });

      if (res.ok) {
        setTestResult('✅ Berjaya! Baris ujian telah dihantar ke Google Sheet anda.');
      } else {
        setTestResult(`⚠️ Ralat Webhook: HTTP ${res.status}`);
      }
    } catch (err: any) {
      setTestResult('❌ Gagal menghubungi Webhook: ' + err.message);
    }
  };

  const googleAppsScriptCode = `function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);

    // 1. Format Nombor Telefon (Suntik 60 di hadapan)
    var rawPhone = data.CONTACT_PHONE || data.phone || "";
    var formattedPhone = formatPhoneNumber(rawPhone);

    // 2. Senarai Tajuk Lajur (Sudah ditambah CHILD_NAME dan REF_CODE)
    var headers = [
      "LEAD_ID", "TIMESTAMP", "REF_CODE", "BUYER_TYPE", "PRIMARY_GOAL", "FLOW_ID", 
      "CHILD_NAME", "CHILD_AGE",
      "ADULT_STATUS", "MILK_TYPE", "BRAND", "PREFERENCE_NOTE", "MILK_REJECT",
      "PREVIOUS_TRY_NOTE", "NIGHT_FEED", "BOTTLES_PER_DAY", "OTHER_SYMPTOMS",
      "ADULT_ISSUE_DETAIL", "CONTACT_NAME", "CONTACT_PHONE", "CONSENT_CONTACT",
      "ACTION_TYPE", "NOTES", "SOURCE", "STATUS", "BOT_REPLY_SENT"
    ];

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(headers);
    }

    // Simpan ke Google Sheet (' di hadapan supaya Google Sheet tak padam '60')
    sheet.appendRow([
      data.LEAD_ID || "",
      data.TIMESTAMP || "",
      data.REF_CODE || data.ref || data.aff || "",
      data.BUYER_TYPE || "",
      data.PRIMARY_GOAL || "",
      data.FLOW_ID || "",
      data.CHILD_NAME || "",
      data.CHILD_AGE || "",
      data.ADULT_STATUS || "",
      data.MILK_TYPE || "",
      data.BRAND || "",
      data.PREFERENCE_NOTE || "",
      data.MILK_REJECT || "",
      data.PREVIOUS_TRY_NOTE || "",
      data.NIGHT_FEED || "",
      data.BOTTLES_PER_DAY || "",
      data.OTHER_SYMPTOMS || "",
      data.ADULT_ISSUE_DETAIL || "",
      data.CONTACT_NAME || "",
      "'" + formattedPhone,
      data.CONSENT_CONTACT || "",
      data.ACTION_TYPE || "",
      data.NOTES || "",
      data.SOURCE || "Puremil Web Questionnaire",
      data.STATUS || "New",
      data.BOT_REPLY_SENT || "No"
    ]);

    // 3. Majukan (Relay) data ke Cloudflare Worker supaya WhatsApp AI Bot terawat
    relayToCloudflareWorker(data, formattedPhone);

    return ContentService
      .createTextOutput(JSON.stringify({ result: "success" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: "error", error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Helper: Format nombor telefon ke format antarabangsa (601...)
function formatPhoneNumber(phone) {
  let clean = String(phone || '').replace(/\\D/g, '');
  if (clean.startsWith('0')) {
    clean = '60' + clean.substring(1);
  } else if (clean.startsWith('1')) {
    clean = '60' + clean;
  }
  return clean;
}

// Helper: Hantar data ke Cloudflare Worker Bot
function relayToCloudflareWorker(data, formattedPhone) {
  // Gantikan URL di bawah dengan URL Worker anda (cth: https://puremil-bot.xxx.workers.dev/outbound-webhook)
  var workerUrl = "HTTPS://URL_WORKER_CLOUDFLARE_ANDA/outbound-webhook"; 
  
  var payload = {
    phone: formattedPhone,
    nama: data.CONTACT_NAME || "",
    nama_anak: data.CHILD_NAME || "",
    umur_anak: data.CHILD_AGE || "",
    masalah: data.PRIMARY_GOAL || data.OTHER_SYMPTOMS || "isu pemakanan/kesihatan"
  };

  var options = {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  };

  try {
    UrlFetchApp.fetch(workerUrl, options);
  } catch (err) {
    Logger.log("Ralat Relay ke Worker: " + err.toString());
  }
}`;

  const copyScriptToClipboard = () => {
    navigator.clipboard.writeText(googleAppsScriptCode);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 2000);
  };

  const getWhatsAppLink = (lead: LeadRecord) => {
    let cleanPhone = (lead.CONTACT_PHONE || '').replace(/\D/g, '');
    if (cleanPhone.startsWith('0')) {
      cleanPhone = '60' + cleanPhone.substring(1);
    }
    if (!cleanPhone.startsWith('60')) {
      cleanPhone = '60' + cleanPhone;
    }

    const name = lead.CONTACT_NAME || 'Puan/Tuan';
    const goal = lead.PRIMARY_GOAL || 'susu Puremil';
    const symptoms = lead.OTHER_SYMPTOMS || 'tiada isu';

    const text = `Salam ${name}, saya perunding dari Puremil 😊. Terima kasih mengisi borang soal selidik kami untuk ${lead.BUYER_TYPE === 'Anak' ? 'si manja' : 'diri anda'} (${goal}). Mengenai perihal (${symptoms}), saya ingin kongsikan maklumat lanjut & pilihan susu Puremil yang paling sesuai. Boleh saya bantu?`;

    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex justify-end transition-opacity animate-in fade-in">
      <div className="w-full max-w-2xl bg-white h-full flex flex-col shadow-2xl overflow-hidden border-l border-slate-200">
        
        {/* Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-pink-500 text-white flex items-center justify-center font-bold text-xs">
              PM
            </div>
            <div>
              <h2 className="font-bold text-base leading-tight">Pengurus Lead & Google Sheet</h2>
              <p className="text-[11px] text-slate-400">Puremil Lead Capture & Automation System</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 bg-slate-50 px-4 text-xs font-bold">
          <button
            onClick={() => setActiveTab('leads')}
            className={`py-3 px-4 border-b-2 flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'leads'
                ? 'border-pink-500 text-pink-600 bg-white'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Senarai Lead ({leads.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('gsheet')}
            className={`py-3 px-4 border-b-2 flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'gsheet'
                ? 'border-pink-500 text-pink-600 bg-white'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Send className="w-4 h-4" />
            <span>Google Sheet Webhook</span>
          </button>

          <button
            onClick={() => setActiveTab('script')}
            className={`py-3 px-4 border-b-2 flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'script'
                ? 'border-pink-500 text-pink-600 bg-white'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Code className="w-4 h-4" />
            <span>Kod Apps Script</span>
          </button>
        </div>

        {/* TAB 1: LEADS LIST */}
        {activeTab === 'leads' && (
          <div className="flex-1 flex flex-col p-4 overflow-hidden space-y-3">
            {/* Action Bar */}
            <div className="flex flex-col sm:flex-row gap-2 justify-between items-center bg-slate-50 p-2.5 rounded-xl border border-slate-200">
              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-400" />
                <input
                  type="text"
                  placeholder="Cari nama, telefon, ID..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-pink-400 focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                <button
                  onClick={onRefreshLeads}
                  className="p-2 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg text-slate-600 transition-colors cursor-pointer"
                  title="Kemaskini Data"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>

                <a
                  href="/api/leads/export"
                  download="Puremil_Leads.csv"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg transition-colors shadow-2xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Eksport CSV (Google Sheet)</span>
                </a>
              </div>
            </div>

            {/* Leads Table / List */}
            <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
              {filteredLeads.length === 0 ? (
                <div className="text-center py-12 text-slate-400 space-y-2">
                  <FileSpreadsheet className="w-10 h-10 mx-auto opacity-40" />
                  <p className="text-sm font-semibold">Tiada rekod lead dijumpai.</p>
                  <p className="text-xs">Borang yang diisi oleh prospek akan muncul di sini.</p>
                </div>
              ) : (
                filteredLeads.map((lead) => (
                  <div
                    key={lead.LEAD_ID}
                    className="p-3.5 bg-white border border-slate-200 rounded-xl hover:border-pink-300 transition-all space-y-2 text-xs shadow-2xs"
                  >
                    <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-slate-900 text-sm">
                            {lead.CONTACT_NAME}
                          </span>
                          <span className="px-2 py-0.5 bg-pink-50 text-pink-700 border border-pink-200 font-bold rounded-md text-[10px]">
                            {lead.BUYER_TYPE}
                          </span>
                          {lead.REF_CODE && lead.REF_CODE !== '-' && (
                            <span className="px-2 py-0.5 bg-purple-50 text-purple-700 border border-purple-200 font-mono font-bold rounded-md text-[10px]" title="Kod Ejen / Rujukan">
                              Ref: {lead.REF_CODE}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 font-mono mt-0.5">
                          ID: {lead.LEAD_ID} • {lead.TIMESTAMP}
                        </p>
                      </div>

                      {/* WhatsApp Follow up Button */}
                      <a
                        href={getWhatsAppLink(lead)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-lg text-xs transition-all shadow-2xs cursor-pointer shrink-0"
                      >
                        <MessageCircle className="w-3.5 h-3.5 fill-white" />
                        <span>WhatsApp</span>
                      </a>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 text-slate-700 text-[11px]">
                      <div>
                        <span className="text-slate-400">Tujuan:</span>{' '}
                        <strong className="text-slate-900">{lead.PRIMARY_GOAL}</strong>
                      </div>
                      <div>
                        <span className="text-slate-400">Umur/Status:</span>{' '}
                        <strong className="text-slate-900">{lead.CHILD_AGE !== '-' ? lead.CHILD_AGE : lead.ADULT_STATUS}</strong>
                      </div>
                      {lead.CHILD_NAME && lead.CHILD_NAME !== '-' && (
                        <div className="col-span-2">
                          <span className="text-slate-400">Nama Anak:</span>{' '}
                          <strong className="text-slate-900">{lead.CHILD_NAME}</strong>
                        </div>
                      )}
                      <div>
                        <span className="text-slate-400">Susu Sekarang:</span>{' '}
                        <span>{lead.MILK_TYPE}</span>
                      </div>
                      <div>
                        <span className="text-slate-400">Isu/Simptom:</span>{' '}
                        <span className="font-semibold text-pink-700">{lead.OTHER_SYMPTOMS}</span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-slate-400">No. WhatsApp:</span>{' '}
                        <span className="font-mono font-bold text-slate-900">{lead.CONTACT_PHONE}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 2: GOOGLE SHEET WEBHOOK CONFIG */}
        {activeTab === 'gsheet' && (
          <div className="flex-1 p-5 overflow-y-auto space-y-4 text-xs">
            <div className="p-4 bg-pink-50 border border-pink-200 rounded-2xl space-y-2">
              <h3 className="font-bold text-pink-900 text-sm flex items-center gap-1.5">
                <Send className="w-4 h-4 text-pink-600" />
                Penyambung Automatik Google Sheet (Webhook)
              </h3>
              <p className="text-slate-700 leading-relaxed">
                Anda boleh memasukkan Webhook URL dari <strong>Google Apps Script</strong>, <strong>Make.com</strong>, atau <strong>Zapier/n8n</strong> di sini. Setiap kali customer tekan Hantar, data akan secara automatik masuk ke Google Sheet anda dalam masa real-time!
              </p>
            </div>

            <div className="space-y-2 bg-white p-4 border border-slate-200 rounded-2xl shadow-2xs">
              <label className="block font-bold text-slate-800 text-xs">
                Google Sheet Webhook URL:
              </label>
              <input
                type="url"
                value={webhookUrl}
                onChange={(e) => setWebhookUrl(e.target.value)}
                placeholder="https://script.google.com/macros/s/AKfycb.../exec"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl font-mono text-xs focus:ring-2 focus:ring-pink-400 focus:outline-none"
              />
              <p className="text-[11px] text-slate-500">
                Gunakan URL Apps Script yang dideploy sebagai Web App dengan access 'Anyone'.
              </p>

              <div className="flex gap-2 pt-2">
                <button
                  onClick={handleSaveSettings}
                  disabled={savingSettings}
                  className="px-4 py-2 bg-pink-600 hover:bg-pink-700 text-white font-bold rounded-xl transition-all cursor-pointer shadow-2xs"
                >
                  {savingSettings ? 'Menyimpan...' : 'Simpan Webhook URL'}
                </button>

                <button
                  onClick={handleTestWebhook}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-xl transition-all cursor-pointer"
                >
                  Uji Penghantaran Baris
                </button>
              </div>

              {testResult && (
                <div className="p-3 bg-slate-100 border border-slate-300 rounded-xl font-mono text-[11px] text-slate-800 mt-2">
                  {testResult}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: APPS SCRIPT CODE */}
        {activeTab === 'script' && (
          <div className="flex-1 p-5 overflow-y-auto space-y-4 text-xs">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-2xl space-y-2">
              <h3 className="font-bold text-blue-900 text-sm flex items-center gap-1.5">
                <Code className="w-4 h-4 text-blue-600" />
                Cara Setup Google Apps Script (1 Minit)
              </h3>
              <ol className="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li>Buka Google Sheet anda yang baru.</li>
                <li>Tekan menu <strong>Extensions &gt; Apps Script</strong>.</li>
                <li>Padam semua kod sedia ada dan tampal (paste) kod di bawah.</li>
                <li>Tekan <strong>Deploy &gt; New deployment</strong>.</li>
                <li>Pilih type <strong>Web app</strong>, tetapkan <em>Who has access</em> kepada <strong>Anyone</strong>.</li>
                <li>Tekan <strong>Deploy</strong> dan salin Web App URL masukkan ke tab Webhook.</li>
              </ol>
            </div>

            <div className="relative bg-slate-950 text-slate-100 p-4 rounded-2xl font-mono text-[11px] overflow-x-auto shadow-inner border border-slate-800">
              <button
                onClick={copyScriptToClipboard}
                className="absolute top-3 right-3 px-3 py-1.5 bg-pink-600 hover:bg-pink-700 text-white font-bold rounded-lg text-[11px] flex items-center gap-1 cursor-pointer transition-all"
              >
                {copiedScript ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-white" />
                    <span>Disalin!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Salin Kod</span>
                  </>
                )}
              </button>
              <pre className="pr-20 whitespace-pre">{googleAppsScriptCode}</pre>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="p-3 bg-slate-100 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
          <span>Jumlah Lead Disimpan: <strong>{leads.length}</strong></span>
          <button
            onClick={onClose}
            className="px-3 py-1 bg-white border border-slate-300 hover:bg-slate-200 font-bold text-slate-700 rounded-lg cursor-pointer"
          >
            Tutup
          </button>
        </div>

      </div>
    </div>
  );
};
