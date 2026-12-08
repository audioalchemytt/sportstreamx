import React from 'react';
import { Trophy, TrendingUp, ShieldCheck } from 'lucide-react';
import { StandingItem } from '../types';
import { SafeImage } from './SafeImage';
import { useTheme } from '../context/ThemeContext';

interface IplStandingsTableProps {
  standings: StandingItem[];
}

export const IplStandingsTable: React.FC<IplStandingsTableProps> = ({ standings }) => {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  return (
    <div className={`border rounded-2xl p-4 shadow-sm transition-colors ${
      isLight ? 'bg-white border-slate-200 text-slate-900' : 'bg-[#121722] border-[#222D40] text-white shadow-xl'
    }`}>
      {/* Header */}
      <div className={`flex items-center justify-between border-b pb-3 mb-4 ${
        isLight ? 'border-slate-200' : 'border-[#222D40]'
      }`}>
        <div className="flex items-center gap-2">
          <Trophy className={`w-5 h-5 ${isLight ? 'text-blue-600' : 'text-[#FACC15]'}`} />
          <div>
            <h3 className={`font-extrabold text-sm uppercase tracking-wide ${isLight ? 'text-slate-900' : 'text-white'}`}>
              HERO CPL T20 2026 OFFICIAL POINTS TABLE
            </h3>
            <p className={`text-[11px] ${isLight ? 'text-slate-500' : 'text-[#94A3B8]'}`}>Top 4 CPL Franchises qualify for CPL Playoffs in Trinidad & Guyana</p>
          </div>
        </div>

        <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${
          isLight ? 'text-emerald-700 bg-emerald-50 border-emerald-200' : 'text-[#10B981] bg-[#10B981]/10 border-[#10B981]/30'
        }`}>
          CPL 2026
        </span>
      </div>

      {/* Standings Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className={`border-b font-extrabold uppercase text-[10px] tracking-wider ${
              isLight ? 'border-slate-200 text-slate-500 bg-slate-50' : 'border-[#222D40] text-[#64748B]'
            }`}>
              <th className="py-2.5 px-3">POS</th>
              <th className="py-2.5 px-3">TEAM</th>
              <th className="py-2.5 px-3 text-center">P</th>
              <th className="py-2.5 px-3 text-center">W</th>
              <th className="py-2.5 px-3 text-center">L</th>
              <th className="py-2.5 px-3 text-center">PTS</th>
              <th className="py-2.5 px-3 text-center">NRR</th>
              <th className="py-2.5 px-3 text-center">FORM</th>
            </tr>
          </thead>
          <tbody className={`divide-y ${isLight ? 'divide-slate-100' : 'divide-[#1C2536]'}`}>
            {standings.map((item) => {
              const isPlayoffZone = item.pos <= 4;
              return (
                <tr
                  key={item.team.id}
                  className={`transition-colors ${
                    isLight 
                      ? isPlayoffZone ? 'bg-blue-50/50 hover:bg-blue-50' : 'hover:bg-slate-50'
                      : isPlayoffZone ? 'bg-[#121927]/60 hover:bg-[#182133]' : 'hover:bg-[#182133]'
                  }`}
                >
                  <td className="py-3 px-3 font-mono font-bold text-center">
                    <span
                      className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold ${
                        isPlayoffZone 
                          ? isLight ? 'bg-blue-600 text-white' : 'bg-[#FACC15] text-black shadow' 
                          : isLight ? 'bg-slate-200 text-slate-600' : 'bg-[#1E2738] text-[#94A3B8]'
                      }`}
                    >
                      {item.pos}
                    </span>
                  </td>

                  <td className={`py-3 px-3 font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>
                    <div className="flex items-center gap-2.5">
                      <SafeImage
                        src={item.team.logo}
                        alt={item.team.name}
                        fallbackType="team"
                        teamName={item.team.name}
                        shortName={item.team.shortName}
                        teamColor={item.team.color}
                        className="w-6 h-6 rounded-md object-contain shrink-0"
                      />
                      <span>{item.team.name}</span>
                      <span className={`text-[10px] font-mono ${isLight ? 'text-slate-400' : 'text-[#94A3B8]'}`}>({item.team.shortName})</span>
                    </div>
                  </td>

                  <td className={`py-3 px-3 font-mono text-center ${isLight ? 'text-slate-700' : 'text-[#CBD5E1]'}`}>{item.played}</td>
                  <td className="py-3 px-3 font-mono text-center text-[#10B981] font-bold">{item.won}</td>
                  <td className="py-3 px-3 font-mono text-center text-[#EF4444]">{item.lost}</td>
                  
                  <td className={`py-3 px-3 font-mono text-center font-black text-sm ${isLight ? 'text-blue-700' : 'text-[#FDE047]'}`}>
                    {item.points}
                  </td>

                  <td className={`py-3 px-3 font-mono text-center text-xs font-bold ${isLight ? 'text-blue-600' : 'text-[#38BDF8]'}`}>
                    {item.netRunRateOrGoalDiff}
                  </td>

                  <td className="py-3 px-3 text-center">
                    <div className="flex items-center justify-center gap-1 font-mono text-[9px] font-bold">
                      {item.form.map((f, idx) => (
                        <span
                          key={idx}
                          className={`w-4 h-4 rounded flex items-center justify-center ${
                            f === 'W' ? 'bg-[#10B981] text-black' : 'bg-[#EF4444] text-white'
                          }`}
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

    </div>
  );
};


