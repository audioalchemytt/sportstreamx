import React, { useState } from 'react';
import { 
  Crown, 
  Check, 
  Sparkles, 
  X, 
  Zap, 
  ShieldCheck, 
  Tv, 
  Brain, 
  Lock, 
  Flame, 
  CheckCircle2 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface SubscribePremiumModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SubscribePremiumModal: React.FC<SubscribePremiumModalProps> = ({ isOpen, onClose }) => {
  const { user, userStats, signInWithGoogle, subscribeToTier } = useAuth();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [subscribing, setSubscribing] = useState(false);
  const [subscribedSuccess, setSubscribedSuccess] = useState<'pro' | 'vip' | null>(null);

  if (!isOpen) return null;

  const currentTier = userStats?.subscriptionTier || 'free';

  const handleSubscribe = async (tier: 'pro' | 'vip') => {
    if (!user) {
      const loggedUser = await signInWithGoogle();
      if (!loggedUser) return;
    }

    setSubscribing(true);
    try {
      await subscribeToTier(tier);
      setSubscribedSuccess(tier);
      setTimeout(() => {
        setSubscribedSuccess(null);
      }, 3500);
    } catch (err) {
      console.error(err);
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-[#0B0E14] border border-[#222B3D] rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Top Glow Accent Bar */}
        <div className="h-2 bg-gradient-to-r from-[#FACC15] via-[#38BDF8] to-[#EC4899]" />

        {/* Modal Header */}
        <div className="p-6 sm:p-8 bg-gradient-to-b from-[#121824] to-[#0B0E14] border-b border-[#1E2638] relative flex items-start justify-between">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FACC15]/15 border border-[#FACC15]/40 text-[#FACC15] text-xs font-black uppercase tracking-wider mb-2">
              <Crown className="w-3.5 h-3.5 text-[#FACC15]" />
              <span>SportStream X Premium</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Unlock Next-Gen <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FACC15] via-[#EAB308] to-[#38BDF8]">Match Insights & 4K Streams</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#94A3B8] mt-1 max-w-2xl">
              Elevate your live cricket watching experience with real-time AI win predictor models, 3D ball trajectory radars, multi-cam angles, and exclusive VIP chat badges.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-[#161C28] hover:bg-[#20293C] text-[#94A3B8] hover:text-white transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Billing Toggle */}
        <div className="px-6 py-3 bg-[#0F141F] border-b border-[#1E2638] flex items-center justify-center gap-3 text-xs">
          <span className={`font-semibold ${billingCycle === 'monthly' ? 'text-white' : 'text-[#64748B]'}`}>
            Monthly Billing
          </span>
          <button
            onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
            className="relative w-12 h-6 bg-[#1E2638] rounded-full p-1 transition-all cursor-pointer"
          >
            <div
              className={`w-4 h-4 bg-[#FACC15] rounded-full transition-transform ${
                billingCycle === 'yearly' ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
          <span className={`font-semibold flex items-center gap-1.5 ${billingCycle === 'yearly' ? 'text-white' : 'text-[#64748B]'}`}>
            Yearly Billing
            <span className="px-2 py-0.5 rounded-full bg-[#10B981]/20 border border-[#10B981]/40 text-[#34D399] text-[10px] font-bold">
              Save 25%
            </span>
          </span>
        </div>

        {/* Success Alert Banner */}
        {subscribedSuccess && (
          <div className="m-4 p-4 rounded-2xl bg-gradient-to-r from-[#10B981]/20 via-[#34D399]/20 to-[#10B981]/20 border border-[#10B981] flex items-center gap-3 text-white animate-in zoom-in-95">
            <CheckCircle2 className="w-6 h-6 text-[#34D399] shrink-0" />
            <div>
              <div className="font-extrabold text-sm">Subscription Activated & Saved to Firestore!</div>
              <div className="text-xs text-[#A7F3D0]">
                You are now a verified {subscribedSuccess.toUpperCase()} subscriber! Pro Analyst badge unlocked.
              </div>
            </div>
          </div>
        )}

        {/* Pricing Cards Grid */}
        <div className="p-6 sm:p-8 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Card 1: PRO ANALYST */}
          <div className={`relative bg-[#121722] border-2 rounded-3xl p-6 flex flex-col justify-between transition-all ${
            currentTier === 'pro' 
              ? 'border-[#38BDF8] shadow-[0_0_25px_rgba(56,189,248,0.25)]' 
              : 'border-[#2A354A] hover:border-[#38BDF8]/60'
          }`}>
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-[#38BDF8]/20 border border-[#38BDF8]/40 flex items-center justify-center text-[#38BDF8]">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-white">PRO ANALYST</h3>
                    <p className="text-[11px] text-[#94A3B8]">For tactical match strategists</p>
                  </div>
                </div>

                {currentTier === 'pro' && (
                  <span className="px-2.5 py-1 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8] text-[#38BDF8] text-[10px] font-bold uppercase">
                    Current Plan
                  </span>
                )}
              </div>

              <div className="mt-4 mb-6">
                <span className="text-3xl font-black text-white">
                  {billingCycle === 'monthly' ? '$9.99' : '$79'}
                </span>
                <span className="text-xs text-[#94A3B8] font-medium">
                  {billingCycle === 'monthly' ? ' / month' : ' / year'}
                </span>
              </div>

              <div className="space-y-3 text-xs text-[#CBD5E1]">
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <span>Real-time AI Match Win Predictor Engine</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <span>Interactive 3D Pitch Radar & Hawkeye Projection</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <span>Unlimited AI Tactical Assistant queries</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <span>1080p 60fps Low-Latency Live Streams</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <span>"PRO VIP" Badge in Fan Chat</span>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <button
                onClick={() => handleSubscribe('pro')}
                disabled={subscribing || currentTier === 'pro'}
                className={`w-full py-3 px-4 rounded-2xl font-bold text-xs transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  currentTier === 'pro'
                    ? 'bg-[#1E2638] text-[#94A3B8] cursor-not-allowed'
                    : 'bg-gradient-to-r from-[#38BDF8] to-[#2563EB] text-white hover:shadow-[0_0_20px_rgba(56,189,248,0.4)]'
                }`}
              >
                {currentTier === 'pro' ? (
                  <span>Active Plan</span>
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    <span>{user ? 'Upgrade to Pro' : 'Sign in & Subscribe to Pro'}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Card 2: VIP STADIUM CLUB */}
          <div className={`relative bg-gradient-to-b from-[#161C28] to-[#0D111A] border-2 rounded-3xl p-6 flex flex-col justify-between transition-all ${
            currentTier === 'vip' 
              ? 'border-[#FACC15] shadow-[0_0_30px_rgba(250,204,21,0.35)]' 
              : 'border-[#EAB308]/50 hover:border-[#FACC15]'
          }`}>
            
            {/* Recommended Tag */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-[#FACC15] to-[#D97706] text-black text-[10px] font-black uppercase tracking-wider rounded-full shadow-md">
              Most Popular • Ultimate Pass
            </div>

            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-[#FACC15]/20 border border-[#FACC15]/40 flex items-center justify-center text-[#FACC15]">
                    <Crown className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-white">VIP STADIUM CLUB</h3>
                    <p className="text-[11px] text-[#94A3B8]">Complete stadium access</p>
                  </div>
                </div>

                {currentTier === 'vip' && (
                  <span className="px-2.5 py-1 rounded-full bg-[#FACC15]/20 border border-[#FACC15] text-[#FACC15] text-[10px] font-bold uppercase">
                    Current Plan
                  </span>
                )}
              </div>

              <div className="mt-4 mb-6">
                <span className="text-3xl font-black text-white">
                  {billingCycle === 'monthly' ? '$19.99' : '$149'}
                </span>
                <span className="text-xs text-[#94A3B8] font-medium">
                  {billingCycle === 'monthly' ? ' / month' : ' / year'}
                </span>
              </div>

              <div className="space-y-3 text-xs text-[#E2E8F0]">
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#FACC15] shrink-0" />
                  <span className="font-bold text-white">All Pro Analyst features included</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#FACC15] shrink-0" />
                  <span>4K HDR Ultra-Low Latency Stadium Feed</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#FACC15] shrink-0" />
                  <span>Multi-Cam Stadium Angle Selector Access</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#FACC15] shrink-0" />
                  <span>Unrestricted 360TV Trinidad Stream Hub</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#FACC15] shrink-0" />
                  <span>Golden "STADIUM LEGEND" Badge in Live Chat</span>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <button
                onClick={() => handleSubscribe('vip')}
                disabled={subscribing || currentTier === 'vip'}
                className={`w-full py-3 px-4 rounded-2xl font-bold text-xs transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  currentTier === 'vip'
                    ? 'bg-[#1E2638] text-[#94A3B8] cursor-not-allowed'
                    : 'bg-gradient-to-r from-[#FACC15] via-[#EAB308] to-[#D97706] text-black font-extrabold hover:shadow-[0_0_25px_rgba(250,204,21,0.5)]'
                }`}
              >
                {currentTier === 'vip' ? (
                  <span>Active VIP Member</span>
                ) : (
                  <>
                    <Crown className="w-4 h-4" />
                    <span>{user ? 'Get VIP Stadium Access' : 'Sign in & Upgrade to VIP'}</span>
                  </>
                )}
              </button>
            </div>
          </div>

        </div>

        {/* Footer Guarantee */}
        <div className="p-4 bg-[#0A0D13] border-t border-[#1E2638] text-center text-[11px] text-[#64748B] flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#10B981]" />
            <span>Instant activation • Cancel anytime from your Google profile</span>
          </div>
          <div>Synced with Firebase Authentication & Firestore</div>
        </div>

      </div>
    </div>
  );
};
