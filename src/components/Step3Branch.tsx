import React from 'react';
import { BuyerType, QuestionnaireData } from '../types';
import {
  MILK_TYPES,
  FLAVOR_PREFERENCES,
  ADULT_STATUS_OPTIONS,
  ADULT_ISSUES,
  EATING_GROWTH_OPTIONS
} from '../data/options';
import { ArrowRight, CheckCircle2, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface Step3Props {
  data: QuestionnaireData;
  onChange: (fields: Partial<QuestionnaireData>) => void;
  onNext: () => void;
}

export const Step3Branch: React.FC<Step3Props> = ({ data, onChange, onNext }) => {
  const isChild = data.BUYER_TYPE === 'Anak';
  const goal = data.PRIMARY_GOAL;

  const selectedMilkTypes: string[] = Array.isArray(data.MILK_TYPE)
    ? data.MILK_TYPE
    : data.MILK_TYPE ? [data.MILK_TYPE] : ['Susu formula'];

  const handleToggleMilkType = (id: string) => {
    let updated = [...selectedMilkTypes];
    if (updated.includes(id)) {
      if (updated.length > 1) {
        updated = updated.filter((item) => item !== id);
      }
    } else {
      updated.push(id);
    }
    onChange({ MILK_TYPE: updated });
  };

  const selectedGrowthIssues: string[] = Array.isArray(data.EATING_GROWTH_ISSUES)
    ? data.EATING_GROWTH_ISSUES
    : data.EATING_GROWTH_ISSUES ? [data.EATING_GROWTH_ISSUES] : [];

  const handleToggleGrowthIssue = (id: string) => {
    let updated = [...selectedGrowthIssues];
    if (updated.includes(id)) {
      updated = updated.filter((item) => item !== id);
    } else {
      updated.push(id);
    }
    onChange({ EATING_GROWTH_ISSUES: updated });
  };

  // Determine branch mode:
  // '3A' = Anak isu pemakanan / pertumbuhan
  // '3B' = Anak tak suka susu / suka susu berperisa
  // '3C' = First time / wean-off
  // '3D' = Dewasa
  let branchType: '3A' | '3B' | '3C' | '3D' = '3A';

  if (!isChild) {
    branchType = '3D';
  } else if (
    goal === 'Anak tak suka susu / suka susu berperisa' ||
    goal === 'Anak tak suka susu' ||
    goal === 'Anak suka susu berperisa'
  ) {
    branchType = '3B';
  } else if (
    goal === 'Ibu bapa kali pertama nak beli susu' ||
    goal === 'Nak wean-off (bercerai susu)'
  ) {
    branchType = '3C';
  } else {
    branchType = '3A';
  }

  // Validation rules for Step 3:
  const canProceed = (() => {
    if (branchType === '3D') {
      return Boolean(data.ADULT_STATUS);
    }
    return true;
  })();

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Step Banner Header */}
      <div className="text-center space-y-1.5">
        <span className="inline-block px-3 py-1 bg-pink-100/80 text-pink-700 rounded-full text-xs font-semibold tracking-wide border border-pink-200">
          Langkah {branchType === '3D' ? '2 daripada 4' : '3 daripada 6'}
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight leading-snug">
          {isChild ? 'Maklumat Pemakanan & Susu' : 'Profil Kesihatan Dewasa'}
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto">
          Bantu kami memahami keperluan sebenar untuk cadangan perisa & formula Puremil yang sesuai.
        </p>
      </div>

      {/* BRANCH 3A: ANAK ISU PEMAKANAN / PERTUMBUHAN */}
      {branchType === '3A' && (
        <div className="space-y-5">
          {/* Question: Isu Pemakanan & Tumbesaran (Multi-select) */}
          <div className="space-y-2">
            <label className="block text-sm font-bold text-slate-800">
              Pilih isu pemakanan / pertumbuhan yang dialami anak:
              <span className="text-xs font-normal text-slate-500 block">
                (Boleh pilih lebih daripada satu)
              </span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {EATING_GROWTH_OPTIONS.map((item) => {
                const isSelected = selectedGrowthIssues.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleToggleGrowthIssue(item.id)}
                    className={`p-3.5 rounded-xl border text-left text-xs font-semibold transition-all flex items-center justify-between cursor-pointer ${
                      isSelected
                        ? 'bg-pink-50 border-pink-400 text-pink-900 shadow-2xs ring-1 ring-pink-300 font-bold'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-pink-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-lg">{item.icon}</span>
                      <div>
                        <p className="font-bold text-slate-800">{item.label}</p>
                        {item.description && (
                          <p className="text-[11px] text-slate-500 font-normal">{item.description}</p>
                        )}
                      </div>
                    </div>
                    {isSelected && (
                      <CheckCircle2 className="w-4 h-4 text-pink-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* BRANCH 3B: ANAK MASALAH SUSU / MAKAN */}
      {branchType === '3B' && (
        <div className="space-y-5">
          {/* Pernah reject susu? */}
          <div className="space-y-2">
            <label className="block text-sm font-bold text-slate-800">
              Pernah bagi susu lain tapi anak reject / tak nak minum?
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              {['Ya, kerap reject', 'Tidak / Jarang'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => onChange({ MILK_REJECT: opt })}
                  className={`p-3 rounded-xl border text-xs font-bold transition-all text-center cursor-pointer ${
                    data.MILK_REJECT === opt
                      ? 'bg-pink-50 border-pink-400 text-pink-700 ring-1 ring-pink-300'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Perisa Kegemaran / Pilihan */}
          <div className="space-y-2 pt-1">
            <label className="block text-sm font-bold text-slate-800">
              Jika anak suka perisa tertentu, perisa apa yang dia paling suka?
            </label>
            <div className="grid grid-cols-1 gap-2">
              {FLAVOR_PREFERENCES.map((flav) => (
                <button
                  key={flav.id}
                  type="button"
                  onClick={() => onChange({ PREFERENCE_NOTE: flav.id })}
                  className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all flex items-center justify-between cursor-pointer ${
                    data.PREFERENCE_NOTE === flav.id
                      ? 'bg-pink-50 border-pink-400 text-pink-800'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-pink-200'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-lg">{flav.icon}</span>
                    <span>{flav.label}</span>
                  </span>
                  {data.PREFERENCE_NOTE === flav.id && (
                    <CheckCircle2 className="w-4 h-4 text-pink-500" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Jenama susu sekarang (optional) */}
          <div className="space-y-1.5 pt-1">
            <label className="block text-xs font-bold text-slate-700">
              Jenama / perisa susu yang diminum sekarang (optional):
            </label>
            <input
              type="text"
              value={data.BRAND || ''}
              onChange={(e) => onChange({ BRAND: e.target.value })}
              placeholder="Contoh: Dutch Lady Coklat, Pediasure, Fernleaf..."
              className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-pink-400 focus:outline-none"
            />
          </div>
        </div>
      )}

      {/* BRANCH 3C: ANAK FIRST-TIME BUYER / WEAN-OFF */}
      {branchType === '3C' && (
        <div className="space-y-5">
          {/* Dah pernah bagi susu lain? */}
          <div className="space-y-2">
            <label className="block text-sm font-bold text-slate-800">
              Dah pernah cuba bagi susu tepung / formula lain sebelum ini?
            </label>
            <div className="grid grid-cols-1 gap-2">
              {[
                { id: 'Belum pernah, baru nak cuba', label: 'Belum pernah, ini kali pertama nak cuba' },
                { id: 'Pernah cuba susu tepung lain', label: 'Pernah cuba jenama lain sebelum ini' },
                { id: 'Susu badan sahaja setakat ini', label: 'Hanya susu badan sahaja setakat ini' }
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChange({ PREVIOUS_TRY_NOTE: opt.id })}
                  className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer ${
                    data.PREVIOUS_TRY_NOTE === opt.id
                      ? 'bg-blue-50 border-blue-400 text-blue-900 font-bold'
                      : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Optional detail */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700">
              Jenama & perisa yang pernah diberi (jika ada):
            </label>
            <input
              type="text"
              value={data.BRAND || ''}
              onChange={(e) => onChange({ BRAND: e.target.value })}
              placeholder="Contoh: Similac / Lactogrow / Susu kotak..."
              className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>
        </div>
      )}

      {/* BRANCH 3D: DEWASA / DIRI SENDIRI */}
      {branchType === '3D' && (
        <div className="space-y-5">
          {/* Status Sekarang */}
          <div className="space-y-2">
            <label className="block text-sm font-bold text-slate-800">
              Status diri anda sekarang: <span className="text-pink-500">*</span>
            </label>
            <div className="grid grid-cols-1 gap-2">
              {ADULT_STATUS_OPTIONS.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => onChange({ ADULT_STATUS: st.id })}
                  className={`p-3.5 rounded-xl border text-left text-xs font-semibold transition-all flex items-center justify-between cursor-pointer ${
                    data.ADULT_STATUS === st.id
                      ? 'bg-pink-50 border-pink-400 text-pink-900 font-bold shadow-2xs'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-pink-200'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="text-lg">{st.icon}</span>
                    <span>{st.label}</span>
                  </span>
                  {data.ADULT_STATUS === st.id && (
                    <CheckCircle2 className="w-4 h-4 text-pink-600" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Next Button */}
      <div className="pt-2">
        <button
          type="button"
          disabled={!canProceed}
          onClick={onNext}
          className={`w-full py-4 px-6 rounded-2xl font-bold text-base flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer ${
            canProceed
              ? 'bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white shadow-pink-200 active:scale-[0.99]'
              : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
          }`}
        >
          <span>Seterusnya</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </motion.div>
  );
};
