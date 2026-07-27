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
  ShieldCheck
} from 'lucide-react';
import { SportType } from '../types';
import { SafeImage } from './SafeImage';

interface NavbarProps {
  activeSport: SportType;
  onSelectSport: (sport: SportType) => void;
  onOpenAiInsights: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSport,
  onSelectSport,
  onOpenAiInsights,
  searchQuery,
  setSearchQuery,
}) => {
  const [isMuted, setIsMuted] = useState(false);
  const [quality, setQuality] = useState('4K HDR');
  const [showQualityMenu, setShowQualityMenu] = useState(false);

  const sportsList: { id: SportType; label: string; icon: string; liveCount?: number }[] = [
    { id: 'cnc3_trinidad', label: 'CNC3 Trinidad Sports', icon: '🇹🇹', liveCount: 1 },
    { id: 'trinidad_360tv', label: '360TV Trinidad Stream', icon: '📺', liveCount: 1 },
    { id: 'cricket', label: 'IPL 2025 Cricket', icon: '🏏', liveCount: 3 },
    { id: 'football', label: 'Football / Soccer', icon: '⚽', liveCount: 5 },
    { id: 'basketball', label: 'NBA Basketball', icon: '🏀', liveCount: 2 },
    { id: 'f1', label: 'Formula 1', icon: '🏎️', liveCount: 1 },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0B0E14]/95 backdrop-blur-md border-b border-[#222B3D] text-white">
      <div className="max-w-[1700px] mx-auto px-4 lg:px-6 h-16 flex items-center justify-between gap-4">
        
        {/* Brand Logo & Tag */}
        <div className="flex items-center gap-4 shrink-0">
          <div className="flex items-center gap-2.5 cursor-pointer group">
            {/* SportStream X Gold Metallic Logo Symbol */}
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-[#FACC15] via-[#EAB308] to-[#92400E] p-[2px] shadow-[0_0_20px_rgba(234,179,8,0.35)] group-hover:shadow-[0_0_28px_rgba(234,179,8,0.55)] transition-all">
              <div className="w-full h-full bg-[#0D111A] rounded-[10px] flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#EAB308]/20 via-transparent to-transparent" />
                <span className="font-extrabold text-2xl tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[#FDE047] via-[#FACC15] to-[#E2E8F0]">
                  X
                </span>
                {/* Subtle gold ring accent */}
                <div className="absolute -top-1 -right-1 w-4 h-4 border-2 border-[#FACC15] rounded-full animate-pulse" />
              </div>
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-1">
                <span className="font-black text-xl tracking-tight text-white uppercase italic">
                  SPORT<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FACC15] via-[#EAB308] to-[#F59E0B]">STREAM</span>
                </span>
                <span className="text-xl font-black text-[#FACC15] italic">X</span>
              </div>
              <span className="text-[10px] font-semibold text-[#94A3B8] tracking-widest uppercase -mt-1">
                IPL 2025 • ULTIMATE MATCH CENTER
              </span>
            </div>
          </div>
        </div>

        {/* Search Bar */}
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

        {/* Sports Switcher Navigation */}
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
        <div className="flex items-center gap-3">
          
          {/* AI Match Tactical Assistant Button */}
          <button
            onClick={onOpenAiInsights}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#3B82F6]/20 to-[#8B5CF6]/20 border border-[#3B82F6]/40 hover:border-[#3B82F6] text-xs font-semibold text-[#93C5FD] transition-all cursor-pointer hover:shadow-[0_0_15px_rgba(59,130,246,0.3)]"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#60A5FA] animate-spin-slow" />
            <span className="hidden sm:inline">AI Match Insights</span>
          </button>

          {/* Stream Quality Selector */}
          <div className="relative">
            <button
              onClick={() => setShowQualityMenu(!showQualityMenu)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#161C28] hover:bg-[#20293C] border border-[#2A354A] text-xs font-medium text-[#E2E8F0] rounded-lg transition-all cursor-pointer"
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
            className="p-2 bg-[#161C28] hover:bg-[#20293C] border border-[#2A354A] text-[#94A3B8] hover:text-white rounded-lg transition-all cursor-pointer"
            title={isMuted ? 'Unmute Stadium Audio' : 'Mute Audio'}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-[#EF4444]" /> : <Volume2 className="w-4 h-4 text-[#10B981]" />}
          </button>

          {/* User Profile Avatar */}
          <div className="w-9 h-9 rounded-full bg-gradient-to-r from-[#FACC15] to-[#F59E0B] p-[1.5px] cursor-pointer">
            <SafeImage
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80"
              alt="User profile"
              fallbackType="user"
              className="w-full h-full rounded-full object-cover"
            />
          </div>

        </div>

      </div>
    </header>
  );
};
