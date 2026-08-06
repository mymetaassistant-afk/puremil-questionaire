import React from 'react';
import { QuestionnaireData } from '../types';
import { ADULT_ISSUES } from '../data/options';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface StepAdultIssuesProps {
  data: QuestionnaireData;
  onChange: (fields: Partial<QuestionnaireData>) => void;
  onNext: () => void;
}

export const StepAdultIssues: React.FC<StepAdultIssuesProps> = ({
  data,
  onChange,
  onNext
}) => {
  const currentIssue = data.ADULT_ISSUE_DETAIL || 'Tiada';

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
          Langkah 3 daripada 4
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight leading-snug">
          Adakah anda mengalami isu badan berikut?
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto">
          Maklumat ini membantu kami menyyorkan variasi Puremil yang paling memberikan manfaat.
        </p>
      </div>

      {/* Issues Selection Grid */}
      <div className="space-y-3">
        <div className="grid grid-cols-1 gap-2.5">
          {ADULT_ISSUES.map((issue) => {
            const isSel = currentIssue === issue.id;
            return (
              <button
                key={issue.id}
                type="button"
                onClick={() => onChange({ ADULT_ISSUE_DETAIL: issue.id })}
                className={`p-4 rounded-2xl border text-left font-semibold transition-all flex items-center justify-between cursor-pointer ${
                  isSel
                    ? 'bg-pink-50 border-pink-500 text-pink-900 shadow-xs ring-1 ring-pink-300 font-bold'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-pink-200 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{issue.icon}</span>
                  <span className="text-sm font-bold text-slate-800">{issue.label}</span>
                </div>
                {isSel && <CheckCircle2 className="w-5 h-5 text-pink-600 shrink-0" />}
              </button>
            );
          })}
        </div>

        {/* Optional detail if Lain-lain */}
        {currentIssue === 'Lain-lain' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="pt-2"
          >
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Sila nyatakan isu kesihatan lain (jika ada):
            </label>
            <input
              type="text"
              value={data.ADULT_STATUS_OTHER || ''}
              onChange={(e) => onChange({ ADULT_STATUS_OTHER: e.target.value })}
              placeholder="Contoh: Sakit lutut, kencing manis ringan, dll."
              className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-xs font-medium focus:ring-2 focus:ring-pink-400 focus:outline-none text-slate-800"
            />
          </motion.div>
        )}
      </div>

      {/* Next Button */}
      <div className="pt-2">
        <button
          type="button"
          onClick={onNext}
          className="w-full py-4 px-6 rounded-2xl font-bold text-base bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white shadow-md shadow-pink-200 active:scale-[0.99] flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <span>Seterusnya</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </motion.div>
  );
};
