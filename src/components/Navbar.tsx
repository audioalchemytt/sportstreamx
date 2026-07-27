import React, { useState } from 'react';
import { 
  Play, 
  Search, 
  Bell, 
  Radio, 
  Tv, 
  Maximize2, 
  Flame, 
  Sparkles, 
  Settings, 
  Volume2, 
  VolumeX,
  ChevronDown,
  ShieldCheck,
  Menu,
  X,
  LogOut,
  User as UserIcon,
  Mail,
  Award,
  Crown
} from 'lucide-react';
import { SportType } from '../types';
import { SafeImage } from './SafeImage';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  activeSport: SportType;
  onSelectSport: (sport: SportType) => void;
  onOpenAiInsights: () => void;
  onOpenBadges?: () => void;
  onOpenSubscribe?: () => void;
  onOpenGmailModal?: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSport,
  onSelectSport,
  onOpenAiInsights,
  onOpenBadges,
  onOpenSubscribe,
  onOpenGmailModal,
  searchQuery,
  setSearchQuery,
}) => {
  const { user, userStats, earnedBadges, signInWithGoogle, logout } = useAuth();
  const [isMuted, setIsMuted] = useState(false);
  const [quality, setQuality] = useState('4K HDR');
  const [showQualityMenu, setShowQualityMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const sportsList: { id: SportType; label: string; icon: string; liveCount?: number }[] = [
    { id: 'trinidad_360tv', label: '360TV Trinidad Stream', icon: '📺', liveCount: 1 },
    { id: 'cricket', label: 'IPL 2026 Cricket', icon: '🏏', liveCount: 3 },
    { id: 'football', label: 'Football / Soccer', icon: '⚽', liveCount: 5 },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0B0E14]/95 backdrop-blur-md border-b border-[#222B3D] text-white">
      <div className="max-w-[1700px] mx-auto px-4 lg:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
        
        {/* Left: Mobile Hamburger Toggle + Brand Logo */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 rounded-xl bg-[#161C28] hover:bg-[#20293C] border border-[#2A354A] text-[#94A3B8] hover:text-white transition-all cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-[#FACC15]" /> : <Menu className="w-5 h-5" />}
          </button>

          <div className="flex items-center gap-2 cursor-pointer group">
            {/* SportStream X Gold Metallic Logo Symbol */}
            <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#FACC15] via-[#EAB308] to-[#92400E] p-[2px] shadow-[0_0_20px_rgba(234,179,8,0.35)] group-hover:shadow-[0_0_28px_rgba(234,179,8,0.55)] transition-all shrink-0">
              <div className="w-full h-full bg-[#0D111A] rounded-[10px] flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#EAB308]/20 via-transparent to-transparent" />
                <span className="font-extrabold text-xl sm:text-2xl tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[#FDE047] via-[#FACC15] to-[#E2E8F0]">
                  X
                </span>
                <div className="absolute -top-1 -right-1 w-3.5 h-3.5 border-2 border-[#FACC15] rounded-full animate-pulse" />
              </div>
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-1">
                <span className="font-black text-lg sm:text-xl tracking-tight text-white uppercase italic">
                  SPORT<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FACC15] via-[#EAB308] to-[#F59E0B]">STREAM</span>
                </span>
                <span className="text-lg sm:text-xl font-black text-[#FACC15] italic">X</span>
              </div>
              <span className="hidden sm:inline text-[9px] sm:text-[10px] font-semibold text-[#94A3B8] tracking-widest uppercase -mt-1">
                IPL 2026 • ULTIMATE MATCH CENTER
              </span>
            </div>
          </div>
        </div>

        {/* Search Bar (Desktop / Tablet) */}
        <div className="hidden md:flex items-center flex-1 max-w-md relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search IPL teams, players, live streams, highlights..."
            className="w-full bg-[#161C28] border border-[#2A354A] focus:border-[#EAB308] focus:ring-1 focus:ring-[#EAB308] text-sm text-white placeholder-[#64748B] rounded-full pl-10 pr-4 py-2 transition-all outline-none"
          />
        </div>

        {/* Desktop Sports Switcher Navigation */}
        <nav className="hidden xl:flex items-center gap-1.5 bg-[#121722] p-1 rounded-full border border-[#222B3D]">
          {sportsList.map((s) => {
            const isActive = activeSport === s.id;
            return (
              <button
                key={s.id}
                onClick={() => onSelectSport(s.id)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-[#EAB308] to-[#CA8A04] text-black shadow-[0_0_15px_rgba(234,179,8,0.4)]'
                    : 'text-[#94A3B8] hover:text-white hover:bg-[#1C2433]'
                }`}
              >
                <span>{s.icon}</span>
                <span>{s.label}</span>
                {s.liveCount && (
                  <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                    isActive ? 'bg-black text-[#FACC15]' : 'bg-[#EF4444] text-white animate-pulse'
                  }`}>
                    {s.liveCount} LIVE
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Action Controls Right */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          
          {/* Subscribe for Premium Insights Button */}
          <button
            onClick={onOpenSubscribe}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full bg-gradient-to-r from-[#FACC15] via-[#EAB308] to-[#D97706] text-black font-extrabold text-xs transition-all cursor-pointer hover:shadow-[0_0_18px_rgba(250,204,21,0.5)] shrink-0"
            title="Subscribe for Premium AI Insights & 4K Streams"
          >
            <Crown className="w-3.5 h-3.5 text-black shrink-0" />
            <span className="hidden md:inline">
              {userStats?.subscriptionTier && userStats.subscriptionTier !== 'free'
                ? `PRO (${userStats.subscriptionTier.toUpperCase()})`
                : 'Subscribe Pro'}
            </span>
          </button>

          {/* Fan Badges Button */}
          <button
            onClick={onOpenBadges}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full bg-gradient-to-r from-[#FACC15]/15 to-[#D97706]/15 border border-[#FACC15]/40 hover:border-[#FACC15] text-xs font-semibold text-[#FACC15] transition-all cursor-pointer hover:shadow-[0_0_15px_rgba(250,204,21,0.3)]"
            title="View Fan Badges & Achievements"
          >
            <Award className="w-3.5 h-3.5 text-[#FACC15] shrink-0" />
            <span className="hidden sm:inline">Badges</span>
            {earnedBadges.length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-[#FACC15] text-black text-[10px] font-black">
                {earnedBadges.length}
              </span>
            )}
          </button>

          {/* AI Match Tactical Assistant Button */}
          <button
            onClick={onOpenAiInsights}
            className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-full bg-gradient-to-r from-[#3B82F6]/20 to-[#8B5CF6]/20 border border-[#3B82F6]/40 hover:border-[#3B82F6] text-xs font-semibold text-[#93C5FD] transition-all cursor-pointer hover:shadow-[0_0_15px_rgba(59,130,246,0.3)]"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#60A5FA] animate-spin-slow shrink-0" />
            <span className="hidden sm:inline">AI Insights</span>
          </button>

          {/* Stream Quality Selector */}
          <div className="relative">
            <button
              onClick={() => setShowQualityMenu(!showQualityMenu)}
              className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1.5 bg-[#161C28] hover:bg-[#20293C] border border-[#2A354A] text-xs font-medium text-[#E2E8F0] rounded-lg transition-all cursor-pointer"
            >
              <Tv className="w-3.5 h-3.5 text-[#FACC15]" />
              <span className="font-semibold text-[#FACC15]">{quality}</span>
              <ChevronDown className="w-3 h-3 text-[#94A3B8]" />
            </button>

            {showQualityMenu && (
              <div className="absolute right-0 mt-2 w-36 bg-[#161C28] border border-[#2A354A] rounded-xl shadow-2xl p-1 z-50">
                {['4K HDR', '1080p60 HD', '720p HD', 'Auto (Adaptive)'].map((q) => (
                  <button
                    key={q}
                    onClick={() => {
                      setQuality(q);
                      setShowQualityMenu(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-xs rounded-lg transition-all cursor-pointer ${
                      quality === q ? 'bg-[#EAB308] text-black font-bold' : 'text-[#CBD5E1] hover:bg-[#222D40]'
                    }`}
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sound Mute Toggle */}
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="p-1.5 sm:p-2 bg-[#161C28] hover:bg-[#20293C] border border-[#2A354A] text-[#94A3B8] hover:text-white rounded-lg transition-all cursor-pointer"
            title={isMuted ? 'Unmute Stadium Audio' : 'Mute Audio'}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-[#EF4444]" /> : <Volume2 className="w-4 h-4 text-[#10B981]" />}
          </button>

          {/* Gmail / Google Login & User Profile */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 p-1 bg-[#161C28] hover:bg-[#20293C] border border-[#2A354A] rounded-full transition-all cursor-pointer"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#FACC15] to-[#F59E0B] p-[1.5px] shrink-0">
                  <SafeImage
                    src={user.photoURL || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80'}
                    alt={user.displayName || 'User'}
                    fallbackType="user"
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
                <span className="hidden sm:inline text-xs font-bold text-white max-w-[100px] truncate pr-1">
                  {user.displayName?.split(' ')[0] || 'Fan'}
                </span>
                <ChevronDown className="w-3 h-3 text-[#94A3B8] mr-1" />
              </button>

              {/* User Account Menu Dropdown */}
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-64 bg-[#121722] border border-[#2A354A] rounded-2xl shadow-2xl p-3 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="flex items-center gap-3 p-2 bg-[#0B0E14] rounded-xl border border-[#1E2638] mb-3">
                    <div className="w-10 h-10 rounded-full bg-[#EAB308] p-[1.5px] shrink-0">
                      <SafeImage
                        src={user.photoURL || ''}
                        alt={user.displayName || 'User'}
                        fallbackType="user"
                        className="w-full h-full rounded-full object-cover"
                      />
                    </div>
                    <div className="overflow-hidden">
                      <div className="text-xs font-black text-white truncate">{user.displayName || 'SportStreamX Fan'}</div>
                      <div className="text-[10px] text-[#94A3B8] truncate flex items-center gap-1">
                        <Mail className="w-3 h-3 text-[#38BDF8] shrink-0" />
                        <span className="truncate">{user.email}</span>
                      </div>
                      <span className="inline-block mt-1 px-1.5 py-0.2 rounded bg-[#10B981]/20 border border-[#10B981]/40 text-[#34D399] text-[9px] font-bold">
                        Verified Fan
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      if (onOpenSubscribe) onOpenSubscribe();
                      setShowUserMenu(false);
                    }}
                    className="w-full flex items-center justify-between py-2 px-3 mb-2 bg-gradient-to-r from-[#FACC15]/20 to-[#D97706]/20 hover:from-[#FACC15]/30 hover:to-[#D97706]/30 text-[#FACC15] text-xs font-bold rounded-xl border border-[#FACC15]/40 transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <Crown className="w-4 h-4 text-[#FACC15]" />
                      <span>
                        {userStats?.subscriptionTier && userStats.subscriptionTier !== 'free'
                          ? `Premium Plan (${userStats.subscriptionTier.toUpperCase()})`
                          : 'Subscribe for Insights'}
                      </span>
                    </div>
                    <ChevronDown className="w-3.5 h-3.5 -rotate-90 text-[#FACC15]" />
                  </button>

                  <button
                    onClick={() => {
                      if (onOpenBadges) onOpenBadges();
                      setShowUserMenu(false);
                    }}
                    className="w-full flex items-center justify-between py-2 px-3 mb-2 bg-[#161C28] hover:bg-[#20293C] text-[#FACC15] text-xs font-bold rounded-xl border border-[#2A354A] transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-[#FACC15]" />
                      <span>My Badges ({earnedBadges.length})</span>
                    </div>
                    <ChevronDown className="w-3.5 h-3.5 -rotate-90 text-[#94A3B8]" />
                  </button>

                  <button
                    onClick={() => {
                      logout();
                      setShowUserMenu(false);
                    }}
                    className="w-full flex items-center justify-center gap-2 py-2 px-3 bg-[#1F293D] hover:bg-[#DC2626] text-white text-xs font-bold rounded-xl transition-all cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => {
                if (onOpenGmailModal) {
                  onOpenGmailModal();
                } else {
                  signInWithGoogle();
                }
              }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#EA4335] via-[#FBBC05] to-[#34A853] p-[1.5px] hover:shadow-[0_0_15px_rgba(234,67,53,0.4)] transition-all cursor-pointer group shrink-0"
              title="Sign in with Gmail / Google Account"
            >
              <div className="w-full h-full bg-[#0D111A] group-hover:bg-[#161C28] rounded-full px-3 py-1 flex items-center gap-2 transition-all">
                {/* Google Multi-Color Icon SVG */}
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span className="text-xs font-black text-white whitespace-nowrap">
                  Sign in with <span className="text-[#34D399]">Gmail</span>
                </span>
              </div>
            </button>
          )}

        </div>

      </div>

      {/* Mobile Drawer Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#0D111A] border-b border-[#222B3D] px-4 py-4 space-y-4 animate-in slide-in-from-top duration-200">
          {/* Mobile Search input */}
          <div className="md:hidden relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search matches, streams, teams..."
              className="w-full bg-[#161C28] border border-[#2A354A] focus:border-[#EAB308] text-sm text-white placeholder-[#64748B] rounded-xl pl-10 pr-4 py-2 outline-none"
            />
          </div>

          {/* Mobile Navigation Links */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#64748B] px-1 mb-2">
              Sports Channels & Categories
            </div>
            {sportsList.map((s) => {
              const isActive = activeSport === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => {
                    onSelectSport(s.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-[#EAB308] to-[#CA8A04] text-black font-bold shadow-md'
                      : 'bg-[#161C28] text-[#CBD5E1] hover:bg-[#20293C] hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-base">{s.icon}</span>
                    <span>{s.label}</span>
                  </div>
                  {s.liveCount && (
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      isActive ? 'bg-black text-[#FACC15]' : 'bg-[#EF4444] text-white'
                    }`}>
                      {s.liveCount} LIVE
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Mobile Quick Action Buttons */}
          <div className="pt-3 border-t border-[#1E2638] space-y-2">
            {/* Mobile Auth Button */}
            {user ? (
              <div className="flex items-center justify-between p-2.5 bg-[#161C28] rounded-xl border border-[#2A354A]">
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <div className="w-8 h-8 rounded-full bg-[#EAB308] p-[1px] shrink-0">
                    <SafeImage
                      src={user.photoURL || ''}
                      alt={user.displayName || 'User'}
                      fallbackType="user"
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                  <div className="overflow-hidden">
                    <div className="text-xs font-bold text-white truncate">{user.displayName || 'SportStreamX Fan'}</div>
                    <div className="text-[10px] text-[#94A3B8] truncate">{user.email}</div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="p-2 bg-[#222D40] hover:bg-[#DC2626] text-white rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  signInWithGoogle();
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#EA4335] via-[#FBBC05] to-[#34A853] text-white text-xs font-bold transition-all cursor-pointer shadow-lg"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                  <path fill="#ffffff" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#ffffff" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#ffffff" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#ffffff" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span>Sign in with Gmail</span>
              </button>
            )}

            <button
              onClick={() => {
                onOpenAiInsights();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-[#3B82F6]/20 to-[#8B5CF6]/20 border border-[#3B82F6]/40 text-xs font-bold text-[#93C5FD]"
            >
              <Sparkles className="w-4 h-4 text-[#60A5FA]" />
              <span>AI Match Insights</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

