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
  Crown,
  Sun,
  Moon
} from 'lucide-react';
import { SportType } from '../types';
import { SafeImage } from './SafeImage';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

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
  const { theme, toggleTheme } = useTheme();
  const [isMuted, setIsMuted] = useState(false);
  const [quality, setQuality] = useState('4K HDR');
  const [showQualityMenu, setShowQualityMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const isLight = theme === 'light';

  const sportsList: { id: SportType; label: string; icon: string; liveCount?: number }[] = [
    { id: 'livesoccertv', label: 'LiveSoccerTV Guide', icon: '📺', liveCount: 6 },
    { id: 'football', label: 'Football / Soccer', icon: '⚽', liveCount: 5 },
    { id: 'cricket', label: 'IPL 2026 Cricket', icon: '🏏', liveCount: 3 },
    { id: 'trinidad_360tv', label: '360TV Trinidad Stream', icon: '📡', liveCount: 1 },
  ];

  return (
    <header className={`sticky top-0 z-50 backdrop-blur-md border-b transition-colors duration-200 ${
      isLight 
        ? 'bg-white/95 text-slate-900 border-slate-200 shadow-sm' 
        : 'bg-[#0B0E14]/95 text-white border-[#222B3D]'
    }`}>
      <div className="max-w-[1700px] mx-auto px-4 lg:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
        
        {/* Left: Mobile Hamburger Toggle + Brand Logo */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`xl:hidden p-2 rounded-xl border transition-all cursor-pointer ${
              isLight 
                ? 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-700' 
                : 'bg-[#161C28] hover:bg-[#20293C] border-[#2A354A] text-[#94A3B8] hover:text-white'
            }`}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-blue-600" /> : <Menu className="w-5 h-5" />}
          </button>

          <div className="flex items-center gap-2 cursor-pointer group">
            {/* SportStream X Logo Symbol */}
            <div className={`relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl p-[2px] transition-all shrink-0 ${
              isLight 
                ? 'bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-700 shadow-[0_0_20px_rgba(37,99,235,0.35)] group-hover:shadow-[0_0_28px_rgba(37,99,235,0.55)]' 
                : 'bg-gradient-to-br from-[#FACC15] via-[#EAB308] to-[#92400E] shadow-[0_0_20px_rgba(234,179,8,0.35)] group-hover:shadow-[0_0_28px_rgba(234,179,8,0.55)]'
            }`}>
              <div className={`w-full h-full rounded-[10px] flex items-center justify-center relative overflow-hidden ${
                isLight ? 'bg-white' : 'bg-[#0D111A]'
              }`}>
                <div className={`absolute inset-0 ${
                  isLight ? 'bg-gradient-to-tr from-blue-500/10 via-transparent to-transparent' : 'bg-gradient-to-tr from-[#EAB308]/20 via-transparent to-transparent'
                }`} />
                <span className={`font-extrabold text-xl sm:text-2xl tracking-tighter text-transparent bg-clip-text ${
                  isLight 
                    ? 'bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-900' 
                    : 'bg-gradient-to-r from-[#FDE047] via-[#FACC15] to-[#E2E8F0]'
                }`}>
                  X
                </span>
                <div className={`absolute -top-1 -right-1 w-3.5 h-3.5 border-2 rounded-full ${
                  isLight ? 'border-blue-600' : 'border-[#FACC15]'
                }`} />
              </div>
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-1">
                <span className={`font-black text-lg sm:text-xl tracking-tight uppercase italic ${
                  isLight ? 'text-slate-900' : 'text-white'
                }`}>
                  SPORT<span className={`text-transparent bg-clip-text ${
                    isLight 
                      ? 'bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800' 
                      : 'bg-gradient-to-r from-[#FACC15] via-[#EAB308] to-[#F59E0B]'
                  }`}>STREAM</span>
                </span>
                <span className={`text-lg sm:text-xl font-black italic ${
                  isLight ? 'text-blue-600' : 'text-[#FACC15]'
                }`}>X</span>
              </div>
              <span className={`hidden sm:inline text-[9px] sm:text-[10px] font-semibold tracking-widest uppercase -mt-1 ${
                isLight ? 'text-slate-500' : 'text-[#94A3B8]'
              }`}>
                IPL 2026 • ULTIMATE MATCH CENTER
              </span>
            </div>
          </div>
        </div>

        {/* Search Bar (Desktop / Tablet) */}
        <div className="hidden md:flex items-center flex-1 max-w-md relative">
          <Search className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 ${
            isLight ? 'text-slate-400' : 'text-[#94A3B8]'
          }`} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search IPL teams, players, live streams, highlights..."
            className={`w-full text-sm rounded-full pl-10 pr-4 py-2 transition-all outline-none border ${
              isLight
                ? 'bg-slate-100 border-slate-200 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 text-slate-900 placeholder-slate-400'
                : 'bg-[#161C28] border-[#2A354A] focus:border-[#EAB308] focus:ring-1 focus:ring-[#EAB308] text-white placeholder-[#64748B]'
            }`}
          />
        </div>

        {/* Desktop Sports Switcher Navigation */}
        <nav className={`hidden xl:flex items-center gap-1.5 p-1 rounded-full border ${
          isLight ? 'bg-slate-100 border-slate-200' : 'bg-[#121722] border-[#222B3D]'
        }`}>
          {sportsList.map((s) => {
            const isActive = activeSport === s.id;
            return (
              <button
                key={s.id}
                onClick={() => onSelectSport(s.id)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? isLight 
                      ? 'bg-blue-600 text-white shadow-md font-bold' 
                      : 'bg-gradient-to-r from-[#EAB308] to-[#CA8A04] text-black shadow-[0_0_15px_rgba(234,179,8,0.4)]'
                    : isLight
                      ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                      : 'text-[#94A3B8] hover:text-white hover:bg-[#1C2433]'
                }`}
              >
                <span>{s.icon}</span>
                <span>{s.label}</span>
                {s.liveCount && (
                  <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                    isActive 
                      ? isLight ? 'bg-white text-blue-700' : 'bg-black text-[#FACC15]' 
                      : 'bg-[#EF4444] text-white'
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
          
          {/* Light / Dark Mode Toggle Button */}
          <button
            onClick={toggleTheme}
            className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full border text-xs font-extrabold transition-all cursor-pointer shrink-0 shadow-sm ${
              isLight
                ? 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-800 hover:text-blue-600'
                : 'bg-[#161C28] hover:bg-[#20293C] border-[#2A354A] text-amber-400 hover:text-amber-300'
            }`}
            title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode (White & Blue)'}
          >
            {isLight ? (
              <>
                <Moon className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span className="hidden sm:inline">Dark</span>
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="hidden sm:inline">Light</span>
              </>
            )}
          </button>

          {/* Subscribe for Premium Insights Button */}
          <button
            onClick={onOpenSubscribe}
            className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-extrabold transition-all cursor-pointer shrink-0 ${
              isLight
                ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg'
                : 'bg-gradient-to-r from-[#FACC15] via-[#EAB308] to-[#D97706] text-black hover:shadow-[0_0_18px_rgba(250,204,21,0.5)]'
            }`}
            title="Subscribe for Premium AI Insights & 4K Streams"
          >
            <Crown className={`w-3.5 h-3.5 shrink-0 ${isLight ? 'text-white' : 'text-black'}`} />
            <span className="hidden md:inline">
              {userStats?.subscriptionTier && userStats.subscriptionTier !== 'free'
                ? `PRO (${userStats.subscriptionTier.toUpperCase()})`
                : 'Subscribe Pro'}
            </span>
          </button>

          {/* Fan Badges Button */}
          <button
            onClick={onOpenBadges}
            className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full border text-xs font-semibold transition-all cursor-pointer ${
              isLight
                ? 'bg-blue-50 hover:bg-blue-100 border-blue-200 text-blue-700'
                : 'bg-gradient-to-r from-[#FACC15]/15 to-[#D97706]/15 border-[#FACC15]/40 text-[#FACC15] hover:shadow-[0_0_15px_rgba(250,204,21,0.3)]'
            }`}
            title="View Fan Badges & Achievements"
          >
            <Award className={`w-3.5 h-3.5 shrink-0 ${isLight ? 'text-blue-600' : 'text-[#FACC15]'}`} />
            <span className="hidden sm:inline">Badges</span>
            {earnedBadges.length > 0 && (
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-black ${
                isLight ? 'bg-blue-600 text-white' : 'bg-[#FACC15] text-black'
              }`}>
                {earnedBadges.length}
              </span>
            )}
          </button>

          {/* AI Match Tactical Assistant Button */}
          <button
            onClick={onOpenAiInsights}
            className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-full border text-xs font-semibold transition-all cursor-pointer ${
              isLight
                ? 'bg-indigo-50 hover:bg-indigo-100 border-indigo-200 text-indigo-700'
                : 'bg-gradient-to-r from-[#3B82F6]/20 to-[#8B5CF6]/20 border-[#3B82F6]/40 text-[#93C5FD]'
            }`}
          >
            <Sparkles className={`w-3.5 h-3.5 shrink-0 animate-spin-slow ${
              isLight ? 'text-indigo-600' : 'text-[#60A5FA]'
            }`} />
            <span className="hidden sm:inline">AI Insights</span>
          </button>

          {/* Stream Quality Selector */}
          <div className="relative">
            <button
              onClick={() => setShowQualityMenu(!showQualityMenu)}
              className={`flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1.5 border text-xs font-medium rounded-lg transition-all cursor-pointer ${
                isLight
                  ? 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-800'
                  : 'bg-[#161C28] hover:bg-[#20293C] border-[#2A354A] text-[#E2E8F0]'
              }`}
            >
              <Tv className={`w-3.5 h-3.5 ${isLight ? 'text-blue-600' : 'text-[#FACC15]'}`} />
              <span className={`font-semibold ${isLight ? 'text-blue-700' : 'text-[#FACC15]'}`}>{quality}</span>
              <ChevronDown className={`w-3 h-3 ${isLight ? 'text-slate-500' : 'text-[#94A3B8]'}`} />
            </button>

            {showQualityMenu && (
              <div className={`absolute right-0 mt-2 w-36 border rounded-xl shadow-2xl p-1 z-50 ${
                isLight ? 'bg-white border-slate-200' : 'bg-[#161C28] border-[#2A354A]'
              }`}>
                {['4K HDR', '1080p60 HD', '720p HD', 'Auto (Adaptive)'].map((q) => (
                  <button
                    key={q}
                    onClick={() => {
                      setQuality(q);
                      setShowQualityMenu(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-xs rounded-lg transition-all cursor-pointer ${
                      quality === q 
                        ? isLight ? 'bg-blue-600 text-white font-bold' : 'bg-[#EAB308] text-black font-bold' 
                        : isLight ? 'text-slate-700 hover:bg-slate-100' : 'text-[#CBD5E1] hover:bg-[#222D40]'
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
            className={`p-1.5 sm:p-2 border rounded-lg transition-all cursor-pointer ${
              isLight
                ? 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-700'
                : 'bg-[#161C28] hover:bg-[#20293C] border-[#2A354A] text-[#94A3B8] hover:text-white'
            }`}
            title={isMuted ? 'Unmute Stadium Audio' : 'Mute Audio'}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-[#EF4444]" /> : <Volume2 className="w-4 h-4 text-[#10B981]" />}
          </button>

          {/* Gmail / Google Login & User Profile */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className={`flex items-center gap-2 p-1 border rounded-full transition-all cursor-pointer ${
                  isLight ? 'bg-slate-100 hover:bg-slate-200 border-slate-300' : 'bg-[#161C28] hover:bg-[#20293C] border-[#2A354A]'
                }`}
              >
                <div className={`w-8 h-8 rounded-full p-[1.5px] shrink-0 ${
                  isLight ? 'bg-blue-600' : 'bg-gradient-to-r from-[#FACC15] to-[#F59E0B]'
                }`}>
                  <SafeImage
                    src={user.photoURL || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80'}
                    alt={user.displayName || 'User'}
                    fallbackType="user"
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
                <span className={`hidden sm:inline text-xs font-bold max-w-[100px] truncate pr-1 ${
                  isLight ? 'text-slate-900' : 'text-white'
                }`}>
                  {user.displayName?.split(' ')[0] || 'Fan'}
                </span>
                <ChevronDown className={`w-3 h-3 mr-1 ${isLight ? 'text-slate-500' : 'text-[#94A3B8]'}`} />
              </button>

              {/* User Account Menu Dropdown */}
              {showUserMenu && (
                <div className={`absolute right-0 mt-2 w-64 border rounded-2xl shadow-2xl p-3 z-50 animate-in fade-in zoom-in-95 duration-150 ${
                  isLight ? 'bg-white border-slate-200' : 'bg-[#121722] border-[#2A354A]'
                }`}>
                  <div className={`flex items-center gap-3 p-2 rounded-xl border mb-3 ${
                    isLight ? 'bg-slate-50 border-slate-200' : 'bg-[#0B0E14] border-[#1E2638]'
                  }`}>
                    <div className={`w-10 h-10 rounded-full p-[1.5px] shrink-0 ${
                      isLight ? 'bg-blue-600' : 'bg-[#EAB308]'
                    }`}>
                      <SafeImage
                        src={user.photoURL || ''}
                        alt={user.displayName || 'User'}
                        fallbackType="user"
                        className="w-full h-full rounded-full object-cover"
                      />
                    </div>
                    <div className="overflow-hidden">
                      <div className={`text-xs font-black truncate ${isLight ? 'text-slate-900' : 'text-white'}`}>
                        {user.displayName || 'SportStreamX Fan'}
                      </div>
                      <div className={`text-[10px] truncate flex items-center gap-1 ${isLight ? 'text-slate-500' : 'text-[#94A3B8]'}`}>
                        <Mail className="w-3 h-3 text-blue-500 shrink-0" />
                        <span className="truncate">{user.email}</span>
                      </div>
                      <span className="inline-block mt-1 px-1.5 py-0.2 rounded bg-blue-100 text-blue-800 text-[9px] font-bold">
                        Verified Fan
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      if (onOpenSubscribe) onOpenSubscribe();
                      setShowUserMenu(false);
                    }}
                    className={`w-full flex items-center justify-between py-2 px-3 mb-2 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                      isLight 
                        ? 'bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-200' 
                        : 'bg-gradient-to-r from-[#FACC15]/20 to-[#D97706]/20 text-[#FACC15] border-[#FACC15]/40'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Crown className={`w-4 h-4 ${isLight ? 'text-blue-600' : 'text-[#FACC15]'}`} />
                      <span>
                        {userStats?.subscriptionTier && userStats.subscriptionTier !== 'free'
                          ? `Premium Plan (${userStats.subscriptionTier.toUpperCase()})`
                          : 'Subscribe for Insights'}
                      </span>
                    </div>
                    <ChevronDown className="w-3.5 h-3.5 -rotate-90 text-blue-600" />
                  </button>

                  <button
                    onClick={() => {
                      if (onOpenBadges) onOpenBadges();
                      setShowUserMenu(false);
                    }}
                    className={`w-full flex items-center justify-between py-2 px-3 mb-2 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                      isLight 
                        ? 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200' 
                        : 'bg-[#161C28] hover:bg-[#20293C] text-[#FACC15] border-[#2A354A]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Award className={`w-4 h-4 ${isLight ? 'text-blue-600' : 'text-[#FACC15]'}`} />
                      <span>My Badges ({earnedBadges.length})</span>
                    </div>
                    <ChevronDown className={`w-3.5 h-3.5 -rotate-90 ${isLight ? 'text-slate-400' : 'text-[#94A3B8]'}`} />
                  </button>

                  <button
                    onClick={() => {
                      logout();
                      setShowUserMenu(false);
                    }}
                    className="w-full flex items-center justify-center gap-2 py-2 px-3 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl transition-all cursor-pointer"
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
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#EA4335] via-[#FBBC05] to-[#34A853] p-[1.5px] hover:shadow-md transition-all cursor-pointer group shrink-0"
              title="Sign in with Gmail / Google Account"
            >
              <div className={`w-full h-full rounded-full px-3 py-1 flex items-center gap-2 transition-all ${
                isLight ? 'bg-white group-hover:bg-slate-50' : 'bg-[#0D111A] group-hover:bg-[#161C28]'
              }`}>
                {/* Google Multi-Color Icon SVG */}
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span className={`text-xs font-black whitespace-nowrap ${
                  isLight ? 'text-slate-800' : 'text-white'
                }`}>
                  Sign in with <span className="text-emerald-600">Gmail</span>
                </span>
              </div>
            </button>
          )}

        </div>

      </div>

      {/* Mobile Drawer Dropdown Menu */}
      {mobileMenuOpen && (
        <div className={`xl:hidden border-b px-4 py-4 space-y-4 animate-in slide-in-from-top duration-200 ${
          isLight ? 'bg-white border-slate-200' : 'bg-[#0D111A] border-[#222B3D]'
        }`}>
          {/* Mobile Search input */}
          <div className="md:hidden relative">
            <Search className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 ${isLight ? 'text-slate-400' : 'text-[#94A3B8]'}`} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search matches, streams, teams..."
              className={`w-full text-sm rounded-xl pl-10 pr-4 py-2 outline-none border ${
                isLight ? 'bg-slate-100 border-slate-200 text-slate-900 placeholder-slate-400' : 'bg-[#161C28] border-[#2A354A] text-white placeholder-[#64748B]'
              }`}
            />
          </div>

          {/* Mobile Navigation Links */}
          <div className="space-y-1.5">
            <div className={`text-[11px] font-extrabold uppercase tracking-wider px-1 mb-2 ${isLight ? 'text-slate-500' : 'text-[#64748B]'}`}>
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
                      ? isLight 
                        ? 'bg-blue-600 text-white font-bold shadow-md' 
                        : 'bg-gradient-to-r from-[#EAB308] to-[#CA8A04] text-black font-bold shadow-md'
                      : isLight 
                        ? 'bg-slate-100 text-slate-800 hover:bg-slate-200' 
                        : 'bg-[#161C28] text-[#CBD5E1] hover:bg-[#20293C] hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-base">{s.icon}</span>
                    <span>{s.label}</span>
                  </div>
                  {s.liveCount && (
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      isActive 
                        ? isLight ? 'bg-white text-blue-700' : 'bg-black text-[#FACC15]' 
                        : 'bg-[#EF4444] text-white'
                    }`}>
                      {s.liveCount} LIVE
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Mobile Quick Action Buttons */}
          <div className={`pt-3 border-t space-y-2 ${isLight ? 'border-slate-200' : 'border-[#1E2638]'}`}>
            
            {/* Mobile Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-bold border transition-all ${
                isLight ? 'bg-slate-100 border-slate-300 text-slate-800' : 'bg-[#161C28] border-[#2A354A] text-amber-400'
              }`}
            >
              <div className="flex items-center gap-2">
                {isLight ? <Moon className="w-4 h-4 text-blue-600" /> : <Sun className="w-4 h-4 text-amber-400" />}
                <span>Theme Mode: {isLight ? 'Light (White & Blue)' : 'Dark Mode'}</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-mono">
                {isLight ? 'Light Active' : 'Dark Active'}
              </span>
            </button>

            {/* Mobile Auth Button */}
            {user ? (
              <div className={`flex items-center justify-between p-2.5 rounded-xl border ${
                isLight ? 'bg-slate-50 border-slate-200' : 'bg-[#161C28] border-[#2A354A]'
              }`}>
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <div className="w-8 h-8 rounded-full bg-blue-600 p-[1px] shrink-0">
                    <SafeImage
                      src={user.photoURL || ''}
                      alt={user.displayName || 'User'}
                      fallbackType="user"
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                  <div className="overflow-hidden">
                    <div className={`text-xs font-bold truncate ${isLight ? 'text-slate-900' : 'text-white'}`}>{user.displayName || 'SportStreamX Fan'}</div>
                    <div className={`text-[10px] truncate ${isLight ? 'text-slate-500' : 'text-[#94A3B8]'}`}>{user.email}</div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="p-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer"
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
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-blue-50 text-blue-700 border border-blue-200 text-xs font-bold"
            >
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span>AI Match Insights</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};


