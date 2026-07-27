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
  const [filterSport, setFilterSport] = useState<'all' | 'cricket' | 'football'>('all');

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
              Select any live Cricket or Football stream with multi-camera angles & 4K HDR quality
            </p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1.5 bg-[#0B0E14] p-1 rounded-xl border border-[#1E2738]">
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

