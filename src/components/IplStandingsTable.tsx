import React from 'react';
import { Trophy, TrendingUp, ShieldCheck } from 'lucide-react';
import { StandingItem } from '../types';
import { SafeImage } from './SafeImage';

interface IplStandingsTableProps {
  standings: StandingItem[];
}

export const IplStandingsTable: React.FC<IplStandingsTableProps> = ({ standings }) => {
  return (
    <div className="bg-[#121722] border border-[#222D40] rounded-2xl p-4 shadow-xl text-white">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#222D40] pb-3 mb-4">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-[#FACC15]" />
          <div>
            <h3 className="font-extrabold text-sm uppercase text-white tracking-wide">
              IPL 2025 OFFICIAL POINTS TABLE
            </h3>
            <p className="text-[11px] text-[#94A3B8]">Top 4 Teams qualify for Playoffs</p>
          </div>
        </div>

        <span className="text-xs font-bold text-[#10B981] bg-[#10B981]/10 px-2.5 py-1 rounded-full border border-[#10B981]/30">
          SEASON 18
        </span>
      </div>

      {/* Standings Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#222D40] text-[#64748B] font-extrabold uppercase text-[10px] tracking-wider">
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
          <tbody className="divide-y divide-[#1C2536]">
            {standings.map((item) => {
              const isPlayoffZone = item.pos <= 4;
              return (
                <tr
                  key={item.team.id}
                  className={`hover:bg-[#182133] transition-colors ${
                    isPlayoffZone ? 'bg-[#121927]/60' : ''
                  }`}
                >
                  <td className="py-3 px-3 font-mono font-bold text-center">
                    <span
                      className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold ${
                        isPlayoffZone ? 'bg-[#FACC15] text-black shadow' : 'bg-[#1E2738] text-[#94A3B8]'
                      }`}
                    >
                      {item.pos}
                    </span>
                  </td>

                  <td className="py-3 px-3 font-bold text-white">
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
                      <span className="text-[10px] text-[#94A3B8] font-mono">({item.team.shortName})</span>
                    </div>
                  </td>

                  <td className="py-3 px-3 font-mono text-center text-[#CBD5E1]">{item.played}</td>
                  <td className="py-3 px-3 font-mono text-center text-[#10B981] font-bold">{item.won}</td>
                  <td className="py-3 px-3 font-mono text-center text-[#EF4444]">{item.lost}</td>
                  
                  <td className="py-3 px-3 font-mono text-center font-black text-[#FDE047] text-sm">
                    {item.points}
                  </td>

                  <td className="py-3 px-3 font-mono text-center text-xs font-bold text-[#38BDF8]">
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

