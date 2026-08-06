import React from 'react';
import { ChevronLeft } from 'lucide-react';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
  onBack?: () => void;
  title?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  currentStep,
  totalSteps,
  onBack,
  title = ''
}) => {
  const percentage = Math.round((currentStep / totalSteps) * 100);

  return (
    <div className="w-full max-w-md mx-auto mb-6 px-1">
      <div className="flex items-center justify-between mb-2">
        {currentStep > 1 && onBack ? (
          <button
            onClick={onBack}
            className="inline-flex items-center text-xs font-semibold text-slate-600 hover:text-slate-900 bg-white/80 hover:bg-white border border-slate-200 px-2.5 py-1 rounded-full shadow-2xs transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 mr-0.5 text-pink-500" />
            Kembali
          </button>
        ) : (
          <span className="text-xs font-bold text-pink-500 bg-pink-50 border border-pink-100 px-2.5 py-0.5 rounded-full">
            Soalan {currentStep} / {totalSteps}
          </span>
        )}

        <div className="flex items-center gap-1.5">
          {title && <span className="text-xs font-medium text-slate-500 hidden sm:inline">{title}</span>}
          <span className="text-xs font-bold text-blue-600 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-full">
            {percentage}%
          </span>
        </div>
      </div>

      {/* Progress Track */}
      <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200/60 shadow-inner">
        <div
          className="h-full bg-gradient-to-r from-pink-400 via-pink-500 to-blue-400 rounded-full transition-all duration-500 ease-out shadow-xs"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
