import React, { useState, useRef, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize2, 
  RotateCcw, 
  Camera, 
  Radio, 
  Flame, 
  Tv, 
  Sparkles,
  Layers,
  Globe,
  Gauge,
  Eye,
  SlidersHorizontal,
  Share2
} from 'lucide-react';
import { MatchDetails } from '../types';

interface VideoPlayerProps {
  match: MatchDetails;
  onCheer: () => void;
  cheerCount: number;
  activeStreamIndex: number;
  setActiveStreamIndex: (idx: number) => void;
  onShareMatch?: () => void;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  match,
  onCheer,
  cheerCount,
  activeStreamIndex,
  setActiveStreamIndex,
  onShareMatch,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.9);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [audioLang, setAudioLang] = useState('English (World Feed)');
  const [showOverlay, setShowOverlay] = useState(true);
  const [showAudioMenu, setShowAudioMenu] = useState(false);
  const [cheerAnim, setCheerAnim] = useState(false);
  const [showIframe, setShowIframe] = useState(true);
  const [isGraphicStatsMode, setIsGraphicStatsMode] = useState(false);

  const currentStream = match.videoStreams[activeStreamIndex] || match.videoStreams[0];

  const getEmbedUrl = () => {
    if (!showIframe) return null;
    if (currentStream?.iframeUrl) return currentStream.iframeUrl;
    if (currentStream?.youtubeUrl && currentStream.youtubeUrl.includes('youtube.com')) {
      return 'https://www.youtube.com/embed/live_stream?channel=UC8o9T1MOn8dJ_N94pI4xG7w';
    }
    if (currentStream?.url && currentStream.url.includes('youtube.com')) {
      return 'https://www.youtube.com/embed/live_stream?channel=UC8o9T1MOn8dJ_N94pI4xG7w';
    }
    return null;
  };

  const activeEmbedUrl = getEmbedUrl();

  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.play().catch((err) => console.log('Autoplay prevented:', err));
      } else {
        videoRef.current.pause();
      }
    }
  }, [isPlaying, activeStreamIndex]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (videoRef.current) {
      videoRef.current.volume = val;
      setIsMuted(val === 0);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
      setDuration(videoRef.current.duration || 0);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const targetTime = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = targetTime;
      setCurrentTime(targetTime);
    }
  };

  const handleCheerClick = () => {
    onCheer();
    setCheerAnim(true);
    setTimeout(() => setCheerAnim(false), 800);
  };

  const handleFullscreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      }
    }
  };

  const audioOptions = [
    'English (World Feed)',
    'Hindi (Star Sports Studio)',
    'Tamil (IPL Broadcaster)',
    'Spanish (La Liga HD)',
    'Stadium Ambience (No Commentary)'
  ];

  return (
    <div className="relative bg-[#000000] rounded-2xl overflow-hidden border border-[#222D40] shadow-[0_0_40px_rgba(0,0,0,0.8)] group">
      
      {/* Video / Embed Stream / Graphic Stats Mode element */}
      <div className="relative aspect-video w-full bg-black flex items-center justify-center overflow-hidden">
        {isGraphicStatsMode ? (
          /* Live Graphic Broadcast Simulator for Non-Streamers */
          <div className="w-full h-full bg-gradient-to-br from-[#0B0E14] via-[#121824] to-[#0B0E14] p-4 sm:p-6 flex flex-col justify-between relative overflow-hidden border-2 border-[#EAB308]/30">
            {/* Background Field Lines Graphic Effect */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FACC15_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

            {/* Top Bar Banner */}
            <div className="flex items-center justify-between z-10">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md bg-[#FACC15] text-black font-extrabold text-[10px] uppercase tracking-wider flex items-center gap-1">
                  <Gauge className="w-3 h-3" />
                  HIGH-DENSITY STATS MODE ACTIVE
                </span>
                <span className="text-xs font-mono text-[#38BDF8] hidden sm:inline">NO VIDEO STREAM REQUIRED</span>
              </div>
              <button
                onClick={() => setIsGraphicStatsMode(false)}
                className="px-2.5 py-1 rounded bg-[#1E293B] hover:bg-[#334155] text-white text-xs font-bold transition-all border border-[#334155]"
              >
                📹 Return to Video Feed
              </button>
            </div>

            {/* Main Scoreboard Center Display */}
            <div className="z-10 my-auto text-center space-y-3">
              <div className="text-[11px] font-extrabold text-[#FACC15] uppercase tracking-widest">
                {match.tournament} • {match.venue}
              </div>

              <div className="flex items-center justify-center gap-4 sm:gap-12">
                {/* Team 1 */}
                <div className="text-center">
                  <div className="text-base sm:text-2xl font-black text-white">{match.team1.shortName}</div>
                  <div className="text-xl sm:text-4xl font-black text-[#FDE047] font-mono mt-1">{match.team1Score}</div>
                </div>

                <div className="text-lg sm:text-2xl font-black text-[#64748B]">VS</div>

                {/* Team 2 */}
                <div className="text-center">
                  <div className="text-base sm:text-2xl font-black text-white">{match.team2.shortName}</div>
                  <div className="text-xl sm:text-4xl font-black text-white font-mono mt-1">{match.team2Score}</div>
                </div>
              </div>

              <div className="inline-block bg-[#1A2234] border border-[#2A354A] px-4 py-1.5 rounded-full text-xs font-bold text-white shadow-lg">
                {match.statusDetail}
              </div>

              {/* On-Crease Performers Quick Matrix */}
              {match.currentBatsmen && match.currentBatsmen.length > 0 && (
                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-xl mx-auto text-left text-xs">
                  {match.currentBatsmen.map((b) => (
                    <div key={b.id} className="bg-[#0B0E14]/90 border border-[#222D40] p-2 rounded-lg flex items-center justify-between">
                      <div>
                        <div className="font-bold text-white flex items-center gap-1">
                          <span>{b.name}</span>
                          {b.isBatting && <span className="text-[9px] bg-[#EAB308] text-black px-1 rounded">🏏 STRIKE</span>}
                        </div>
                        <div className="text-[10px] text-[#94A3B8]">SR: {b.strikeRate}</div>
                      </div>
                      <div className="font-mono text-sm font-black text-[#FDE047]">
                        {b.runs} <span className="text-xs text-[#94A3B8]">({b.balls})</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Bottom Match Ticker */}
            <div className="z-10 flex items-center justify-between bg-[#0B0E14]/80 p-2 rounded-xl border border-[#222D40] text-xs">
              <span className="text-[#94A3B8] font-bold">Recent Balls:</span>
              <div className="flex items-center gap-1">
                {match.recentBalls?.map((b, i) => (
                  <span
                    key={i}
                    className={`px-2 py-0.5 rounded font-mono font-extrabold text-xs ${
                      b === '6' ? 'bg-[#FACC15] text-black' : b === '4' ? 'bg-[#38BDF8] text-black' : b === 'W' ? 'bg-[#EF4444] text-white' : 'bg-[#1E293B] text-white'
                    }`}
                  >
                    {b}
                  </span>
                ))}
              </div>
              <span className="text-[#10B981] font-mono font-bold hidden sm:inline">CRR: {match.currentRunRate || '9.17'}</span>
            </div>
          </div>
        ) : activeEmbedUrl || (currentStream.iframeUrl && showIframe) ? (
          <div className="relative w-full h-full">
            <iframe
              src={activeEmbedUrl || currentStream.iframeUrl}
              title={currentStream.label}
              className="w-full h-full border-0 z-10"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />

            {/* If YouTube shows 'Video unavailable' notice overlay */}
            <div className="absolute bottom-4 left-4 right-4 z-30 pointer-events-auto bg-[#0B0E14]/95 backdrop-blur-md px-3.5 py-2 rounded-xl border border-[#FACC15]/40 flex flex-wrap items-center justify-between gap-2 shadow-2xl">
              <div className="flex items-center gap-2 text-xs text-[#CBD5E1]">
                <span className="w-2 h-2 rounded-full bg-[#EF4444] animate-ping shrink-0" />
                <span>If YouTube displays <strong className="text-white">"Video unavailable"</strong> or embedding is restricted:</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => setShowIframe(false)}
                  className="px-3 py-1 bg-gradient-to-r from-[#FACC15] to-[#EAB308] hover:from-[#FDE047] hover:to-[#FACC15] text-black font-extrabold text-xs rounded-lg transition-all shadow-md cursor-pointer flex items-center gap-1"
                >
                  <span>🎬 Switch to HD Video Placeholder</span>
                </button>
                <button
                  onClick={() => setIsGraphicStatsMode(true)}
                  className="px-3 py-1 bg-[#10B981] hover:bg-[#059669] text-black font-extrabold text-xs rounded-lg transition-all shadow-md cursor-pointer flex items-center gap-1"
                >
                  <span>📊 Graphic Stats Mode</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="relative w-full h-full">
            <video
              ref={videoRef}
              src={currentStream.url}
              poster={currentStream.thumbnail}
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleTimeUpdate}
              loop
              playsInline
              className="w-full h-full object-cover cursor-pointer"
              onClick={togglePlay}
            />
            {/* HD Video Placeholder Active Badge */}
            <div className="absolute top-14 left-4 z-20 pointer-events-none bg-[#059669]/90 backdrop-blur-md px-2.5 py-1 rounded-md border border-[#34D399]/40 text-white text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
              <span>🎬 HD STADIUM VIDEO PLACEHOLDER ACTIVE</span>
            </div>
          </div>
        )}

        {/* Live Top Overlay Info Bar */}
        {showOverlay && (
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-auto z-20">
            {/* Live Indicator + Quality Badge */}
            <div className="flex items-center gap-2 bg-[#0B0E14]/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-[#222D40]">
              <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#EF4444] text-white font-extrabold text-[10px] tracking-wider uppercase">
                <Radio className="w-3 h-3" />
                LIVE
              </span>
              <span className="text-xs font-bold text-[#FACC15]">{match.tournament}</span>
              <span className="text-xs text-[#94A3B8]">•</span>
              <span className="text-xs font-medium text-white">{match.statusDetail}</span>
            </div>

            {/* Viewers & Stream Quality */}
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-[#0B0E14]/80 backdrop-blur-md rounded-full border border-[#222D40] text-xs text-[#94A3B8]">
                <Eye className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span className="font-bold text-white">{(match.viewersCount / 1000000).toFixed(2)}M</span>
                <span>watching</span>
              </div>

              <span className="px-2.5 py-1 bg-[#EAB308]/20 border border-[#EAB308]/50 text-[#FACC15] font-black text-xs rounded-full">
                {currentStream.quality}
              </span>
            </div>
          </div>
        )}

        {/* Dynamic Interactive Score Pin Card Overlay */}
        {showOverlay && (
          <div className="absolute bottom-16 left-4 bg-[#0D111A]/90 backdrop-blur-md border border-[#222D40] rounded-xl p-3 shadow-2xl z-20 hidden md:block max-w-sm">
            <div className="flex items-center justify-between gap-4 mb-1.5">
              <span className="text-[10px] font-extrabold tracking-wider text-[#FACC15] uppercase">
                MATCH SCOREBOARD
              </span>
              <span className="text-[10px] text-[#94A3B8] font-mono">LATENCY: 0.8s</span>
            </div>

            <div className="flex items-center justify-between gap-6">
              {/* Team 1 */}
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#FACC15]" />
                <div>
                  <div className="text-xs font-bold text-white">{match.team1.shortName}</div>
                  <div className="text-sm font-black text-[#FDE047] font-mono">{match.team1Score}</div>
                </div>
              </div>

              <div className="text-xs font-extrabold text-[#64748B]">VS</div>

              {/* Team 2 */}
              <div className="flex items-center gap-2 text-right">
                <div>
                  <div className="text-xs font-bold text-white">{match.team2.shortName}</div>
                  <div className="text-sm font-black text-white font-mono">{match.team2Score}</div>
                </div>
                <div className="w-3 h-3 rounded-full bg-[#2563EB]" />
              </div>
            </div>

            {match.recentBalls && (
              <div className="mt-2 pt-2 border-t border-[#1E2738] flex items-center justify-between text-[11px]">
                <span className="text-[#94A3B8]">Recent Over:</span>
                <div className="flex items-center gap-1 font-bold">
                  {match.recentBalls.map((b, i) => (
                    <span
                      key={i}
                      className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${
                        b === '6'
                          ? 'bg-[#EAB308] text-black font-extrabold'
                          : b === '4'
                          ? 'bg-[#38BDF8] text-black'
                          : b === 'W'
                          ? 'bg-[#EF4444] text-white font-black'
                          : 'bg-[#1E293B] text-white'
                      }`}
                    >
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Play/Pause Large Overlay Button on Hover */}
        {!isPlaying && (
          <button
            onClick={togglePlay}
            className="absolute z-30 p-5 rounded-full bg-[#EAB308]/90 text-black shadow-[0_0_30px_rgba(234,179,8,0.8)] hover:scale-110 transition-all cursor-pointer"
          >
            <Play className="w-8 h-8 fill-black translate-x-0.5" />
          </button>
        )}

        {/* Cheer Explosion Particles Animation */}
        {cheerAnim && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-40">
            <div className="text-6xl font-black text-[#FACC15] animate-bounce drop-shadow-[0_0_20px_rgba(234,179,8,1)]">
              🔥 CHEER +1 🔥
            </div>
          </div>
        )}
      </div>

      {/* Camera Angle & Stream Switcher Bar */}
      <div className="bg-[#121722] border-t border-[#222D40] p-3 flex flex-wrap items-center justify-between gap-3">
        {/* Multi-Cam Selectors */}
        <div className="flex items-center gap-2 overflow-x-auto">
          <button
            onClick={() => setIsGraphicStatsMode(!isGraphicStatsMode)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer shrink-0 border ${
              isGraphicStatsMode
                ? 'bg-[#10B981] text-black border-[#10B981] shadow-[0_0_12px_rgba(16,185,129,0.4)]'
                : 'bg-[#FACC15]/10 text-[#FACC15] border-[#FACC15]/40 hover:bg-[#FACC15] hover:text-black'
            }`}
            title="Toggle Live Graphic Match Center for non-streamers"
          >
            <Gauge className="w-3.5 h-3.5" />
            <span>📊 Live Graphic Stats Mode</span>
          </button>

          <button
            onClick={() => {
              setIsGraphicStatsMode(false);
              setShowIframe(!showIframe);
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer shrink-0 border ${
              !showIframe && !isGraphicStatsMode
                ? 'bg-[#059669] text-white border-[#34D399] shadow-[0_0_12px_rgba(5,150,105,0.4)]'
                : 'bg-[#059669]/20 text-[#34D399] border-[#059669]/50 hover:bg-[#059669] hover:text-white'
            }`}
            title="Switch between YouTube iframe embed and HD Video Placeholder"
          >
            <Play className="w-3.5 h-3.5" />
            <span>🎬 {showIframe ? 'Switch to HD Video Placeholder' : 'Switch to YouTube Embed'}</span>
          </button>

          <span className="text-xs font-bold text-[#94A3B8] flex items-center gap-1 uppercase tracking-wider shrink-0 ml-1">
            <Camera className="w-3.5 h-3.5 text-[#FACC15]" />
            CAM:
          </span>

          {match.videoStreams.map((st, idx) => {
            const isSelected = activeStreamIndex === idx;
            return (
              <button
                key={st.id}
                onClick={() => {
                  setActiveStreamIndex(idx);
                  if (st.iframeUrl) {
                    setShowIframe(true);
                  } else {
                    setShowIframe(false);
                  }
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer shrink-0 ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#EAB308] to-[#CA8A04] text-black font-extrabold shadow-[0_0_12px_rgba(234,179,8,0.3)]'
                    : 'bg-[#1A2234] border border-[#2A354A] text-[#CBD5E1] hover:text-white hover:bg-[#242F47]'
                }`}
              >
                <span>{st.label}</span>
                <span className="text-[9px] px-1 bg-black/20 rounded font-mono">{st.quality}</span>
              </button>
            );
          })}

          {(currentStream.youtubeUrl || currentStream.url?.includes('youtube.com') || currentStream.label.includes('CPL') || currentStream.label.includes('YouTube')) && (
            <a
              href={currentStream.youtubeUrl || 'https://www.youtube.com/c/officialcplt20'}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FF0000] hover:bg-[#DC2626] text-white rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer shadow-[0_0_12px_rgba(255,0,0,0.4)]"
            >
              <span>🔴 Open Official CPL T20 YouTube (@officialcplt20)</span>
              <Share2 className="w-3.5 h-3.5" />
            </a>
          )}

          <a
            href="https://www.pexels.com/video/aerial-night-view-of-cricket-match-in-india-32311041/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#059669] hover:bg-[#047857] text-white rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer shadow-[0_0_12px_rgba(5,150,105,0.4)]"
          >
            <span>🎬 Pexels Cricket Aerial Night View Video</span>
            <Share2 className="w-3.5 h-3.5" />
          </a>

          {currentStream.iframeUrl && currentStream.iframeUrl.includes('360tv') && (
            <a
              href={currentStream.iframeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0284C7] hover:bg-[#0369A1] text-white rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer shadow-[0_0_12px_rgba(2,132,199,0.4)]"
            >
              <span>🇹🇹 Open 360TV Direct (360tv.vercel.app)</span>
              <Share2 className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        {/* Controls Right: Share & Cheer & Language & Overlay toggle */}
        <div className="flex items-center gap-2 shrink-0">
          
          {/* Share Match Button */}
          {onShareMatch && (
            <button
              onClick={onShareMatch}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1E293B] hover:bg-[#334155] border border-[#334155] text-white rounded-lg text-xs font-bold transition-all cursor-pointer shadow-sm hover:border-[#FACC15]"
              title="Share match link or embed code"
            >
              <Share2 className="w-3.5 h-3.5 text-[#FACC15]" />
              <span className="hidden sm:inline">Share Match</span>
            </button>
          )}

          {/* Fan Cheer Explosion Button */}
          <button
            onClick={handleCheerClick}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-[#DC2626] to-[#F97316] text-white rounded-lg text-xs font-bold hover:shadow-[0_0_15px_rgba(239,68,68,0.5)] active:scale-95 transition-all cursor-pointer"
          >
            <Flame className="w-4 h-4 fill-white" />
            <span>CHEER STADIUM ({cheerCount})</span>
          </button>

          {/* Audio Track Selector */}
          <div className="relative">
            <button
              onClick={() => setShowAudioMenu(!showAudioMenu)}
              className="flex items-center gap-1 px-2.5 py-1.5 bg-[#1A2234] border border-[#2A354A] hover:border-[#EAB308] text-xs text-white rounded-lg transition-all cursor-pointer"
              title="Audio Commentary Language"
            >
              <Globe className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span className="hidden sm:inline text-[#E2E8F0]">{audioLang.split(' ')[0]}</span>
            </button>

            {showAudioMenu && (
              <div className="absolute right-0 bottom-10 w-64 bg-[#161C28] border border-[#2A354A] rounded-xl shadow-2xl p-2 z-50">
                <div className="text-[10px] font-bold text-[#94A3B8] uppercase px-2 py-1">
                  Audio Commentary Track
                </div>
                {audioOptions.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => {
                      setAudioLang(opt);
                      setShowAudioMenu(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-xs rounded-lg transition-all cursor-pointer ${
                      audioLang === opt ? 'bg-[#EAB308] text-black font-bold' : 'text-[#CBD5E1] hover:bg-[#222D40]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Overlay Toggle */}
          <button
            onClick={() => setShowOverlay(!showOverlay)}
            className={`p-1.5 rounded-lg border text-xs transition-all cursor-pointer ${
              showOverlay ? 'bg-[#1A2234] border-[#EAB308] text-[#FACC15]' : 'bg-[#121722] border-[#222D40] text-[#64748B]'
            }`}
            title="Toggle Match Score Overlay"
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>

        </div>
      </div>

      {/* Main Player Bottom Control Bar */}
      <div className="bg-[#0B0E14] px-4 py-2 flex items-center justify-between gap-4 border-t border-[#1E2638]">
        {/* Play/Pause & Volume */}
        <div className="flex items-center gap-3">
          <button
            onClick={togglePlay}
            className="p-1.5 text-white hover:text-[#FACC15] transition-colors cursor-pointer"
          >
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
          </button>

          <div className="flex items-center gap-2 group/vol">
            <button onClick={toggleMute} className="text-[#94A3B8] hover:text-white transition-colors cursor-pointer">
              {isMuted ? <VolumeX className="w-4 h-4 text-[#EF4444]" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              className="w-16 h-1 bg-[#222D40] rounded-lg appearance-none cursor-pointer accent-[#EAB308]"
            />
          </div>

          <span className="text-xs font-mono text-[#94A3B8]">
            {Math.floor(currentTime / 60)}:{Math.floor(currentTime % 60).toString().padStart(2, '0')} / {Math.floor(duration / 60) || 0}:{Math.floor(duration % 60 || 0).toString().padStart(2, '0')}
          </span>
        </div>

        {/* Seek timeline */}
        <div className="flex-1 max-w-xl mx-2">
          <input
            type="range"
            min="0"
            max={duration || 100}
            value={currentTime}
            onChange={handleSeek}
            className="w-full h-1.5 bg-[#1E2738] rounded-lg appearance-none cursor-pointer accent-[#EAB308] hover:h-2 transition-all"
          />
        </div>

        {/* Fullscreen & Quality */}
        <div className="flex items-center gap-3 text-xs text-[#94A3B8]">
          <span className="hidden sm:inline font-mono text-[#10B981] font-bold">1080p 60fps</span>
          <button
            onClick={handleFullscreen}
            className="p-1.5 text-[#94A3B8] hover:text-white transition-colors cursor-pointer"
            title="Full Screen"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>

    </div>
  );
};
