import React, { useState } from 'react';
import { User, Flame, Zap, Award, Shield } from 'lucide-react';
import { MatchDetails, Player } from '../types';
import { SafeImage } from './SafeImage';

interface PlayerPerformanceCardsProps {
  match: MatchDetails;
}

export const PlayerPerformanceCards: React.FC<PlayerPerformanceCardsProps> = ({ match }) => {
  const [activeTeamTab, setActiveTeamTab] = useState<'team1' | 'team2'>('team1');

  const currentTeam = activeTeamTab === 'team1' ? match.team1 : match.team2;
  const currentLineup = activeTeamTab === 'team1' ? match.lineups.team1 : match.lineups.team2;

  return (
    <div className="bg-[#121722] border border-[#222D40] rounded-2xl p-4 shadow-xl text-white space-y-4">
      {/* Header & Current On-Field Performers */}
      <div className="flex items-center justify-between border-b border-[#222D40] pb-3">
        <div className="flex items-center gap-2">
          <User className="w-5 h-5 text-[#FACC15]" />
          <div>
            <h3 className="font-extrabold text-sm uppercase text-white tracking-wide">
              BATSMEN & BOWLER ON PITCH
            </h3>
            <p className="text-[11px] text-[#94A3B8]">Real-time player stats & strike rates</p>
          </div>
        </div>

        <span className="text-xs font-bold text-[#FACC15] bg-[#FACC15]/10 px-2.5 py-1 rounded-full border border-[#FACC15]/30">
          CREASE ACTION
        </span>
      </div>

      {/* Current Batsmen Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {match.currentBatsmen?.map((batsman) => (
          <div
            key={batsman.id}
            className="bg-[#0B0E14] border border-[#1E2738] rounded-xl p-3 flex items-center gap-3 relative overflow-hidden"
          >
            {batsman.isBatting && (
              <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-[#EAB308] text-black font-extrabold text-[9px]">
                ON STRIKE 🏏
              </div>
            )}

            <SafeImage
              src={batsman.avatar}
              alt={batsman.name}
              fallbackType="player"
              teamColor={match.team1.color}
              className="w-12 h-12 rounded-full object-cover border-2 border-[#FACC15] shrink-0"
            />

            <div className="flex-1">
              <div className="text-xs font-bold text-white flex items-center gap-1">
                {batsman.name}
              </div>
              <div className="text-[10px] text-[#94A3B8]">{batsman.role}</div>

              <div className="flex items-center gap-3 mt-1 font-mono text-xs">
                <span className="text-base font-black text-[#FDE047]">
                  {batsman.runs} <span className="text-xs font-normal text-[#94A3B8]">({batsman.balls}b)</span>
                </span>
                <span className="text-[10px] text-[#38BDF8]">SR: {batsman.strikeRate}</span>
              </div>

              <div className="text-[10px] text-[#94A3B8] font-mono mt-0.5">
                4s: <strong className="text-white">{batsman.fours}</strong> | 6s: <strong className="text-[#FACC15]">{batsman.sixes}</strong>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Current Bowler Card */}
      {match.currentBowler && (
        <div className="bg-[#0B0E14] border border-[#1E2738] rounded-xl p-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <SafeImage
              src={match.currentBowler.avatar}
              alt={match.currentBowler.name}
              fallbackType="player"
              teamColor={match.team2.color}
              className="w-12 h-12 rounded-full object-cover border-2 border-[#38BDF8] shrink-0"
            />
            <div>
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <span>{match.currentBowler.name}</span>
                <span className="text-[10px] text-[#38BDF8] bg-[#0284C7]/20 px-1.5 py-0.2 rounded font-mono">
                  BOWLING
                </span>
              </div>
              <div className="text-[10px] text-[#94A3B8]">{match.currentBowler.role}</div>

              <div className="flex items-center gap-3 mt-1 font-mono text-xs">
                <span className="font-bold text-white">
                  Wkts: <span className="text-[#EF4444] font-black">{match.currentBowler.wickets}</span>
                </span>
                <span className="text-[#94A3B8]">Ovs: {match.currentBowler.overs}</span>
                <span className="text-[#38BDF8]">Econ: {match.currentBowler.economy}</span>
              </div>
            </div>
          </div>

          <div className="text-right font-mono">
            <div className="text-[10px] text-[#94A3B8]">SPELLS</div>
            <div className="text-sm font-bold text-[#FACC15]">3-0-22-2</div>
          </div>
        </div>
      )}

      {/* Full Playing Lineups Section */}
      <div className="pt-2 border-t border-[#222D40]">
        <div className="flex items-center justify-between mb-3">
          <div className="text-xs font-extrabold uppercase text-[#CBD5E1]">PLAYING SQUADS</div>
          
          <div className="flex items-center gap-1 bg-[#0B0E14] p-1 rounded-lg border border-[#222D40]">
            <button
              onClick={() => setActiveTeamTab('team1')}
              className={`px-3 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                activeTeamTab === 'team1' ? 'bg-[#FACC15] text-black' : 'text-[#94A3B8]'
              }`}
            >
              {match.team1.shortName}
            </button>
            <button
              onClick={() => setActiveTeamTab('team2')}
              className={`px-3 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                activeTeamTab === 'team2' ? 'bg-[#2563EB] text-white' : 'text-[#94A3B8]'
              }`}
            >
              {match.team2.shortName}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto scrollbar-thin">
          {currentLineup.map((player) => (
            <div
              key={player.id}
              className="bg-[#0B0E14] p-2 rounded-lg border border-[#1E2738] flex items-center justify-between text-xs"
            >
              <div className="flex items-center gap-2">
                <SafeImage
                  src={player.avatar}
                  alt={player.name}
                  fallbackType="player"
                  teamColor={currentTeam.color}
                  className="w-7 h-7 rounded-full object-cover shrink-0"
                />
                <div>
                  <div className="font-bold text-white">{player.name}</div>
                  <div className="text-[9px] text-[#64748B]">{player.role}</div>
                </div>
              </div>

              {player.runs !== undefined && (
                <div className="font-mono text-xs font-extrabold text-[#FDE047]">
                  {player.runs} ({player.balls}b)
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

