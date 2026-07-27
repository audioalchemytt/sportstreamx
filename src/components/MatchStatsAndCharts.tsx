import React from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, AreaChart, Area, CartesianGrid } from 'recharts';
import { TrendingUp, BarChart3, Shield, Percent } from 'lucide-react';
import { MatchDetails } from '../types';

interface MatchStatsAndChartsProps {
  match: MatchDetails;
}

export const MatchStatsAndCharts: React.FC<MatchStatsAndChartsProps> = ({ match }) => {
  return (
    <div className="bg-[#121722] border border-[#222D40] rounded-2xl p-4 shadow-xl text-white space-y-4">
      
      {/* Top Win Probability Gauge Bar */}
      <div className="bg-[#0B0E14] border border-[#1E2738] rounded-xl p-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Percent className="w-4 h-4 text-[#FACC15]" />
            <span className="text-xs font-black uppercase text-white tracking-wider">
              LIVE WIN PROBABILITY
            </span>
          </div>
          <span className="text-[10px] font-mono text-[#10B981] font-bold">UPDATED LIVE</span>
        </div>

        {/* Split Bar Gauge */}
        <div className="relative h-6 w-full bg-[#1F293D] rounded-lg overflow-hidden flex items-center font-bold text-xs">
          <div
            style={{ width: `${match.winProbability.team1}%` }}
            className="h-full bg-gradient-to-r from-[#FACC15] to-[#EAB308] text-black flex items-center justify-start pl-3 transition-all duration-700"
          >
            {match.team1.shortName} {match.winProbability.team1}%
          </div>
          <div
            style={{ width: `${match.winProbability.team2}%` }}
            className="h-full bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white flex items-center justify-end pr-3 transition-all duration-700"
          >
            {match.winProbability.team2}% {match.team2.shortName}
          </div>
        </div>
      </div>

      {/* Win Probability Line Graph over time */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#38BDF8]" />
            <span className="text-xs font-bold uppercase text-[#CBD5E1]">
              WIN PROBABILITY TRAJECTORY
            </span>
          </div>
          <span className="text-[10px] text-[#94A3B8]">Key Match Fluctuation</span>
        </div>

        <div className="h-44 w-full bg-[#0B0E14] border border-[#1E2738] rounded-xl p-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={match.winProbHistory}>
              <defs>
                <linearGradient id="colorTeam1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FACC15" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#FACC15" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E2738" />
              <XAxis dataKey="time" stroke="#64748B" tick={{ fontSize: 10 }} />
              <YAxis domain={[0, 100]} stroke="#64748B" tick={{ fontSize: 10 }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#161C28', borderColor: '#2A354A', borderRadius: '8px', fontSize: '11px' }}
                itemStyle={{ color: '#FACC15' }}
              />
              <Area type="monotone" dataKey="team1Prob" name={match.team1.shortName} stroke="#FACC15" strokeWidth={2} fillOpacity={1} fill="url(#colorTeam1)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Run Rate & Target Comparison */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-[#0B0E14] border border-[#1E2738] rounded-xl p-3 text-center">
          <div className="text-[10px] text-[#94A3B8] font-bold uppercase">CURRENT RUN RATE</div>
          <div className="text-xl font-black text-[#FDE047] font-mono mt-1">
            {match.currentRunRate || '9.17'}
          </div>
        </div>

        <div className="bg-[#0B0E14] border border-[#1E2738] rounded-xl p-3 text-center">
          <div className="text-[10px] text-[#94A3B8] font-bold uppercase">REQUIRED RUN RATE</div>
          <div className="text-xl font-black text-[#EF4444] font-mono mt-1">
            {match.requiredRunRate || '9.00'}
          </div>
        </div>
      </div>

    </div>
  );
};
