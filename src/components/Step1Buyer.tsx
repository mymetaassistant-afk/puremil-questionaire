import React from 'react';
import { BuyerType } from '../types';
import { BUYER_TYPES } from '../data/options';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface Step1Props {
  selectedBuyer: BuyerType;
  onSelect: (buyer: BuyerType) => void;
  onNext: () => void;
}

export const Step1Buyer: React.FC<Step1Props> = ({
  selectedBuyer,
  onSelect,
  onNext
}) => {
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
          Langkah 1 {selectedBuyer === 'Diri sendiri' ? 'daripada 3' : 'daripada 6'}
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight leading-snug">
          Siapa yang akan minum Puremil?
        </h2>
        <p className="text-sm text-slate-600 max-w-sm mx-auto">
          Jawab beberapa soalan ringkas supaya kami dapat memahami keperluan anda.
        </p>
      </div>

      {/* Choice Buttons Grid */}
      <div className="grid grid-cols-1 gap-3.5 pt-2">
        {BUYER_TYPES.map((type) => {
          const isSelected = selectedBuyer === type.id;
          return (
            <button
              key={type.id}
              type="button"
              onClick={() => {
                onSelect(type.id as BuyerType);
              }}
              className={`relative text-left p-5 rounded-3xl border-2 transition-all duration-200 cursor-pointer flex items-center justify-between gap-4 group ${
                isSelected
                  ? 'bg-gradient-to-r from-pink-50/90 to-blue-50/90 border-pink-400 shadow-md ring-2 ring-pink-200/60'
                  : 'bg-white border-slate-200 hover:border-pink-200 hover:bg-slate-50/60 shadow-xs'
              }`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0 transition-transform group-hover:scale-105 ${
                    isSelected ? 'bg-white shadow-xs ring-2 ring-pink-300' : 'bg-pink-50'
                  }`}
                >
                  {type.icon}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <h3 className="font-bold text-slate-800 text-lg group-hover:text-pink-600 transition-colors">
                      {type.label}
                    </h3>
                    {type.badge && (
                      <span className="text-[10px] font-bold px-2 py-0.5 bg-pink-100 text-pink-700 rounded-full border border-pink-200">
                        {type.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {type.description}
                  </p>
                </div>
              </div>

              {/* Selection Indicator */}
              <div className="shrink-0">
                {isSelected ? (
                  <CheckCircle2 className="w-7 h-7 text-pink-500 fill-pink-100" />
                ) : (
                  <div className="w-6 h-6 rounded-full border-2 border-slate-200 group-hover:border-pink-300 transition-colors" />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Next Button */}
      <div className="pt-4">
        <button
          type="button"
          disabled={!selectedBuyer}
          onClick={onNext}
          className={`w-full py-4 px-6 rounded-2xl font-bold text-base flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer ${
            selectedBuyer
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
