import React, { useState } from 'react';
import { QuestionnaireData } from '../types';
import { User, Phone, Heart, Send, ShieldCheck, Sparkles, AlertCircle, Baby } from 'lucide-react';
import { motion } from 'motion/react';

interface Step5Props {
  data: QuestionnaireData;
  onChange: (fields: Partial<QuestionnaireData>) => void;
  onSubmit: () => void;
  isSubmitting: boolean;
}

export const Step5Contact: React.FC<Step5Props> = ({
  data,
  onChange,
  onSubmit,
  isSubmitting
}) => {
  const [errorMsg, setErrorMsg] = useState('');

  const isValidPhone = (phone: string) => {
    const cleaned = phone.replace(/\D/g, '');
    return cleaned.length >= 9 && cleaned.length <= 13;
  };

  const handleSubmitAttempt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!data.CONTACT_NAME || data.CONTACT_NAME.trim().length < 2) {
      setErrorMsg('Sila isikan nama anda.');
      return;
    }
    if (!data.CONTACT_PHONE || !isValidPhone(data.CONTACT_PHONE)) {
      setErrorMsg('Sila isikan nombor WhatsApp / telefon yang sah (contoh: 0123456789).');
      return;
    }
    const hasAge = (data.CHILD_AGE && data.CHILD_AGE.trim()) || (data.CHILD_AGE_MONTHS && data.CHILD_AGE_MONTHS.trim());
    if (data.BUYER_TYPE === 'Anak' && !hasAge) {
      setErrorMsg('Sila isikan umur anak (tahun atau bulan).');
      return;
    }
    setErrorMsg('');
    onSubmit();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Question Header */}
      <div className="text-center space-y-2">
        <span className="inline-block px-3 py-1 bg-pink-100/80 text-pink-700 rounded-full text-xs font-semibold tracking-wide border border-pink-200">
          Langkah Akhir ({data.BUYER_TYPE === 'Diri sendiri' ? '4 daripada 4' : data.PRIMARY_GOAL === 'Anak tak suka susu' ? '4 daripada 4' : '6 daripada 6'})
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight leading-snug">
          Maklumat Untuk Dihubungi
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto">
          Sila isikan nombor WhatsApp anda supaya perunding Puremil kami boleh berhubung secara manual.
        </p>
      </div>

      {/* Friendly Reassurance Box */}
      <div className="p-4 bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 border border-pink-200/80 rounded-2xl shadow-2xs space-y-2">
        <div className="flex items-center gap-2 text-pink-700 font-bold text-xs uppercase tracking-wider">
          <Sparkles className="w-4 h-4 text-pink-500" />
          <span>Komitmen Puremil</span>
        </div>
        <p className="text-xs text-slate-700 leading-relaxed">
          Kami akan menyemak profil anda dan contact secara peribadi melalui WhatsApp dalam masa <strong>24 jam</strong>.
        </p>
      </div>

      {/* Form Fields */}
      <form onSubmit={handleSubmitAttempt} className="space-y-4">
        {/* Nama Anda */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-slate-800 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-pink-500" />
              Nama Anda <span className="text-pink-500">*</span>
            </span>
          </label>
          <input
            type="text"
            required
            value={data.CONTACT_NAME}
            onChange={(e) => {
              setErrorMsg('');
              onChange({ CONTACT_NAME: e.target.value });
            }}
            placeholder="Contoh: Puan Maria / Encik Ahmad"
            className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-pink-400 focus:border-pink-400 focus:outline-none text-slate-800 placeholder-slate-400 shadow-2xs"
          />
        </div>

        {/* No Telefon WhatsApp */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-slate-800 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-blue-600" />
              Nombor Telefon WhatsApp <span className="text-pink-500">*</span>
            </span>
            <span className="text-[10px] font-normal text-slate-500">Guna format 0123456789</span>
          </label>
          <input
            type="tel"
            required
            value={data.CONTACT_PHONE}
            onChange={(e) => {
              setErrorMsg('');
              onChange({ CONTACT_PHONE: e.target.value });
            }}
            placeholder="0123456789 atau 0198765432"
            className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-400 focus:border-blue-400 focus:outline-none text-slate-800 placeholder-slate-400 shadow-2xs font-medium"
          />
        </div>

        {/* Fields for Child Flow */}
        {data.BUYER_TYPE === 'Anak' && (
          <>
            {/* Umur Anak */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-800 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Baby className="w-3.5 h-3.5 text-pink-500" />
                  Umur Anak <span className="text-pink-500">*</span>
                </span>
              </label>

              <div className="space-y-2">
                {/* Tahun */}
                <div className="flex items-center gap-2.5">
                  <input
                    type="text"
                    value={data.CHILD_AGE || ''}
                    onChange={(e) => {
                      setErrorMsg('');
                      onChange({ CHILD_AGE: e.target.value });
                    }}
                    placeholder="Isikan umur"
                    className="flex-1 px-4 py-3 bg-white border border-slate-300 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-pink-400 focus:border-pink-400 focus:outline-none text-slate-800 placeholder-slate-400 shadow-2xs"
                  />
                  <span className="text-sm font-bold text-slate-700 shrink-0 w-12">tahun</span>
                </div>

                {/* Bulan */}
                <div className="flex items-center gap-2.5">
                  <input
                    type="text"
                    value={data.CHILD_AGE_MONTHS || ''}
                    onChange={(e) => {
                      setErrorMsg('');
                      onChange({ CHILD_AGE_MONTHS: e.target.value });
                    }}
                    placeholder="Isikan umur"
                    className="flex-1 px-4 py-3 bg-white border border-slate-300 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-pink-400 focus:border-pink-400 focus:outline-none text-slate-800 placeholder-slate-400 shadow-2xs"
                  />
                  <span className="text-sm font-bold text-slate-700 shrink-0 w-12">bulan</span>
                </div>
              </div>
            </div>

            {/* Nama Anak (Optional) */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-pink-400" />
                Nama Anak / Si Manja <span className="text-[10px] font-normal text-slate-500">(Pilihan/Optional)</span>
              </label>
              <input
                type="text"
                value={data.CHILD_NAME}
                onChange={(e) => onChange({ CHILD_NAME: e.target.value })}
                placeholder="Contoh: Rayyan / Aisyah"
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-pink-300 focus:outline-none text-slate-800 placeholder-slate-400"
              />
            </div>
          </>
        )}

        {/* Catatan Tambahan (Optional) */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-slate-800">
            Soalan atau Catatan Tambahan <span className="text-[10px] font-normal text-slate-500">(Pilihan)</span>
          </label>
          <textarea
            rows={2}
            value={data.NOTES}
            onChange={(e) => onChange({ NOTES: e.target.value })}
            placeholder="Nyatakan jika ada sebarang kemusykilan khas..."
            className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-pink-300 focus:outline-none text-slate-800 placeholder-slate-400"
          />
        </div>

        {/* Error message */}
        {errorMsg && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Consent Checkbox */}
        <div className="pt-1 flex items-start gap-2.5">
          <input
            type="checkbox"
            id="consent"
            checked={data.CONSENT_CONTACT}
            onChange={(e) => onChange({ CONSENT_CONTACT: e.target.checked })}
            className="mt-0.5 w-4 h-4 text-pink-600 rounded border-slate-300 focus:ring-pink-500"
          />
          <label htmlFor="consent" className="text-xs text-slate-600 leading-tight cursor-pointer">
            Saya bersetuju untuk dihubungi oleh perunding Puremil melalui WhatsApp mengenai analisis maklum balas ini.
          </label>
        </div>

        {/* Submit Button */}
        <div className="pt-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 px-6 rounded-2xl font-bold text-base flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer bg-gradient-to-r from-pink-500 via-pink-600 to-blue-600 hover:from-pink-600 hover:to-blue-700 text-white shadow-pink-200 active:scale-[0.99] disabled:opacity-75 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Sila Tunggu, Menghantar Maklumat...
              </span>
            ) : (
              <>
                <span>Hantar Maklumat Saya</span>
                <Send className="w-5 h-5" />
              </>
            )}
          </button>
        </div>

        {/* Security badge */}
        <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 pt-1">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>Data anda disimpan selamat & dihantar terus ke Google Sheet Puremil.</span>
        </div>
      </form>
    </motion.div>
  );
};
