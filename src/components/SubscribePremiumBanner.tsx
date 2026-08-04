import React from 'react';
import { Sparkles, Crown, Zap, ShieldCheck, ArrowRight, Brain, Tv, Flame } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

interface SubscribePremiumBannerProps {
  onOpenSubscribe: () => void;
}

export const SubscribePremiumBanner: React.FC<SubscribePremiumBannerProps> = ({ onOpenSubscribe }) => {
  const { userStats } = useAuth();
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const isProOrVip = userStats?.subscriptionTier === 'pro' || userStats?.subscriptionTier === 'vip';

  return (
    <div className={`my-8 relative overflow-hidden rounded-3xl border p-6 sm:p-8 shadow-md transition-colors ${
      isLight 
        ? 'bg-gradient-to-r from-blue-50 via-indigo-50 to-blue-50 border-blue-200 text-slate-900' 
        : 'bg-gradient-to-r from-[#0D111A] via-[#161C28] to-[#0D111A] border-[#222B3D] text-white shadow-2xl'
    }`}>
      {/* Decorative Glow Elements */}
      <div className={`absolute top-0 right-0 w-80 h-80 blur-[100px] pointer-events-none rounded-full ${
        isLight ? 'bg-blue-300/20' : 'bg-[#FACC15]/10'
      }`} />
      <div className={`absolute bottom-0 left-0 w-80 h-80 blur-[100px] pointer-events-none rounded-full ${
        isLight ? 'bg-indigo-300/20' : 'bg-[#38BDF8]/10'
      }`} />

      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
        
        {/* Left Info */}
        <div className="flex-1 space-y-3">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-bold ${
            isLight
              ? 'bg-blue-100 border-blue-300 text-blue-800'
              : 'bg-gradient-to-r from-[#FACC15]/20 to-[#38BDF8]/20 border-[#FACC15]/30 text-[#FACC15]'
          }`}>
            <Crown className={`w-3.5 h-3.5 ${isLight ? 'text-blue-700' : 'text-[#FACC15]'}`} />
            <span>Premium Match Insights Pass</span>
            {isProOrVip && (
              <span className="px-1.5 py-0.2 rounded bg-[#10B981] text-black text-[9px] font-black uppercase">
                Active Member
              </span>
            )}
          </div>

          <h2 className={`text-2xl sm:text-3xl font-black tracking-tight ${isLight ? 'text-slate-900' : 'text-white'}`}>
            Subscribe for <span className={isLight ? 'text-blue-700 font-extrabold' : 'text-transparent bg-clip-text bg-gradient-to-r from-[#FACC15] via-[#EAB308] to-[#38BDF8]'}>Premium Match Insights</span>
          </h2>

          <p className={`text-xs sm:text-sm max-w-2xl leading-relaxed ${isLight ? 'text-slate-600' : 'text-[#CBD5E1]'}`}>
            Get instant access to real-time AI win probability predictions, 3D ball trajectory pitch maps, ultra-low latency 4K stadium feeds, and verified VIP chat badges!
          </p>

          {/* Quick Perks Pill Badges */}
          <div className="pt-2 flex flex-wrap items-center gap-2">
            <div className={`flex items-center gap-1.5 px-3 py-1 border rounded-xl text-xs font-medium ${
              isLight ? 'bg-white border-slate-200 text-slate-800' : 'bg-[#0B0E14] border-[#222B3D] text-[#E2E8F0]'
            }`}>
              <Brain className={`w-3.5 h-3.5 ${isLight ? 'text-blue-600' : 'text-[#38BDF8]'}`} />
              <span>AI Win Predictor</span>
            </div>
            <div className={`flex items-center gap-1.5 px-3 py-1 border rounded-xl text-xs font-medium ${
              isLight ? 'bg-white border-slate-200 text-slate-800' : 'bg-[#0B0E14] border-[#222B3D] text-[#E2E8F0]'
            }`}>
              <Tv className={`w-3.5 h-3.5 ${isLight ? 'text-blue-600' : 'text-[#FACC15]'}`} />
              <span>4K HDR Multi-Cam</span>
            </div>
            <div className={`flex items-center gap-1.5 px-3 py-1 border rounded-xl text-xs font-medium ${
              isLight ? 'bg-white border-slate-200 text-slate-800' : 'bg-[#0B0E14] border-[#222B3D] text-[#E2E8F0]'
            }`}>
              <Flame className="w-3.5 h-3.5 text-[#EC4899]" />
              <span>VIP Live Chat Badge</span>
            </div>
          </div>
        </div>

        {/* Right CTA Button & Price Tag */}
        <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col items-center gap-3 w-full sm:w-auto">
          <button
            onClick={onOpenSubscribe}
            className={`w-full sm:w-auto px-6 py-3.5 rounded-2xl font-extrabold text-sm transition-all cursor-pointer flex items-center justify-center gap-2 group shadow-md ${
              isLight
                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                : 'bg-gradient-to-r from-[#FACC15] via-[#EAB308] to-[#F59E0B] text-black hover:shadow-[0_0_25px_rgba(250,204,21,0.5)]'
            }`}
          >
            <span>{isProOrVip ? 'Manage Subscription' : 'Subscribe Now'}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>

          <span className={`text-[11px] font-semibold flex items-center gap-1 ${isLight ? 'text-slate-500' : 'text-[#94A3B8]'}`}>
            <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
            <span>Cancel anytime • Starts at $9.99/mo</span>
          </span>
        </div>

      </div>
    </div>
  );
};

