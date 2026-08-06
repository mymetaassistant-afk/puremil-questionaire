import React from 'react';
import { SYMPTOMS_OPTIONS } from '../data/options';
import { QuestionnaireData } from '../types';
import { ArrowRight, Check, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface Step4Props {
  data: QuestionnaireData;
  onChange: (fields: Partial<QuestionnaireData>) => void;
  onNext: () => void;
}

export const Step4Symptoms: React.FC<Step4Props> = ({ data, onChange, onNext }) => {
  const selectedSymptoms = data.OTHER_SYMPTOMS || [];

  const handleToggleSymptom = (id: string) => {
    if (id === 'Tiada') {
      onChange({ OTHER_SYMPTOMS: ['Tiada'] });
      return;
    }

    let updated = selectedSymptoms.filter((item) => item !== 'Tiada');
    if (updated.includes(id)) {
      updated = updated.filter((item) => item !== id);
    } else {
      updated.push(id);
    }

    if (updated.length === 0) {
      updated = ['Tiada'];
    }

    onChange({ OTHER_SYMPTOMS: updated });
  };

  const isNoneSelected = selectedSymptoms.includes('Tiada');

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="text-center space-y-2">
        <span className="inline-block px-3 py-1 bg-pink-100/80 text-pink-700 rounded-full text-xs font-semibold tracking-wide border border-pink-200">
          Langkah {data.PRIMARY_GOAL === 'Anak tak suka susu' ? '3 daripada 4' : '5 daripada 6'}
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight leading-snug">
          Adakah mengalami sebarang isu kesihatan berikut?
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto">
          Boleh pilih lebih daripada satu isu jika berkenaan (Susu Puremil mesra perut & bebas gula).
        </p>
      </div>

      {/* Grid of multi-select symptoms */}
      <div className="grid grid-cols-2 gap-2.5 pt-1">
        {SYMPTOMS_OPTIONS.map((sym) => {
          const isSelected = selectedSymptoms.includes(sym.id);
          const isTiada = sym.id === 'Tiada';

          return (
            <button
              key={sym.id}
              type="button"
              onClick={() => handleToggleSymptom(sym.id)}
              className={`p-3.5 rounded-2xl border-2 text-left transition-all duration-200 flex flex-col justify-between cursor-pointer group ${
                isTiada
                  ? isSelected
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-900 ring-2 ring-emerald-200 col-span-2'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-emerald-300 col-span-2'
                  : isSelected
                  ? 'bg-pink-50/90 border-pink-400 text-pink-950 ring-2 ring-pink-200 shadow-xs'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-pink-200 hover:bg-slate-50/50'
              }`}
            >
              <div className="flex items-center justify-between w-full mb-1">
                <span className="text-2xl group-hover:scale-110 transition-transform">
                  {sym.icon}
                </span>
                <div
                  className={`w-5 h-5 rounded-md flex items-center justify-center border text-white transition-colors ${
                    isSelected
                      ? isTiada
                        ? 'bg-emerald-600 border-emerald-600'
                        : 'bg-pink-500 border-pink-500'
                      : 'border-slate-300 bg-white'
                  }`}
                >
                  {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
              </div>

              <div>
                <h3 className="font-bold text-xs sm:text-sm">{sym.label}</h3>
                {sym.description && (
                  <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">{sym.description}</p>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Items Summary Badge */}
      <div className="p-3 bg-blue-50/80 border border-blue-200 rounded-xl flex items-center gap-2.5 text-xs text-blue-900">
        <AlertCircle className="w-4 h-4 text-blue-600 shrink-0" />
        <span>
          Pilihan dipilih ({selectedSymptoms.length}):{' '}
          <strong className="text-blue-950 font-bold">{selectedSymptoms.join(', ')}</strong>
        </span>
      </div>

      {/* Next Button */}
      <div className="pt-2">
        <button
          type="button"
          onClick={onNext}
          className="w-full py-4 px-6 rounded-2xl font-bold text-base flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white shadow-pink-200 active:scale-[0.99]"
        >
          <span>Seterusnya (Langkah Akhir)</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </motion.div>
  );
};
