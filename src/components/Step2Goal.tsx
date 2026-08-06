import React from 'react';
import { BuyerType } from '../types';
import { CHILD_GOALS, ADULT_GOALS, OptionItem } from '../data/options';
import { ArrowRight, CheckCircle2, Edit3 } from 'lucide-react';
import { motion } from 'motion/react';

interface Step2Props {
  buyerType: BuyerType;
  primaryGoal: string;
  primaryGoalOther: string;
  onSelectGoal: (goal: string) => void;
  onChangeGoalOther: (text: string) => void;
  onNext: () => void;
}

export const Step2Goal: React.FC<Step2Props> = ({
  buyerType,
  primaryGoal,
  primaryGoalOther,
  onSelectGoal,
  onChangeGoalOther,
  onNext
}) => {
  const options: OptionItem[] = buyerType === 'Anak' ? CHILD_GOALS : ADULT_GOALS;

  const isOtherSelected = primaryGoal === 'Lain-lain';
  const canProceed = Boolean(
    primaryGoal && (!isOtherSelected || (isOtherSelected && primaryGoalOther.trim().length > 0))
  );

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
        <span className="inline-block px-3 py-1 bg-blue-100/80 text-blue-700 rounded-full text-xs font-semibold tracking-wide border border-blue-200">
          Langkah 2 {primaryGoal === 'Anak tak suka susu' ? 'daripada 4' : 'daripada 6'}
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight leading-snug">
          Apa tujuan utama anda?
        </h2>
        <p className="text-sm text-slate-600 max-w-sm mx-auto">
          {buyerType === 'Anak'
            ? 'Pilih situasi atau fokus utama untuk si manja anda.'
            : 'Pilih status atau tujuan kesihatan diri anda sekarang.'}
        </p>
      </div>

      {/* Goal Choices List */}
      <div className="grid grid-cols-1 gap-2.5 pt-1">
        {options.map((item) => {
          const isSelected = primaryGoal === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectGoal(item.id)}
              className={`text-left p-4 rounded-2xl border-2 transition-all duration-200 cursor-pointer flex items-center justify-between gap-3 group ${
                isSelected
                  ? 'bg-gradient-to-r from-blue-50/90 to-pink-50/90 border-blue-400 shadow-xs ring-2 ring-blue-100'
                  : 'bg-white border-slate-200 hover:border-blue-200 hover:bg-slate-50/60 shadow-2xs'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <span className="text-2xl shrink-0 p-2 rounded-xl bg-slate-50 group-hover:scale-110 transition-transform">
                  {item.icon}
                </span>
                <div>
                  <h3 className="font-bold text-slate-800 text-sm sm:text-base group-hover:text-blue-600 transition-colors">
                    {item.label}
                  </h3>
                  {item.description && (
                    <p className="text-xs text-slate-500 mt-0.5">{item.description}</p>
                  )}
                </div>
              </div>

              <div className="shrink-0">
                {isSelected ? (
                  <CheckCircle2 className="w-6 h-6 text-blue-600 fill-blue-100" />
                ) : (
                  <div className="w-5 h-5 rounded-full border-2 border-slate-200 group-hover:border-blue-300 transition-colors" />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* If "Lain-lain" is selected, show Text Input */}
      {isOtherSelected && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="p-4 bg-blue-50/80 border border-blue-200 rounded-2xl space-y-2"
        >
          <label className="block text-xs font-bold text-blue-900 flex items-center gap-1.5">
            <Edit3 className="w-3.5 h-3.5 text-blue-600" />
            Sila nyatakan tujuan utama anda dengan lebih lanjut:
          </label>
          <input
            type="text"
            value={primaryGoalOther}
            onChange={(e) => onChangeGoalOther(e.target.value)}
            placeholder="Contoh: Nak tambah berat badan / Masalah cepat lesu..."
            className="w-full px-4 py-3 bg-white border border-blue-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 placeholder-slate-400"
            autoFocus
          />
        </motion.div>
      )}

      {/* Next Button */}
      <div className="pt-2">
        <button
          type="button"
          disabled={!canProceed}
          onClick={onNext}
          className={`w-full py-4 px-6 rounded-2xl font-bold text-base flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer ${
            canProceed
              ? 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-blue-200 active:scale-[0.99]'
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
