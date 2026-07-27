import React from 'react';
import { Award, X, CheckCircle, Lock, MessageSquare, Sparkles, Shield, Flame } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ALL_BADGES } from '../lib/badgeService';

interface UserBadgesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UserBadgesModal: React.FC<UserBadgesModalProps> = ({ isOpen, onClose }) => {
  const { user, userStats, earnedBadges, signInWithGoogle } = useAuth();

  if (!isOpen) return null;

  const allBadgesList = Object.values(ALL_BADGES);

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Platinum':
        return 'from-[#38BDF8] to-[#818CF8] border-[#38BDF8] text-[#38BDF8]';
      case 'Gold':
        return 'from-[#FACC15] to-[#EAB308] border-[#FACC15] text-[#FACC15]';
      case 'Silver':
        return 'from-[#94A3B8] to-[#CBD5E1] border-[#94A3B8] text-[#E2E8F0]';
      case 'Special':
        return 'from-[#EC4899] to-[#8B5CF6] border-[#EC4899] text-[#F472B6]';
      default:
        return 'from-[#D97706] to-[#B45309] border-[#D97706] text-[#F59E0B]';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#0D111A] border border-[#222B3D] rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-[#161C28] via-[#0D111A] to-[#121824] border-b border-[#222B3D] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FACC15] to-[#D97706] p-[2px] shadow-[0_0_20px_rgba(250,204,21,0.3)]">
              <div className="w-full h-full bg-[#0D111A] rounded-[14px] flex items-center justify-center">
                <Award className="w-6 h-6 text-[#FACC15]" />
              </div>
            </div>
            <div>
              <h2 className="text-lg font-black text-white flex items-center gap-2">
                <span>Fan Achievement & Badges</span>
                <span className="px-2 py-0.5 rounded-full bg-[#FACC15]/20 border border-[#FACC15]/40 text-[#FACC15] text-[10px] font-extrabold uppercase">
                  Firebase Synced
                </span>
              </h2>
              <p className="text-xs text-[#94A3B8] mt-0.5">
                Track your engagement, chatter rank, and unlock exclusive stadium badges!
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-[#161C28] hover:bg-[#20293C] text-[#94A3B8] hover:text-white transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Engagement Overview */}
        {user ? (
          <div className="px-6 py-4 bg-[#121722] border-b border-[#222B3D] grid grid-cols-3 gap-3">
            <div className="bg-[#0B0E14] border border-[#1E2638] p-3 rounded-2xl flex flex-col items-center text-center">
              <MessageSquare className="w-5 h-5 text-[#38BDF8] mb-1" />
              <div className="text-lg font-black text-white">{userStats.messageCount}</div>
              <div className="text-[10px] text-[#94A3B8] font-bold uppercase tracking-wider">Chat Messages</div>
            </div>

            <div className="bg-[#0B0E14] border border-[#1E2638] p-3 rounded-2xl flex flex-col items-center text-center">
              <Award className="w-5 h-5 text-[#FACC15] mb-1" />
              <div className="text-lg font-black text-white">{earnedBadges.length} / {allBadgesList.length}</div>
              <div className="text-[10px] text-[#94A3B8] font-bold uppercase tracking-wider">Badges Unlocked</div>
            </div>

            <div className="bg-[#0B0E14] border border-[#1E2638] p-3 rounded-2xl flex flex-col items-center text-center">
              <Flame className="w-5 h-5 text-[#EF4444] mb-1" />
              <div className="text-lg font-black text-[#FACC15]">
                {userStats.messageCount >= 15 ? 'Super Fan' : userStats.messageCount >= 5 ? 'Chatterbox' : 'Rookie'}
              </div>
              <div className="text-[10px] text-[#94A3B8] font-bold uppercase tracking-wider">Fan Rank</div>
            </div>
          </div>
        ) : (
          <div className="p-4 bg-gradient-to-r from-[#EA4335]/15 via-[#FBBC05]/15 to-[#34A853]/15 border-b border-[#222B3D] flex items-center justify-between">
            <div className="text-xs text-[#E2E8F0]">
              <span className="font-bold text-white">Sign in with Gmail</span> to save your unlocked badges and message stats in Firestore!
            </div>
            <button
              onClick={() => signInWithGoogle()}
              className="px-3 py-1.5 bg-[#EA4335] hover:bg-[#D93025] text-white text-xs font-bold rounded-xl transition-all cursor-pointer shrink-0"
            >
              Sign In
            </button>
          </div>
        )}

        {/* Badges Grid */}
        <div className="p-6 overflow-y-auto space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {allBadgesList.map((badge) => {
              const isUnlocked = userStats.earnedBadges.includes(badge.id);
              let progress = 0;
              if (badge.id === 'first_chat') progress = Math.min(userStats.messageCount, 1);
              if (badge.id === 'chatterbox') progress = Math.min(userStats.messageCount, 5);
              if (badge.id === 'super_fan') progress = Math.min(userStats.messageCount, 15);
              if (badge.id === 'stadium_legend') progress = Math.min(userStats.messageCount, 30);
              if (badge.id === 'ai_tactician') progress = Math.min(userStats.insightsOpened, 3);
              if (badge.id === 'rookie') progress = user ? 1 : 0;

              const maxP = badge.maxProgress || 1;
              const percent = Math.min(Math.round((progress / maxP) * 100), 100);

              return (
                <div
                  key={badge.id}
                  className={`relative p-4 rounded-2xl border transition-all ${
                    isUnlocked
                      ? 'bg-[#121722] border-[#2A354A] shadow-lg'
                      : 'bg-[#0B0E14]/60 border-[#1E2638] opacity-75'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0 ${
                        isUnlocked
                          ? 'bg-gradient-to-br from-[#1E2638] to-[#0D111A] border border-[#2A354A] shadow-[0_0_15px_rgba(250,204,21,0.2)]'
                          : 'bg-[#121722] border border-[#1E2638] grayscale'
                      }`}
                    >
                      {badge.icon}
                    </div>

                    <div className="flex-1 overflow-hidden">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-bold text-white truncate">{badge.title}</h3>
                        <span
                          className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full border bg-gradient-to-r ${getTierColor(
                            badge.tier
                          )}`}
                        >
                          {badge.tier}
                        </span>
                      </div>

                      <p className="text-xs text-[#94A3B8] mt-1 leading-snug">{badge.description}</p>

                      {/* Progress bar */}
                      <div className="mt-3">
                        <div className="flex justify-between items-center text-[10px] text-[#64748B] font-semibold mb-1">
                          <span>
                            {isUnlocked ? 'Unlocked' : `${progress} / ${maxP}`}
                          </span>
                          <span>{percent}%</span>
                        </div>
                        <div className="w-full bg-[#1E2638] h-1.5 rounded-full overflow-hidden">
                          <div
                            className={`h-full transition-all duration-300 ${
                              isUnlocked ? 'bg-gradient-to-r from-[#FACC15] to-[#10B981]' : 'bg-[#38BDF8]'
                            }`}
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Status Indicator */}
                  <div className="absolute top-2 right-2">
                    {isUnlocked ? (
                      <CheckCircle className="w-4 h-4 text-[#10B981]" />
                    ) : (
                      <Lock className="w-3.5 h-3.5 text-[#64748B]" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#121722] border-t border-[#222B3D] text-center text-xs text-[#64748B]">
          Participate in live match chat & explore match insights to unlock higher tier badges!
        </div>

      </div>
    </div>
  );
};
