import React, { useState } from 'react';
import { MatchDetails, SportType } from '../types';
import { Tv, Radio, Eye, Camera, Play, Sparkles, Trophy, Zap } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface StreamHubSelectorProps {
  matches: MatchDetails[];
  currentMatch: MatchDetails;
  onSelectMatch: (matchId: string) => void;
}

export const StreamHubSelector: React.FC<StreamHubSelectorProps> = ({
  matches,
  currentMatch,
  onSelectMatch,
}) => {
  const [filterSport, setFilterSport] = useState<'all' | 'cricket' | 'football' | 'trinidad_360tv' | 'cnc3_trinidad'>('all');

  const filteredMatches = matches.filter((m) => {
    if (filterSport === 'all') return true;
    return m.sport === filterSport;
  });

  return (
    <div id="stream-hub-section" className="bg-gradient-to-b from-[#121722] to-[#0A0D13] border border-[#222D40] rounded-2xl p-5 shadow-2xl space-y-4">
      
      {/* Stream Hub Header & Filter Tabs */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#1E2638] pb-4">
        
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-[#EAB308] to-[#CA8A04] text-black shadow-[0_0_15px_rgba(234,179,8,0.3)]">
            <Tv className="w-5 h-5 fill-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-extrabold text-white tracking-wide uppercase italic">
                SPORTSTREAM <span className="text-[#FACC15]">X HUB</span>
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-[#EF4444] text-white text-[10px] font-black uppercase tracking-wider flex items-center gap-1 animate-pulse">
                <Radio className="w-2.5 h-2.5" />
                {filteredMatches.length} LIVE STREAMS
              </span>
            </div>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              Select any live Cricket, Football or 360TV Trinidad stream with 4K HDR quality
            </p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 bg-[#0B0E14] p-1 rounded-xl border border-[#1E2738]">
          <button
            onClick={() => setFilterSport('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              filterSport === 'all'
                ? 'bg-[#EAB308] text-black shadow'
                : 'text-[#94A3B8] hover:text-white'
            }`}
          >
            🌐 All Streams ({matches.length})
          </button>
          <button
            onClick={() => setFilterSport('cnc3_trinidad')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              filterSport === 'cnc3_trinidad'
                ? 'bg-[#EAB308] text-black shadow'
                : 'text-[#94A3B8] hover:text-white'
            }`}
          >
            <span>🇹🇹 CNC3 Trinidad</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded bg-black/20 font-bold">
              {matches.filter((m) => m.sport === 'cnc3_trinidad').length}
            </span>
          </button>
          <button
            onClick={() => setFilterSport('trinidad_360tv')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              filterSport === 'trinidad_360tv'
                ? 'bg-[#EAB308] text-black shadow'
                : 'text-[#94A3B8] hover:text-white'
            }`}
          >
            <span>📺 360TV Trinidad</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded bg-black/20 font-bold">
              {matches.filter((m) => m.sport === 'trinidad_360tv').length}
            </span>
          </button>
          <button
            onClick={() => setFilterSport('cricket')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              filterSport === 'cricket'
                ? 'bg-[#EAB308] text-black shadow'
                : 'text-[#94A3B8] hover:text-white'
            }`}
          >
            <span>🏏 Cricket</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded bg-black/20">
              {matches.filter((m) => m.sport === 'cricket').length}
            </span>
          </button>
          <button
            onClick={() => setFilterSport('football')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              filterSport === 'football'
                ? 'bg-[#EAB308] text-black shadow'
                : 'text-[#94A3B8] hover:text-white'
            }`}
          >
            <span>⚽ Football</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded bg-black/20">
              {matches.filter((m) => m.sport === 'football').length}
            </span>
          </button>
        </div>

      </div>

      {/* CNC3 Trinidad & 360TV Trinidad Connection Banners */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* CNC3 Trinidad Banner */}
        <div className="bg-gradient-to-r from-[#DC2626]/20 via-[#0B0E14] to-[#2563EB]/20 border border-[#DC2626]/40 p-3.5 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#DC2626] text-white font-extrabold flex items-center justify-center text-xl shadow-[0_0_15px_rgba(220,38,38,0.5)] shrink-0">
              🇹🇹
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black text-[#FACC15] uppercase tracking-wider">CNC3 TRINIDAD SPORTS TELEVISION</span>
                <span className="px-2 py-0.5 rounded bg-[#10B981]/20 border border-[#10B981]/40 text-[#34D399] text-[10px] font-bold uppercase">
                  LIVE & CONNECTED
                </span>
              </div>
              <p className="text-xs text-[#CBD5E1] mt-0.5">
                Official Guardian Media feed linked from <span className="text-[#38BDF8] font-bold">www.cnc3.co.tt/sports</span> — T&T Red Force, SSFL Football & Trinidad sports news!
              </p>
            </div>
          </div>

          <a
            href="https://www.cnc3.co.tt/sports/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-1.5 bg-gradient-to-r from-[#DC2626] to-[#991B1B] hover:from-[#EF4444] hover:to-[#DC2626] text-white rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 shadow-[0_0_12px_rgba(220,38,38,0.4)]"
          >
            <span>Visit CNC3 Sports</span>
            <Zap className="w-3.5 h-3.5 text-[#FACC15] fill-[#FACC15]" />
          </a>
        </div>

        {/* 360TV Trinidad Banner */}
        <div className="bg-gradient-to-r from-[#0284C7]/20 via-[#0B0E14] to-[#DC2626]/20 border border-[#0284C7]/40 p-3.5 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#0284C7] text-white font-extrabold flex items-center justify-center text-xl shadow-[0_0_15px_rgba(2,132,199,0.5)] shrink-0">
              📺
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black text-[#FACC15] uppercase tracking-wider">360TV TRINIDAD STREAM NETWORK</span>
                <span className="px-2 py-0.5 rounded bg-[#10B981]/20 border border-[#10B981]/40 text-[#34D399] text-[10px] font-bold uppercase">
                  ACTIVE
                </span>
              </div>
              <p className="text-xs text-[#CBD5E1] mt-0.5">
                Live broadcast stream from <span className="text-[#38BDF8] font-bold">360tv.vercel.app</span> — Trinbago Knight Riders, CPL T20 & Caribbean live streams!
              </p>
            </div>
          </div>

          <a
            href="https://360tv.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-1.5 bg-gradient-to-r from-[#0284C7] to-[#0369A1] hover:from-[#38BDF8] hover:to-[#0284C7] text-white rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 shadow-[0_0_12px_rgba(2,132,199,0.4)]"
          >
            <span>Launch 360TV</span>
            <Zap className="w-3.5 h-3.5 text-[#FACC15] fill-[#FACC15]" />
          </a>
        </div>
      </div>

      {/* Grid of Match Streams */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredMatches.map((m) => {
          const isCurrent = currentMatch.id === m.id;
          const mainStream = m.videoStreams[0];

          return (
            <div
              key={m.id}
              onClick={() => onSelectMatch(m.id)}
              className={`group relative bg-[#121824] border rounded-xl overflow-hidden transition-all duration-300 cursor-pointer flex flex-col justify-between hover:scale-[1.01] ${
                isCurrent
                  ? 'border-[#EAB308] shadow-[0_0_25px_rgba(234,179,8,0.25)] ring-1 ring-[#EAB308]'
                  : 'border-[#222D40] hover:border-[#38BDF8] hover:shadow-xl'
              }`}
            >
              
              {/* Thumbnail Header with Badges */}
              <div className="relative aspect-video w-full bg-black overflow-hidden">
                <SafeImage
                  src={mainStream.thumbnail}
                  alt={m.tournament}
                  fallbackType="thumbnail"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-[#121824] via-transparent to-black/60" />

                {/* Top Badges */}
                <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded bg-[#0F172A]/90 backdrop-blur-md border border-[#222D40] text-[10px] font-extrabold text-[#FACC15] uppercase tracking-wider">
                    {m.tournament}
                  </span>

                  <span className="px-2 py-0.5 rounded-full bg-[#EF4444] text-white text-[10px] font-extrabold uppercase flex items-center gap-1 shadow-md">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                    LIVE
                  </span>
                </div>

                {/* Center Play Icon Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="p-3.5 rounded-full bg-[#EAB308] text-black shadow-[0_0_20px_rgba(234,179,8,0.8)] scale-90 group-hover:scale-100 transition-transform">
                    <Play className="w-6 h-6 fill-black translate-x-0.5" />
                  </div>
                </div>

                {/* Camera Count & Viewers Badge */}
                <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-[11px] text-white font-medium">
                  <span className="flex items-center gap-1 px-2 py-0.5 bg-black/70 backdrop-blur-md rounded text-[#38BDF8] border border-[#222D40]">
                    <Camera className="w-3 h-3 text-[#FACC15]" />
                    {m.videoStreams.length} Cams
                  </span>

                  <span className="flex items-center gap-1 px-2 py-0.5 bg-black/70 backdrop-blur-md rounded text-white font-mono border border-[#222D40]">
                    <Eye className="w-3 h-3 text-[#EAB308]" />
                    {(m.viewersCount / 1000000).toFixed(2)}M
                  </span>
                </div>
              </div>

              {/* Card Body - Teams & Score */}
              <div className="p-3.5 space-y-2.5 flex-1 flex flex-col justify-between">
                
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-white mb-1">
                    <span className="flex items-center gap-1.5">
                      <SafeImage
                        src={m.team1.logo}
                        alt={m.team1.name}
                        fallbackType="team"
                        teamName={m.team1.name}
                        shortName={m.team1.shortName}
                        teamColor={m.team1.color}
                        className="w-4 h-4 rounded-full object-contain shrink-0"
                      />
                      {m.team1.name}
                    </span>
                    <span className="font-mono text-[#FDE047] font-black">{m.team1Score}</span>
                  </div>

                  <div className="flex items-center justify-between text-xs font-bold text-white">
                    <span className="flex items-center gap-1.5">
                      <SafeImage
                        src={m.team2.logo}
                        alt={m.team2.name}
                        fallbackType="team"
                        teamName={m.team2.name}
                        shortName={m.team2.shortName}
                        teamColor={m.team2.color}
                        className="w-4 h-4 rounded-full object-contain shrink-0"
                      />
                      {m.team2.name}
                    </span>
                    <span className="font-mono text-[#FDE047] font-black">{m.team2Score}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#1E2738] flex items-center justify-between gap-2">
                  <span className="text-[11px] text-[#94A3B8] truncate max-w-[190px]">
                    {m.statusDetail}
                  </span>

                  {isCurrent ? (
                    <span className="px-2.5 py-1 rounded-lg bg-[#EAB308] text-black font-extrabold text-[10px] uppercase tracking-wider shrink-0 shadow">
                      NOW STREAMING
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 rounded-lg bg-[#1A2234] border border-[#2A354A] text-[#CBD5E1] group-hover:text-white group-hover:border-[#EAB308] font-bold text-[10px] uppercase tracking-wider shrink-0 transition-all">
                      WATCH LIVE
                    </span>
                  )}
                </div>

              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};

