import React from 'react';
import { QuestionnaireData } from '../types';
import { PUREMIL_INFO } from '../data/options';
import { ShoppingBag, Globe, MessageCircle, HeartHandshake, Check, RefreshCw, Copy, ExternalLink, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface Step6Props {
  data: QuestionnaireData;
  leadId: string;
  onReset: () => void;
}

export const Step6ThankYou: React.FC<Step6Props> = ({ data, leadId, onReset }) => {
  const [copied, setCopied] = React.useState(false);

  const rawRef = data.REF_CODE || (typeof window !== 'undefined' ? (localStorage.getItem('puremil_ref_code') || '') : '');
  const cleanRef = rawRef && rawRef !== '-' ? rawRef.trim() : '';

  const landingPageUrl = cleanRef
    ? `https://susupuremil.com/khas/?ref=${encodeURIComponent(cleanRef)}`
    : 'https://susupuremil.com/khas/';

  const whatsappMessage = cleanRef
    ? `Salam Puremil, saya nak tanya berkenaan susu Puremil. [REF: ${cleanRef}]`
    : `Salam Puremil, saya nak tanya berkenaan susu Puremil.`;

  const whatsappUrl = `https://wa.me/601162978696?text=${encodeURIComponent(whatsappMessage)}`;

  const handleCopyLeadId = () => {
    if (leadId) {
      navigator.clipboard.writeText(leadId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-6 text-center"
    >
      {/* Animated Check / Heart Badge */}
      <div className="relative inline-flex items-center justify-center">
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-pink-400 via-pink-500 to-blue-400 p-0.5 shadow-xl animate-pulse">
          <div className="w-full h-full bg-white rounded-[22px] flex items-center justify-center">
            <HeartHandshake className="w-10 h-10 text-pink-500" />
          </div>
        </div>
        <span className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-md border-2 border-white">
          <Check className="w-4 h-4 stroke-[3]" />
        </span>
      </div>

      {/* Main Thank You Message */}
      <div className="space-y-2">
        <span className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold border border-emerald-200">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
          Maklum Balas Berjaya Dihantar
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight">
          Terima kasih, {data.CONTACT_NAME || 'Ibu & Ayah'}!
        </h2>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-sm mx-auto font-medium">
          Maklum balas anda telah diterima. Pasukan kami akan menghubungi anda melalui WhatsApp dalam masa <strong className="text-pink-600 font-extrabold">24 jam</strong> ya.
        </p>
      </div>

      {/* Lead ID Box */}
      {leadId && (
        <div className="inline-flex items-center justify-center gap-2 bg-slate-100/90 border border-slate-200 px-3.5 py-1.5 rounded-full text-xs text-slate-600">
          <span>No. Rujukan: <strong className="text-slate-800 font-mono">{leadId}</strong></span>
          <button
            onClick={handleCopyLeadId}
            className="p-1 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
            title="Salin No. Rujukan"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-500" />}
          </button>
        </div>
      )}

      {/* Response Summary Card */}
      <div className="bg-white border border-pink-100 rounded-2xl p-4 text-left space-y-2 text-xs shadow-xs">
        <h3 className="font-bold text-slate-800 text-xs border-b border-slate-100 pb-1.5 flex items-center justify-between">
          <span>Ringkasan Maklumat Borang:</span>
          <span className="text-[10px] text-pink-600 font-semibold">{data.BUYER_TYPE}</span>
        </h3>
        <div className="grid grid-cols-2 gap-2 text-slate-600">
          <div>
            <span className="text-slate-400 block text-[10px]">TUJUAN UTAMA:</span>
            <span className="font-semibold text-slate-800">{data.PRIMARY_GOAL}</span>
          </div>
          {data.BUYER_TYPE === 'Anak' ? (
            <div>
              <span className="text-slate-400 block text-[10px]">UMUR ANAK:</span>
              <span className="font-semibold text-slate-800">{data.CHILD_AGE || '-'}</span>
            </div>
          ) : (
            <div>
              <span className="text-slate-400 block text-[10px]">STATUS DEWASA:</span>
              <span className="font-semibold text-slate-800">{data.ADULT_STATUS || '-'}</span>
            </div>
          )}
          <div className="col-span-2">
            <span className="text-slate-400 block text-[10px]">ISU / SIMPTOM:</span>
            <span className="font-semibold text-slate-800">{data.OTHER_SYMPTOMS?.join(', ') || 'Tiada'}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px]">NO. WHATSAPP:</span>
            <span className="font-mono font-bold text-slate-800">{data.CONTACT_PHONE}</span>
          </div>
        </div>
      </div>

      {/* ACTION BUTTONS */}
      <div className="space-y-3 pt-2">
        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
          Pilihan Tindakan Tambahan:
        </p>

        {/* Button 1 (Pink): Info lengkap Puremil */}
        <a
          href={landingPageUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3.5 px-5 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white font-bold rounded-2xl flex items-center justify-between shadow-md shadow-pink-100 transition-all active:scale-[0.99] group text-sm"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
              <Globe className="w-4 h-4 text-white" />
            </div>
            <span className="text-left">Info lengkap Puremil</span>
          </div>
          <ExternalLink className="w-4 h-4 opacity-80 group-hover:translate-x-0.5 transition-transform" />
        </a>

        {/* Button 2 (Green): Nak tanya di WhatsApp */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3.5 px-5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-2xl flex items-center justify-between shadow-md shadow-emerald-100 transition-all active:scale-[0.99] group text-sm"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
              <MessageCircle className="w-4 h-4 text-white fill-white" />
            </div>
            <span className="text-left">Nak tanya di WhatsApp</span>
          </div>
          <ExternalLink className="w-4 h-4 opacity-80 group-hover:translate-x-0.5 transition-transform" />
        </a>
      </div>

      {/* Button to Fill New Form */}
      <div className="pt-3">
        <button
          onClick={onReset}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors py-2 px-3 rounded-lg hover:bg-slate-100 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Isi Borang Soal Selidik Baru</span>
        </button>
      </div>
    </motion.div>
  );
};
