import React, { useState } from 'react';
import { MessageSquare, Flame, Filter, Zap, ChevronDown, Sparkles } from 'lucide-react';
import { BallByBallCommentary, MatchDetails } from '../types';

interface BallByBallCommentaryProps {
  match: MatchDetails;
  onOpenAiSummary: () => void;
}

export const BallByBallCommentaryFeed: React.FC<BallByBallCommentaryProps> = ({
  match,
  onOpenAiSummary,
}) => {
  const [filter, setFilter] = useState<'ALL' | 'BOUNDARIES' | 'WICKETS' | 'KEYS'>('ALL');

  const filteredCommentary = match.commentary.filter((item) => {
    if (filter === 'BOUNDARIES') return item.event === 'FOUR' || item.event === 'SIX' || item.event === 'GOAL';
    if (filter === 'WICKETS') return item.event === 'WICKET' || item.event === 'RED_CARD';
    if (filter === 'KEYS') return item.isKeyMoment;
    return true;
  });

  return (
    <div className="bg-[#121722] border border-[#222D40] rounded-2xl p-4 shadow-xl text-white flex flex-col h-full">
      {/* Header & Filter */}
      <div className="flex items-center justify-between border-b border-[#222D40] pb-3 mb-3">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-[#FACC15]" />
          <div>
            <h3 className="font-extrabold text-sm uppercase text-white tracking-wide">
              BALL-BY-BALL COMMENTARY
            </h3>
            <p className="text-[11px] text-[#94A3B8]">Live stadium commentary feed</p>
          </div>
        </div>

        {/* AI Tactical Recap Trigger */}
        <button
          onClick={onOpenAiSummary}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#3B82F6]/20 border border-[#3B82F6]/40 hover:border-[#3B82F6] text-xs font-bold text-[#60A5FA] transition-all cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>AI Over Recap</span>
        </button>
      </div>

      {/* Filter Chips */}
      <div className="flex items-center gap-1.5 mb-3 overflow-x-auto pb-1">
        {[
          { id: 'ALL', label: 'All Balls' },
          { id: 'BOUNDARIES', label: 'Boundaries (4s/6s)' },
          { id: 'WICKETS', label: 'Wickets / Cards' },
          { id: 'KEYS', label: 'Key Moments 🔥' },
        ].map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id as any)}
            className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              filter === f.id
                ? 'bg-[#EAB308] text-black font-extrabold shadow'
                : 'bg-[#1A2234] border border-[#2A354A] text-[#94A3B8] hover:text-white'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Commentary Timeline List */}
      <div className="space-y-3 overflow-y-auto max-h-[420px] pr-1 scrollbar-thin">
        {filteredCommentary.map((c) => {
          const isBoundary = c.event === 'FOUR' || c.event === 'SIX' || c.event === 'GOAL';
          const isWicket = c.event === 'WICKET';

          return (
            <div
              key={c.id}
              className={`p-3 rounded-xl border transition-all ${
                isWicket
                  ? 'bg-[#EF4444]/10 border-[#EF4444]/40'
                  : isBoundary
                  ? 'bg-[#EAB308]/10 border-[#EAB308]/40'
                  : 'bg-[#0B0E14] border-[#1E2738]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-black px-2 py-0.5 rounded bg-[#1E2738] text-[#FDE047]">
                    {c.overOrMinute} OVS
                  </span>

                  <span
                    className={`text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-wider ${
                      c.event === 'SIX'
                        ? 'bg-[#EAB308] text-black'
                        : c.event === 'FOUR'
                        ? 'bg-[#38BDF8] text-black'
                        : c.event === 'WICKET'
                        ? 'bg-[#EF4444] text-white animate-pulse'
                        : 'bg-[#222D40] text-white'
                    }`}
                  >
                    {c.event}
                  </span>

                  {c.speedKmH && (
                    <span className="text-[10px] font-mono text-[#94A3B8] flex items-center gap-0.5">
                      <Zap className="w-3 h-3 text-[#FACC15]" />
                      {c.speedKmH} km/h
                    </span>
                  )}
                </div>

                <span className="text-[10px] text-[#64748B]">{c.timestamp}</span>
              </div>

              <p className="text-xs text-[#CBD5E1] leading-relaxed font-normal">
                {c.text}
              </p>

              {(c.bowlerOrPlayer || c.batsmanOrAssister) && (
                <div className="mt-2 pt-2 border-t border-[#1E2738] flex items-center gap-4 text-[10px] text-[#94A3B8]">
                  {c.bowlerOrPlayer && (
                    <span>Bowler: <strong className="text-white">{c.bowlerOrPlayer}</strong></span>
                  )}
                  {c.batsmanOrAssister && (
                    <span>Batter: <strong className="text-white">{c.batsmanOrAssister}</strong></span>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
};
