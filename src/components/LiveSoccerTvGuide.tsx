import React, { useState } from 'react';
import { 
  Tv, 
  Search, 
  Globe, 
  Calendar, 
  ExternalLink, 
  Info, 
  Radio, 
  ChevronRight, 
  Clock, 
  MapPin, 
  ShieldCheck, 
  CheckCircle2, 
  Sparkles, 
  Filter, 
  Share2, 
  Newspaper, 
  Building2, 
  X,
  Play
} from 'lucide-react';
import { 
  SoccerTvMatch, 
  TvBroadcasterProfile, 
  TvRightsNews, 
  MOCK_SOCCER_TV_MATCHES, 
  MOCK_BROADCASTERS, 
  MOCK_TV_RIGHTS_NEWS 
} from '../data/liveSoccerTvData';
import { useTheme } from '../context/ThemeContext';

interface LiveSoccerTvGuideProps {
  onSelectMatch?: (matchId: string) => void;
}

export const LiveSoccerTvGuide: React.FC<LiveSoccerTvGuideProps> = ({ onSelectMatch }) => {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const [activeTab, setActiveTab] = useState<'schedules' | 'broadcasters' | 'leagues' | 'news'>('schedules');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<string>('ALL'); // 'ALL' | 'US' | 'GB' | 'ES' | 'CA' | 'IN' | 'TT'
  const [selectedLeagueFilter, setSelectedLeagueFilter] = useState<string>('ALL'); // 'ALL' | 'EPL' | 'UCL' | 'LALIGA' | 'SERIEA' | 'MLS'
  const [selectedDateFilter, setSelectedDateFilter] = useState<'ALL' | 'LIVE' | 'TODAY' | 'UPCOMING'>('ALL');
  const [selectedMatchModal, setSelectedMatchModal] = useState<SoccerTvMatch | null>(null);
  const [selectedBroadcasterModal, setSelectedBroadcasterModal] = useState<TvBroadcasterProfile | null>(null);

  // Countries for filter
  const countryFilters = [
    { code: 'ALL', label: 'Global (All Countries)', flag: '🌐' },
    { code: 'US', label: 'United States', flag: '🇺🇸' },
    { code: 'GB', label: 'United Kingdom', flag: '🇬🇧' },
    { code: 'ES', label: 'Spain', flag: '🇪🇸' },
    { code: 'CA', label: 'Canada', flag: '🇨🇦' },
    { code: 'IN', label: 'India', flag: '🇮🇳' },
    { code: 'TT', label: 'Trinidad & Caribbean', flag: '🇹🇹' },
  ];

  // League filters
  const leagueFilters = [
    { code: 'ALL', label: 'All Competitions' },
    { code: 'EPL', label: 'Premier League' },
    { code: 'UCL', label: 'Champions League' },
    { code: 'LALIGA', label: 'La Liga' },
    { code: 'SERIEA', label: 'Serie A' },
    { code: 'MLS', label: 'MLS' },
    { code: 'BUNDESLIGA', label: 'Bundesliga' },
  ];

  // Filtered matches logic
  const filteredMatches = MOCK_SOCCER_TV_MATCHES.filter((match) => {
    // Search query match
    const q = searchQuery.toLowerCase();
    const matchesSearch = 
      !q ||
      match.homeTeam.name.toLowerCase().includes(q) ||
      match.awayTeam.name.toLowerCase().includes(q) ||
      match.competition.toLowerCase().includes(q) ||
      match.featuredBroadcaster.toLowerCase().includes(q);

    // League filter
    const matchesLeague = selectedLeagueFilter === 'ALL' || match.competitionCode === selectedLeagueFilter;

    // Date/Status filter
    const matchesDate = 
      selectedDateFilter === 'ALL' ||
      (selectedDateFilter === 'LIVE' && match.status === 'LIVE') ||
      (selectedDateFilter === 'TODAY' && (match.status === 'LIVE' || match.status === 'UPCOMING')) ||
      (selectedDateFilter === 'UPCOMING' && match.status === 'UPCOMING');

    // Country filter
    const matchesCountry = 
      selectedCountry === 'ALL' ||
      match.tvListings.some(
        (listing) => listing.countryCode === selectedCountry || listing.countryCode === 'WW'
      );

    return matchesSearch && matchesLeague && matchesDate && matchesCountry;
  });

  return (
    <div className={`border rounded-2xl overflow-hidden shadow-lg my-6 transition-colors ${
      isLight ? 'bg-white border-slate-200 text-slate-900' : 'bg-[#0B0E14] border-[#222B3D] text-white shadow-2xl'
    }`}>
      
      {/* Live Soccer TV Top Brand Header Bar */}
      <div className={`border-b p-4 sm:p-6 ${
        isLight ? 'bg-slate-100 border-slate-200' : 'bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#0F172A] border-[#222B3D]'
      }`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Logo & Branding */}
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-2xl p-0.5 shrink-0 flex items-center justify-center ${
              isLight ? 'bg-blue-600' : 'bg-gradient-to-br from-[#10B981] via-[#059669] to-[#047857] shadow-[0_0_20px_rgba(16,185,129,0.3)]'
            }`}>
              <div className={`w-full h-full rounded-[14px] flex items-center justify-center ${isLight ? 'bg-white' : 'bg-[#090D16]'}`}>
                <Tv className={`w-6 h-6 ${isLight ? 'text-blue-600' : 'text-[#10B981]'}`} />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className={`text-xl sm:text-2xl font-black italic tracking-tight uppercase ${isLight ? 'text-slate-900' : 'text-white'}`}>
                  LIVESOCCER<span className={isLight ? 'text-blue-600' : 'text-[#10B981]'}>TV</span>.COM
                </h1>
                <span className={`px-2 py-0.5 rounded-full font-mono font-black text-[10px] tracking-wider uppercase border ${
                  isLight ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-[#10B981]/20 border-[#10B981]/40 text-[#10B981]'
                }`}>
                  OFFICIAL TV GUIDE
                </span>
              </div>
              <p className={`text-xs ${isLight ? 'text-slate-600' : 'text-[#94A3B8]'}`}>
                Global Live Football TV Schedules, Streaming Broadcast Rights & Channel Directory
              </p>
            </div>
          </div>

          {/* Quick Stats & Live Timezone */}
          <div className="flex items-center gap-3 self-start md:self-auto shrink-0">
            <div className={`px-3 py-1.5 rounded-xl border flex items-center gap-2 text-xs ${
              isLight ? 'bg-slate-200/60 border-slate-300' : 'bg-[#161D2A] border-[#2A354A]'
            }`}>
              <Clock className={`w-3.5 h-3.5 ${isLight ? 'text-blue-600' : 'text-[#10B981]'}`} />
              <span className={`font-mono ${isLight ? 'text-slate-500' : 'text-[#94A3B8]'}`}>TIMEZONE:</span>
              <span className={`font-bold font-mono ${isLight ? 'text-slate-900' : 'text-white'}`}>UTC / LOCAL</span>
            </div>

            <div className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 ${
              isLight ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-[#10B981]/15 border-[#10B981]/40 text-[#10B981]'
            }`}>
              <Radio className="w-3.5 h-3.5" />
              <span>{MOCK_SOCCER_TV_MATCHES.filter(m => m.status === 'LIVE').length} LIVE MATCHES NOW</span>
            </div>
          </div>
        </div>

        {/* Global Navigation Tabs */}
        <div className={`flex items-center gap-2 mt-6 overflow-x-auto pb-1 scrollbar-none border-t pt-4 ${
          isLight ? 'border-slate-200' : 'border-[#1E293B]'
        }`}>
          <button
            onClick={() => setActiveTab('schedules')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'schedules'
                ? isLight
                  ? 'bg-blue-600 text-white shadow-sm font-extrabold'
                  : 'bg-[#10B981] text-black shadow-[0_0_15px_rgba(16,185,129,0.4)] font-extrabold'
                : isLight
                  ? 'bg-slate-200 text-slate-700 hover:text-slate-900'
                  : 'bg-[#161D2A] text-[#94A3B8] hover:text-white border border-[#222B3D]'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>TV Schedule & Live Scores</span>
          </button>

          <button
            onClick={() => setActiveTab('broadcasters')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'broadcasters'
                ? isLight
                  ? 'bg-blue-600 text-white shadow-sm font-extrabold'
                  : 'bg-[#10B981] text-black shadow-[0_0_15px_rgba(16,185,129,0.4)] font-extrabold'
                : isLight
                  ? 'bg-slate-200 text-slate-700 hover:text-slate-900'
                  : 'bg-[#161D2A] text-[#94A3B8] hover:text-white border border-[#222B3D]'
            }`}
          >
            <Tv className="w-4 h-4" />
            <span>TV Broadcasters & Apps ({MOCK_BROADCASTERS.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('leagues')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'leagues'
                ? isLight
                  ? 'bg-blue-600 text-white shadow-sm font-extrabold'
                  : 'bg-[#10B981] text-black shadow-[0_0_15px_rgba(16,185,129,0.4)] font-extrabold'
                : isLight
                  ? 'bg-slate-200 text-slate-700 hover:text-slate-900'
                  : 'bg-[#161D2A] text-[#94A3B8] hover:text-white border border-[#222B3D]'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>Competitions & Leagues</span>
          </button>

          <button
            onClick={() => setActiveTab('news')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'news'
                ? 'bg-[#10B981] text-black shadow-[0_0_15px_rgba(16,185,129,0.4)] font-extrabold'
                : 'bg-[#161D2A] text-[#94A3B8] hover:text-white border border-[#222B3D]'
            }`}
          >
            <Newspaper className="w-4 h-4" />
            <span>TV Rights News</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="p-4 sm:p-6 space-y-6">

        {/* --- TAB 1: MATCH TV SCHEDULES --- */}
        {activeTab === 'schedules' && (
          <div className="space-y-6">
            
            {/* Filter & Search Bar */}
            <div className="bg-[#121722] border border-[#222B3D] rounded-2xl p-4 space-y-4">
              <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
                
                {/* Search Box */}
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search team, league, TV channel (e.g. Real Madrid, Peacock, Sky Sports)..."
                    className="w-full bg-[#0B0E14] border border-[#2A354A] focus:border-[#10B981] text-xs text-white placeholder-[#64748B] rounded-xl pl-10 pr-4 py-2.5 outline-none transition-all"
                  />
                </div>

                {/* Country Filter */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
                  <span className="text-[11px] font-bold text-[#94A3B8] uppercase shrink-0 flex items-center gap-1">
                    <Globe className="w-3.5 h-3.5 text-[#10B981]" />
                    <span>Country:</span>
                  </span>
                  <select
                    value={selectedCountry}
                    onChange={(e) => setSelectedCountry(e.target.value)}
                    className="bg-[#0B0E14] border border-[#2A354A] text-xs text-white rounded-xl px-3 py-2 outline-none cursor-pointer focus:border-[#10B981]"
                  >
                    {countryFilters.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.flag} {c.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Secondary Filters: League & Date */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#1E293B]">
                
                {/* League Badges Filter */}
                <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-1">
                  {leagueFilters.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => setSelectedLeagueFilter(l.code)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                        selectedLeagueFilter === l.code
                          ? 'bg-[#10B981] text-black font-extrabold'
                          : 'bg-[#182030] text-[#94A3B8] hover:text-white border border-[#222B3D]'
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>

                {/* Date/Status Quick Filters */}
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setSelectedDateFilter('ALL')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      selectedDateFilter === 'ALL' ? 'bg-[#38BDF8] text-black' : 'bg-[#182030] text-[#94A3B8]'
                    }`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setSelectedDateFilter('LIVE')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      selectedDateFilter === 'LIVE' ? 'bg-[#EF4444] text-white' : 'bg-[#182030] text-[#94A3B8]'
                    }`}
                  >
                    🔴 Live Now
                  </button>
                  <button
                    onClick={() => setSelectedDateFilter('UPCOMING')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      selectedDateFilter === 'UPCOMING' ? 'bg-[#EAB308] text-black' : 'bg-[#182030] text-[#94A3B8]'
                    }`}
                  >
                    Upcoming
                  </button>
                </div>
              </div>
            </div>

            {/* Matches Broadcast Grid */}
            {filteredMatches.length === 0 ? (
              <div className="text-center py-12 bg-[#121722] rounded-2xl border border-[#222B3D] text-[#94A3B8]">
                <Tv className="w-10 h-10 mx-auto text-[#64748B] mb-2" />
                <p className="font-bold text-white text-sm">No match broadcast listings found</p>
                <p className="text-xs">Try resetting your search query or country filter.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {filteredMatches.map((match) => (
                  <div
                    key={match.id}
                    className="bg-[#121722] hover:bg-[#161D2A] border border-[#222B3D] hover:border-[#10B981]/50 rounded-2xl p-4 sm:p-5 transition-all shadow-md group relative"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      
                      {/* Left: Competition & Teams Info */}
                      <div className="flex-1 space-y-3">
                        
                        {/* Competition Header */}
                        <div className="flex items-center justify-between sm:justify-start gap-3">
                          <span className="px-2.5 py-0.5 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 text-[#10B981] font-mono text-[10px] font-extrabold uppercase">
                            {match.competition}
                          </span>

                          <span className="text-xs font-bold font-mono text-[#94A3B8] flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-[#10B981]" />
                            {match.matchTime}
                          </span>

                          {match.status === 'LIVE' && (
                            <span className="px-2 py-0.5 rounded-full bg-[#EF4444] text-white text-[10px] font-black uppercase">
                              LIVE {match.minuteOrResult}
                            </span>
                          )}

                          {match.status === 'FINISHED' && (
                            <span className="px-2 py-0.5 rounded-full bg-[#334155] text-[#94A3B8] text-[10px] font-bold uppercase">
                              {match.minuteOrResult}
                            </span>
                          )}
                        </div>

                        {/* Teams & Scoreline */}
                        <div className="flex items-center justify-between sm:justify-start gap-6 pt-1">
                          
                          {/* Home Team */}
                          <div className="flex items-center gap-3">
                            <img
                              src={match.homeTeam.logo}
                              alt={match.homeTeam.name}
                              className="w-8 h-8 rounded-full object-cover border border-[#2A354A] group-hover:scale-105 transition-transform"
                            />
                            <span className="font-extrabold text-white text-sm sm:text-base">
                              {match.homeTeam.name}
                            </span>
                          </div>

                          {/* Score or VS */}
                          <div className="px-3 py-1 rounded-xl bg-[#0B0E14] border border-[#222B3D] font-mono font-black text-sm sm:text-base text-[#10B981]">
                            {match.score ? `${match.score.home} - ${match.score.away}` : 'VS'}
                          </div>

                          {/* Away Team */}
                          <div className="flex items-center gap-3">
                            <span className="font-extrabold text-white text-sm sm:text-base">
                              {match.awayTeam.name}
                            </span>
                            <img
                              src={match.awayTeam.logo}
                              alt={match.awayTeam.name}
                              className="w-8 h-8 rounded-full object-cover border border-[#2A354A] group-hover:scale-105 transition-transform"
                            />
                          </div>
                        </div>

                        {/* Venue & Referee */}
                        <div className="flex items-center gap-4 text-[11px] text-[#94A3B8]">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-[#10B981]" />
                            {match.venue}, {match.cityCountry}
                          </span>
                          {match.referee && (
                            <span className="hidden sm:inline text-[#64748B]">
                              • Ref: {match.referee}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Right: Featured Broadcasters & Action Buttons */}
                      <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-3 border-t lg:border-t-0 lg:border-l border-[#1E293B] pt-3 lg:pt-0 lg:pl-6 shrink-0 min-w-[220px]">
                        
                        <div className="space-y-1 text-left lg:text-right">
                          <span className="text-[10px] uppercase font-mono font-bold text-[#64748B] block">
                            Key Official Channels
                          </span>
                          <span className="text-xs font-bold text-[#10B981] block">
                            📺 {match.featuredBroadcaster}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 w-full sm:w-auto">
                          <button
                            onClick={() => setSelectedMatchModal(match)}
                            className="flex-1 sm:flex-initial px-3.5 py-2 rounded-xl bg-[#10B981] hover:bg-[#059669] text-black font-extrabold text-xs transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <Tv className="w-3.5 h-3.5" />
                            <span>Global TV Listings</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* --- TAB 2: BROADCASTERS & APPS DIRECTORY --- */}
        {activeTab === 'broadcasters' && (
          <div className="space-y-6">
            <div className="bg-[#121722] border border-[#222B3D] rounded-2xl p-4">
              <h2 className="text-base font-extrabold text-white mb-1 flex items-center gap-2">
                <Tv className="w-5 h-5 text-[#10B981]" />
                <span>Global TV Networks & Streaming Providers</span>
              </h2>
              <p className="text-xs text-[#94A3B8]">
                Explore official streaming apps, cable channels, and broadcast rights packages worldwide.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {MOCK_BROADCASTERS.map((b) => (
                <div
                  key={b.id}
                  className="bg-[#121722] hover:bg-[#161D2A] border border-[#222B3D] hover:border-[#10B981]/50 rounded-2xl p-5 transition-all shadow-md flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{b.flag}</span>
                        <div>
                          <h3 className="font-extrabold text-white text-sm">{b.name}</h3>
                          <span className="text-[10px] text-[#94A3B8] uppercase font-mono">{b.country}</span>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-[#10B981]/15 text-[#10B981] font-mono font-bold text-[10px]">
                        {b.category}
                      </span>
                    </div>

                    <p className="text-xs text-[#94A3B8] leading-relaxed line-clamp-3">
                      {b.description}
                    </p>

                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-[#64748B] uppercase font-bold block">
                        Popular Competitions
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {b.popularLeagues.map((league) => (
                          <span
                            key={league}
                            className="px-2 py-0.5 rounded-md bg-[#0B0E14] border border-[#222B3D] text-[#10B981] font-mono text-[10px] font-bold"
                          >
                            {league}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-[#1E293B] flex items-center justify-between gap-2">
                    <span className="text-[11px] text-[#94A3B8] font-bold">
                      {b.activeMatchesCount} Matches Scheduled
                    </span>
                    <a
                      href={b.officialWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-xl bg-[#1E293B] hover:bg-[#10B981] hover:text-black text-white text-xs font-bold transition-all flex items-center gap-1"
                    >
                      <span>Visit Broadcaster</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- TAB 3: LEAGUES & COMPETITIONS --- */}
        {activeTab === 'leagues' && (
          <div className="space-y-6">
            <div className="bg-[#121722] border border-[#222B3D] rounded-2xl p-4">
              <h2 className="text-base font-extrabold text-white mb-1 flex items-center gap-2">
                <Globe className="w-5 h-5 text-[#10B981]" />
                <span>Featured Leagues & Global Competitions</span>
              </h2>
              <p className="text-xs text-[#94A3B8]">
                Browse television broadcast guides organized by world soccer leagues.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { name: 'Premier League', country: 'England 🏴󠁧󠁢󠁥󠁮󠁧󠁿', channels: 'Peacock, Sky Sports, FuboTV, Optus', color: '#38003C' },
                { name: 'UEFA Champions League', country: 'Europe 🇪🇺', channels: 'Paramount+, TNT Sports, Canal+', color: '#001489' },
                { name: 'La Liga EA Sports', country: 'Spain 🇪🇸', channels: 'ESPN+, Movistar+, Premier Sports', color: '#FF4B4B' },
                { name: 'Serie A', country: 'Italy 🇮🇹', channels: 'Paramount+, DAZN Italia, TNT Sports', color: '#008FD7' },
                { name: 'Major League Soccer (MLS)', country: 'USA & Global 🇺🇸', channels: 'Apple TV MLS Season Pass, FOX', color: '#002F6C' },
                { name: 'Bundesliga', country: 'Germany 🇩🇪', channels: 'ESPN+, Sky Sport Bundesliga, DAZN', color: '#D10214' },
                { name: '360TV CPL Trinidad T20', country: 'Trinidad & Caribbean 🇹🇹', channels: '360TV Trinidad Stream, ESPN Caribbean', color: '#CE1126' },
              ].map((league) => (
                <div
                  key={league.name}
                  onClick={() => {
                    setActiveTab('schedules');
                  }}
                  className="bg-[#121722] hover:bg-[#161D2A] border border-[#222B3D] hover:border-[#10B981]/50 rounded-2xl p-5 transition-all cursor-pointer group shadow-md"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-black text-white text-base group-hover:text-[#10B981] transition-colors">
                      {league.name}
                    </span>
                    <ChevronRight className="w-5 h-5 text-[#64748B] group-hover:text-[#10B981] group-hover:translate-x-1 transition-all" />
                  </div>
                  <p className="text-xs text-[#94A3B8] mb-3">{league.country}</p>
                  <div className="px-3 py-2 rounded-xl bg-[#0B0E14] border border-[#222B3D] text-xs font-mono text-[#10B981]">
                    Broadcasters: {league.channels}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- TAB 4: TV RIGHTS NEWS --- */}
        {activeTab === 'news' && (
          <div className="space-y-6">
            <div className="bg-[#121722] border border-[#222B3D] rounded-2xl p-4">
              <h2 className="text-base font-extrabold text-white mb-1 flex items-center gap-2">
                <Newspaper className="w-5 h-5 text-[#10B981]" />
                <span>LiveSoccerTV Broadcast & TV Rights News</span>
              </h2>
              <p className="text-xs text-[#94A3B8]">
                Stay updated on streaming deals, TV schedule releases, and channel expansions.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {MOCK_TV_RIGHTS_NEWS.map((news) => (
                <div
                  key={news.id}
                  className="bg-[#121722] border border-[#222B3D] rounded-2xl overflow-hidden hover:border-[#10B981]/50 transition-all shadow-md flex flex-col justify-between"
                >
                  <img
                    src={news.imageUrl}
                    alt={news.title}
                    className="w-full h-40 object-cover"
                  />
                  <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[10px] text-[#94A3B8] font-mono">
                        <span className="text-[#10B981] font-bold uppercase">{news.category}</span>
                        <span>{news.date}</span>
                      </div>
                      <h3 className="font-extrabold text-white text-sm leading-snug">{news.title}</h3>
                      <p className="text-xs text-[#94A3B8] leading-relaxed">{news.snippet}</p>
                    </div>

                    <div className="pt-3 border-t border-[#1E293B] text-[11px] text-[#64748B] font-mono flex items-center justify-between">
                      <span>Source: {news.source}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* MATCH GLOBAL TV LISTINGS MODAL */}
      {selectedMatchModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#0D111A] border border-[#222B3D] rounded-2xl max-w-2xl w-full p-6 text-white space-y-6 relative shadow-2xl my-8">
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedMatchModal(null)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-[#161D2A] border border-[#2A354A] text-[#94A3B8] hover:text-white transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="space-y-2">
              <span className="px-2.5 py-0.5 rounded-full bg-[#10B981]/20 border border-[#10B981]/40 text-[#10B981] font-mono font-bold text-[10px] uppercase">
                {selectedMatchModal.competition}
              </span>
              <h2 className="text-xl font-black text-white flex items-center gap-2">
                <span>{selectedMatchModal.homeTeam.name}</span>
                <span className="text-[#10B981]">vs</span>
                <span>{selectedMatchModal.awayTeam.name}</span>
              </h2>
              <div className="flex items-center gap-3 text-xs text-[#94A3B8] font-mono">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#10B981]" />
                  {selectedMatchModal.matchTime}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#10B981]" />
                  {selectedMatchModal.venue}
                </span>
              </div>
            </div>

            {/* TV Listings by Country */}
            <div className="space-y-4">
              <h3 className="text-xs font-mono font-bold text-[#10B981] uppercase tracking-wider flex items-center gap-2 border-b border-[#1E293B] pb-2">
                <Globe className="w-4 h-4" />
                <span>Official Global TV Broadcasters & Apps</span>
              </h3>

              <div className="space-y-3 max-h-[350px] overflow-y-auto pr-2 scrollbar-thin">
                {selectedMatchModal.tvListings.map((listing) => (
                  <div
                    key={listing.country}
                    className="bg-[#121722] border border-[#222B3D] rounded-xl p-3.5 space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-extrabold text-white flex items-center gap-2">
                        <span>{listing.flagEmoji}</span>
                        <span>{listing.country}</span>
                      </span>
                      <span className="text-[10px] text-[#64748B] font-mono">
                        {listing.channels.length} Official Providers
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {listing.channels.map((chan) => (
                        <div
                          key={chan.name}
                          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0B0E14] border border-[#2A354A] text-xs"
                        >
                          <span className="font-bold text-[#10B981]">{chan.name}</span>
                          <span className="px-1.5 py-0.2 rounded bg-[#1E293B] text-[9px] text-[#94A3B8] font-mono">
                            {chan.type}
                          </span>
                          {chan.directUrl && (
                            <a
                              href={chan.directUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#38BDF8] hover:underline text-[10px] flex items-center gap-0.5 ml-1"
                            >
                              <span>Watch</span>
                              <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-[#1E293B] flex items-center justify-between text-xs text-[#94A3B8]">
              <span className="flex items-center gap-1.5 text-[#10B981] font-bold">
                <ShieldCheck className="w-4 h-4" />
                Verified Official Broadcaster Rights
              </span>
              <button
                onClick={() => setSelectedMatchModal(null)}
                className="px-4 py-2 rounded-xl bg-[#10B981] text-black font-extrabold hover:bg-[#059669] transition-all cursor-pointer"
              >
                Close Listing
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
