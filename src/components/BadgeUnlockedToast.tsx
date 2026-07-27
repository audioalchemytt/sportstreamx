import React, { useEffect } from 'react';
import { Award, Sparkles, X, CheckCircle2 } from 'lucide-react';
import { Badge } from '../types';

interface BadgeUnlockedToastProps {
  badge: Badge | null;
  onClose: () => void;
}

export const BadgeUnlockedToast: React.FC<BadgeUnlockedToastProps> = ({ badge, onClose }) => {
  useEffect(() => {
    if (badge) {
      const timer = setTimeout(() => {
        onClose();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [badge, onClose]);

  if (!badge) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom duration-300">
      <div className="relative bg-gradient-to-r from-[#0D111A] via-[#161C28] to-[#0D111A] border-2 border-[#FACC15] p-4 rounded-3xl shadow-[0_0_30px_rgba(250,204,21,0.4)] max-w-sm flex items-center gap-4">
        
        {/* Shiny Icon */}
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FACC15] via-[#EAB308] to-[#D97706] p-[2px] shrink-0 shadow-[0_0_20px_rgba(250,204,21,0.5)] animate-bounce">
          <div className="w-full h-full bg-[#0D111A] rounded-[14px] flex items-center justify-center text-3xl">
            {badge.icon}
          </div>
        </div>

        <div className="flex-1 overflow-hidden">
          <div className="flex items-center gap-1.5 text-[#FACC15] text-[10px] font-black uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
            <span>Achievement Unlocked!</span>
          </div>
          <h4 className="text-sm font-extrabold text-white truncate">{badge.title}</h4>
          <p className="text-xs text-[#CBD5E1] line-clamp-2 mt-0.5">{badge.description}</p>
          <div className="mt-1 text-[10px] font-bold text-[#34D399] flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" />
            <span>Saved to Firebase Profile</span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-1 rounded-full bg-[#1E2638] hover:bg-[#2A354A] text-[#94A3B8] hover:text-white transition-all cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
