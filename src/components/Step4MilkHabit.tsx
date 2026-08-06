import React from 'react';
import { QuestionnaireData } from '../types';
import { MILK_TYPES, MILK_FREQUENCY_OPTIONS } from '../data/options';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface Step4Props {
  data: QuestionnaireData;
  onChange: (fields: Partial<QuestionnaireData>) => void;
  onNext: () => void;
}

export const Step4MilkHabit: React.FC<Step4Props> = ({ data, onChange, onNext }) => {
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

  const currentFrequency = data.BOTTLES_PER_DAY || '3x sehari';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Header Banner */}
      <div className="text-center space-y-1.5">
        <span className="inline-block px-3 py-1 bg-pink-100/80 text-pink-700 rounded-full text-xs font-semibold tracking-wide border border-pink-200">
          Langkah 4 daripada 6
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight leading-snug">
          Maklumat Susu & Kekerapan Minum
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto">
          Kongsi jenis susu, jenama, dan kekerapan pengambilan harian si manja anda.
        </p>
      </div>

      <div className="space-y-5">
        {/* Question 1: Jenis Susu Sekarang */}
        <div className="space-y-2">
          <label className="block text-sm font-bold text-slate-800">
            Jenis susu yang sedang diminum sekarang:
            <span className="text-xs font-normal text-slate-500 block">
              (Boleh pilih lebih daripada satu jika campur)
            </span>
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {MILK_TYPES.map((type) => {
              const isSelected = selectedMilkTypes.includes(type.id);
              return (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => handleToggleMilkType(type.id)}
                  className={`p-3.5 rounded-xl border text-left text-xs font-semibold transition-all flex items-center justify-between cursor-pointer ${
                    isSelected
                      ? 'bg-blue-50 border-blue-400 text-blue-900 shadow-2xs ring-1 ring-blue-200 font-bold'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-blue-200'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-lg">{type.icon}</span>
                    <span>{type.label}</span>
                  </div>
                  {isSelected && (
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {selectedMilkTypes.includes('Lain-lain') && (
            <input
              type="text"
              value={data.MILK_TYPE_OTHER || ''}
              onChange={(e) => onChange({ MILK_TYPE_OTHER: e.target.value })}
              placeholder="Nyatakan jenis/campuran susu..."
              className="w-full px-3.5 py-2.5 mt-2 bg-white border border-blue-300 rounded-xl text-xs focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          )}
        </div>

        {/* Question 2: Jenama Susu (Optional) */}
        <div className="space-y-1.5 pt-1">
          <label className="block text-sm font-bold text-slate-800">
            Jenama susu yang diminum sekarang:
            <span className="text-xs font-normal text-slate-500 ml-1">
              (Pilihan / Optional)
            </span>
          </label>
          <input
            type="text"
            value={data.BRAND || ''}
            onChange={(e) => onChange({ BRAND: e.target.value })}
            placeholder="Contoh: Pediasure, Fernleaf, Dutch Lady, Lactogrow..."
            className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-pink-400 focus:outline-none text-slate-800"
          />
        </div>

        {/* Question 3: Kekerapan Minum Susu Sehari */}
        <div className="space-y-2 pt-1">
          <label className="block text-sm font-bold text-slate-800">
            Kekerapan minum susu sehari:
          </label>
          <div className="grid grid-cols-2 gap-2">
            {MILK_FREQUENCY_OPTIONS.map((freq) => {
              const isSelected = currentFrequency === freq.id;
              return (
                <button
                  key={freq.id}
                  type="button"
                  onClick={() => onChange({ BOTTLES_PER_DAY: freq.id })}
                  className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all flex items-center justify-between cursor-pointer ${
                    isSelected
                      ? 'bg-pink-500 text-white border-pink-500 shadow-xs'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-pink-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-base">{freq.icon}</span>
                    <span>{freq.label}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {currentFrequency === 'Lain-lain' && (
            <input
              type="text"
              value={data.BOTTLES_PER_DAY_CUSTOM || ''}
              onChange={(e) => onChange({ BOTTLES_PER_DAY_CUSTOM: e.target.value })}
              placeholder="Nyatakan berapa anggaran botol/cawan sehari..."
              className="w-full px-3.5 py-2.5 mt-2 bg-white border border-pink-300 rounded-xl text-xs focus:ring-2 focus:ring-pink-400 focus:outline-none"
            />
          )}
        </div>
      </div>

      {/* Next Button */}
      <div className="pt-2">
        <button
          type="button"
          onClick={onNext}
          className="w-full py-4 px-6 rounded-2xl font-bold text-base flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white shadow-pink-200 active:scale-[0.99]"
        >
          <span>Seterusnya</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </motion.div>
  );
};
