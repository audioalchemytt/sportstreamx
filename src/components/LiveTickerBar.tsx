import React from 'react';
import { Flame, Radio, ChevronRight } from 'lucide-react';
import { MatchDetails } from '../types';
import { useTheme } from '../context/ThemeContext';

interface LiveTickerBarProps {
  currentMatch: MatchDetails;
  allMatches?: MatchDetails[];
  onSelectMatch: (matchId: string) => void;
}

export const LiveTickerBar: React.FC<LiveTickerBarProps> = ({
  currentMatch,
  allMatches = [],
  onSelectMatch,
}) => {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const displayMatches = allMatches.length > 0 ? allMatches : [
    currentMatch
  ];

  return (
    <div className={`border-b text-xs py-2 px-4 overflow-x-auto whitespace-nowrap scrollbar-none flex items-center gap-3 transition-colors ${
      isLight ? 'bg-white border-slate-200 text-slate-800' : 'bg-[#0A0D13] border-[#1E2638] text-white'
    }`}>
      {/* Live Badge indicator */}
      <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[#EF4444]/15 border border-[#EF4444]/40 text-[#EF4444] rounded-full font-bold uppercase tracking-wider text-[10px] shrink-0">
        <span className="w-2 h-2 rounded-full bg-[#EF4444]" />
        <Radio className="w-3 h-3" />
        <span>LIVE STREAMS ({displayMatches.length})</span>
      </div>

      <div className={`h-4 w-[1px] shrink-0 ${isLight ? 'bg-slate-200' : 'bg-[#222D40]'}`} />

      {/* Dynamic Ticker items */}
      <div className="flex items-center gap-3">
        {displayMatches.map((m) => {
          const isSelected = currentMatch.id === m.id;
          return (
            <button
              key={m.id}
              onClick={() => onSelectMatch(m.id)}
              className={`flex items-center gap-2.5 px-3 py-1 rounded-lg border transition-all cursor-pointer ${
                isSelected
                  ? isLight
                    ? 'bg-blue-50 border-blue-600 text-slate-900 shadow-sm ring-1 ring-blue-600 font-bold'
                    : 'bg-[#182133] border-[#EAB308] text-white shadow-[0_0_12px_rgba(234,179,8,0.25)] ring-1 ring-[#EAB308]'
                  : isLight
                    ? 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                    : 'bg-[#111622] border-[#222B3D] text-[#94A3B8] hover:text-white hover:bg-[#161D2E]'
              }`}
            >
              <span className={`text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded ${
                isLight ? 'bg-blue-600 text-white' : 'bg-[#1A2234] text-[#FACC15]'
              }`}>
                {m.sport === 'cricket' ? '🏏 ' : '⚽ '} {m.tournament.split('•')[0]}
              </span>

              <span className={`font-bold text-xs ${isLight ? 'text-slate-900' : 'text-white'}`}>{m.team1.shortName} vs {m.team2.shortName}</span>

              <span className={`font-semibold px-1.5 py-0.5 rounded text-[10px] ${
                isLight ? 'text-blue-700 bg-blue-100' : 'text-[#38BDF8] bg-[#0284C7]/20'
              }`}>
                {m.status}
              </span>

              <span className={`font-mono text-xs font-semibold ${
                isLight ? 'text-blue-700' : 'text-[#FDE047]'
              }`}>
                {m.team1Score} - {m.team2Score}
              </span>

              <span className={`text-[10px] hidden lg:inline truncate max-w-[140px] ${
                isLight ? 'text-slate-500' : 'text-[#94A3B8]'
              }`}>{m.statusDetail}</span>

              <Flame className="w-3 h-3 text-[#F97316] shrink-0" />
            </button>
          );
        })}
      </div>
    </div>
  );
};

