import React, { useState, useEffect } from 'react';
import { SportType, MatchDetails, StandingItem } from './types';
import { MOCK_IPL_MATCH, MOCK_FOOTBALL_MATCH, MOCK_TRINIDAD_360TV_MATCH, MOCK_IPL_STANDINGS, ALL_LIVE_MATCHES } from './data/mockData';
import { Navbar } from './components/Navbar';
import { LiveTickerBar } from './components/LiveTickerBar';
import { VideoPlayer } from './components/VideoPlayer';
import { CricketPitchRadar } from './components/CricketPitchRadar';
import { MatchStatsAndCharts } from './components/MatchStatsAndCharts';
import { BallByBallCommentaryFeed } from './components/BallByBallCommentary';
import { LiveChatFanHub } from './components/LiveChatFanHub';
import { IplStandingsTable } from './components/IplStandingsTable';
import { PlayerPerformanceCards } from './components/PlayerPerformanceCards';
import { HighlightsVault } from './components/HighlightsVault';
import { AiMatchInsightsModal } from './components/AiMatchInsightsModal';
import { StreamHubSelector } from './components/StreamHubSelector';
import { SafeImage } from './components/SafeImage';
import { UserBadgesModal } from './components/UserBadgesModal';
import { BadgeUnlockedToast } from './components/BadgeUnlockedToast';
import { SubscribePremiumModal } from './components/SubscribePremiumModal';
import { SubscribePremiumBanner } from './components/SubscribePremiumBanner';
import { ShareMatchModal } from './components/ShareMatchModal';
import { GmailLoginModal } from './components/GmailLoginModal';
import { useAuth } from './context/AuthContext';
import { Radio, Flame, Sparkles, Trophy, Tv, LayoutDashboard, Share2, AlertCircle } from 'lucide-react';

export default function App() {
  const { latestUnlockedBadge, clearUnlockedModal, notifyInsightOpened } = useAuth();
  const [activeSport, setActiveSport] = useState<SportType>('cricket');
  const [currentMatch, setCurrentMatch] = useState<MatchDetails>(MOCK_IPL_MATCH);
  const [standings, setStandings] = useState<StandingItem[]>(MOCK_IPL_STANDINGS);
  const [searchQuery, setSearchQuery] = useState('');
  const [cheerCount, setCheerCount] = useState(128450);
  const [activeStreamIndex, setActiveStreamIndex] = useState(0);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [isBadgesModalOpen, setIsBadgesModalOpen] = useState(false);
  const [isSubscribeModalOpen, setIsSubscribeModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isGmailModalOpen, setIsGmailModalOpen] = useState(false);
  const [activeCenterView, setActiveCenterView] = useState<'stream' | 'pitch' | 'stats'>('stream');

  // Check URL search parameters for shared match ID on load
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const matchParam = params.get('match');
      if (matchParam) {
        handleSelectMatch(matchParam);
      }
    }
  }, []);

  const handleOpenAiInsights = () => {
    setIsAiModalOpen(true);
    notifyInsightOpened();
  };

  const handleSelectMatch = (matchId: string) => {
    const found = ALL_LIVE_MATCHES.find((m) => m.id === matchId);
    if (found) {
      setCurrentMatch(found);
      setActiveSport(found.sport);
    } else if (matchId === 'el-clasico-2026' || matchId === 'football') {
      setCurrentMatch(MOCK_FOOTBALL_MATCH);
      setActiveSport('football');
    } else {
      setCurrentMatch(MOCK_IPL_MATCH);
      setActiveSport('cricket');
    }
    setActiveStreamIndex(0);
  };

  const handleSelectSport = (sport: SportType) => {
    setActiveSport(sport);
    if (sport === 'trinidad_360tv') {
      const trinidadMatch = ALL_LIVE_MATCHES.find((m) => m.sport === 'trinidad_360tv') || MOCK_TRINIDAD_360TV_MATCH;
      setCurrentMatch(trinidadMatch);
    } else if (sport === 'football') {
      const fbMatch = ALL_LIVE_MATCHES.find((m) => m.sport === 'football') || MOCK_FOOTBALL_MATCH;
      setCurrentMatch(fbMatch);
    } else if (sport === 'cricket') {
      const cricMatch = ALL_LIVE_MATCHES.find((m) => m.sport === 'cricket') || MOCK_IPL_MATCH;
      setCurrentMatch(cricMatch);
    }
    setActiveStreamIndex(0);
  };

  return (
    <div className="min-h-screen bg-[#0B0E14] text-white font-sans antialiased selection:bg-[#EAB308] selection:text-black">
      
      {/* Top Main Navbar */}
      <Navbar
        activeSport={activeSport}
        onSelectSport={handleSelectSport}
        onOpenAiInsights={handleOpenAiInsights}
        onOpenBadges={() => setIsBadgesModalOpen(true)}
        onOpenSubscribe={() => setIsSubscribeModalOpen(true)}
        onOpenGmailModal={() => setIsGmailModalOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Live Scores Ticker Bar */}
      <LiveTickerBar
        currentMatch={currentMatch}
        allMatches={ALL_LIVE_MATCHES}
        onSelectMatch={handleSelectMatch}
      />

      {/* Main Dashboard Layout Container */}
      <main className="max-w-[1700px] mx-auto px-4 lg:px-6 py-6 space-y-6">
        
        {/* Banner Announcement / Tournament Focus */}
        <div className="bg-gradient-to-r from-[#182030] via-[#121722] to-[#182030] border border-[#222D40] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-[#FACC15] to-[#EAB308] text-black shadow-[0_0_15px_rgba(234,179,8,0.4)]">
              <Trophy className="w-5 h-5 fill-black" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <SafeImage
                  src={currentMatch.team1.logo}
                  alt={currentMatch.team1.name}
                  fallbackType="team"
                  teamName={currentMatch.team1.name}
                  shortName={currentMatch.team1.shortName}
                  teamColor={currentMatch.team1.color}
                  className="w-5 h-5 rounded-md object-contain shrink-0"
                />
                <span className="font-extrabold text-xs text-[#FDE047]">{currentMatch.team1.shortName}</span>
                <span className="text-[#64748B] font-black text-xs">VS</span>
                <SafeImage
                  src={currentMatch.team2.logo}
                  alt={currentMatch.team2.name}
                  fallbackType="team"
                  teamName={currentMatch.team2.name}
                  shortName={currentMatch.team2.shortName}
                  teamColor={currentMatch.team2.color}
                  className="w-5 h-5 rounded-md object-contain shrink-0"
                />
                <span className="font-extrabold text-xs text-white">{currentMatch.team2.shortName}</span>
                <span className="text-xs text-[#64748B]">•</span>
                <span className="font-black text-sm uppercase text-white tracking-wide">
                  {currentMatch.sport === 'trinidad_360tv'
                    ? '📺 360TV TRINIDAD STREAM NETWORK'
                    : currentMatch.sport === 'cricket'
                    ? '🏏 TATA IPL 2026'
                    : '⚽ EUROPEAN FOOTBALL HUB'}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#EF4444] text-white text-[10px] font-black uppercase animate-pulse">
                  {currentMatch.tournament}
                </span>
              </div>
              <p className="text-xs text-[#94A3B8] mt-0.5">
                {currentMatch.team1.name} vs {currentMatch.team2.name} • {currentMatch.venue}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsShareModalOpen(true)}
              className="px-3 py-1.5 rounded-lg text-xs font-extrabold bg-gradient-to-r from-[#1A2234] to-[#242F47] border border-[#2A354A] hover:border-[#FACC15] text-[#FACC15] hover:text-white transition-all cursor-pointer flex items-center gap-1.5 shadow-sm"
              title="Share match link or embed"
            >
              <Share2 className="w-3.5 h-3.5 text-[#FACC15]" />
              <span>Share Match</span>
            </button>
            <button
              onClick={() => setActiveCenterView('stream')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeCenterView === 'stream'
                  ? 'bg-[#EAB308] text-black shadow font-extrabold'
                  : 'bg-[#1A2234] border border-[#2A354A] text-[#94A3B8] hover:text-white'
              }`}
            >
              📹 Video Feed
            </button>
            <button
              onClick={() => setActiveCenterView('pitch')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeCenterView === 'pitch'
                  ? 'bg-[#EAB308] text-black shadow font-extrabold'
                  : 'bg-[#1A2234] border border-[#2A354A] text-[#94A3B8] hover:text-white'
              }`}
            >
              🎯 Pitch Telemetry & Delivery Stats
            </button>
            <button
              onClick={() => setActiveCenterView('stats')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeCenterView === 'stats'
                  ? 'bg-[#10B981] text-black shadow font-black border border-[#10B981]'
                  : 'bg-[#10B981]/20 border border-[#10B981]/50 text-[#34D399] hover:bg-[#10B981] hover:text-black'
              }`}
            >
              📊 High-Density Match Stats
            </button>
          </div>
        </div>

        {/* Stage Grid: Left Main Stage (Stream/Pitch) & Right Intelligence Hub */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Main Center Stage (8 Cols on LG) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* View Switcher Container */}
            {activeCenterView === 'stream' && (
              <VideoPlayer
                match={currentMatch}
                onCheer={() => setCheerCount((c) => c + 1)}
                cheerCount={cheerCount}
                activeStreamIndex={activeStreamIndex}
                setActiveStreamIndex={setActiveStreamIndex}
                onShareMatch={() => setIsShareModalOpen(true)}
              />
            )}

            {activeCenterView === 'pitch' && (
              <CricketPitchRadar match={currentMatch} />
            )}

            {activeCenterView === 'stats' && (
              <MatchStatsAndCharts match={currentMatch} />
            )}

            {/* Stream Hub Selector (Cricket & Football Streams Switcher) */}
            <StreamHubSelector
              matches={ALL_LIVE_MATCHES}
              currentMatch={currentMatch}
              onSelectMatch={handleSelectMatch}
            />

            {/* Current Pitch Batsmen & Squads */}
            <PlayerPerformanceCards match={currentMatch} />

            {/* Replay Highlights Vault */}
            <HighlightsVault />

          </div>

          {/* Right Panel Intelligence & Fan Hub (4 Cols on LG) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Ball-by-Ball Live Commentary */}
            <BallByBallCommentaryFeed
              match={currentMatch}
              onOpenAiSummary={() => setIsAiModalOpen(true)}
            />

            {/* Win Probability Chart Component */}
            <MatchStatsAndCharts match={currentMatch} />

            {/* Live Chat & Fan Reactions */}
            <LiveChatFanHub />

          </div>

        </div>

        {/* Subscribe for Premium Insights Banner */}
        <SubscribePremiumBanner
          onOpenSubscribe={() => setIsSubscribeModalOpen(true)}
        />

        {/* Bottom IPL 2026 Points Table */}
        <div className="mt-8">
          <IplStandingsTable standings={standings} />
        </div>

      </main>

      {/* AI Match Tactical Assistant Modal */}
      <AiMatchInsightsModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        match={currentMatch}
        onOpenSubscribe={() => setIsSubscribeModalOpen(true)}
      />

      {/* Fan Achievements & Badges Modal */}
      <UserBadgesModal
        isOpen={isBadgesModalOpen}
        onClose={() => setIsBadgesModalOpen(false)}
      />

      {/* Subscribe for Premium Insights Modal */}
      <SubscribePremiumModal
        isOpen={isSubscribeModalOpen}
        onClose={() => setIsSubscribeModalOpen(false)}
      />

      {/* Share Match Modal */}
      <ShareMatchModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        match={currentMatch}
      />

      {/* Gmail Account Modal */}
      <GmailLoginModal
        isOpen={isGmailModalOpen}
        onClose={() => setIsGmailModalOpen(false)}
      />

      {/* Real-time Badge Unlock Celebration Toast */}
      <BadgeUnlockedToast
        badge={latestUnlockedBadge}
        onClose={clearUnlockedModal}
      />

      {/* Footer */}
      <footer className="border-t border-[#1E2638] bg-[#0A0D13] py-8 text-center text-xs text-[#64748B] mt-12">
        <div className="max-w-[1700px] mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-white uppercase italic">
              SPORT<span className="text-[#FACC15]">STREAM</span> X
            </span>
            <span>• Ultimate Live Sports Match Center & IPL 2026 Dashboard</span>
          </div>
          <div>
            API Key Integrated: <code className="text-[#FACC15] font-mono">e94a...0694</code>
          </div>
        </div>
      </footer>

    </div>
  );
}
