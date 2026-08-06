import React from 'react';
import { Heart, Sparkles, Database } from 'lucide-react';

interface HeaderProps {
  onOpenAdmin: () => void;
  leadCount?: number;
  isAdminMode?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenAdmin,
  leadCount = 0,
  isAdminMode = false,
}) => {
  return (
    <header className="w-full bg-white/80 backdrop-blur-md border-b border-pink-100 sticky top-0 z-30 px-4 py-3 shadow-xs">
      <div className="max-w-md mx-auto flex items-center justify-between">
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-pink-400 via-pink-300 to-blue-300 flex items-center justify-center text-white shadow-sm ring-2 ring-pink-100">
            <Heart className="w-5 h-5 fill-white text-white" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-lg tracking-tight text-slate-800">
                Puremil<span className="text-pink-500">.</span>
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-pink-50 text-pink-600 border border-pink-200">
                <Sparkles className="w-2.5 h-2.5 mr-0.5 text-pink-500" />
                Soal Selidik
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium">Nutrisi Semulajadi Tanpa Gula</p>
          </div>
        </div>

        {/* Admin Lead Manager Access Button - ONLY shown in Admin Mode */}
        {isAdminMode && (
          <button
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 active:bg-slate-300 rounded-full transition-all border border-slate-200 cursor-pointer shadow-2xs"
            title="Pengurus Lead & Google Sheet"
          >
            <Database className="w-3.5 h-3.5 text-blue-600" />
            <span>Leads</span>
            {leadCount > 0 && (
              <span className="ml-0.5 px-1.5 py-0.2 bg-blue-600 text-white text-[10px] font-bold rounded-full">
                {leadCount}
              </span>
            )}
          </button>
        )}
      </div>
    </header>
  );
};
