import React, { useState } from 'react';
import { 
  ResponsiveContainer, 
  XAxis, 
  YAxis, 
  Tooltip, 
  AreaChart, 
  Area, 
  BarChart,
  Bar,
  CartesianGrid,
  Legend
} from 'recharts';
import { 
  TrendingUp, 
  BarChart3, 
  Percent, 
  Table, 
  Activity, 
  Zap, 
  Award, 
  Target, 
  Swords, 
  PieChart as PieChartIcon,
  ShieldAlert,
  Flame,
  Gauge
} from 'lucide-react';
import { MatchDetails } from '../types';
import { useTheme } from '../context/ThemeContext';

interface MatchStatsAndChartsProps {
  match: MatchDetails;
}

export const MatchStatsAndCharts: React.FC<MatchStatsAndChartsProps> = ({ match }) => {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const [activeTab, setActiveTab] = useState<'overview' | 'scorecard' | 'worm' | 'boundaries' | 'h2h'>('overview');
  const [scorecardTeam, setScorecardTeam] = useState<'team1' | 'team2'>('team1');

  const isFootball = match.sport === 'football';

  // Over progression or fallback
  const wormData = match.overProgression || [
    { over: 1, team1Runs: 8, team2Runs: 10 },
    { over: 2, team1Runs: 18, team2Runs: 22 },
    { over: 3, team1Runs: 29, team2Runs: 35 },
    { over: 4, team1Runs: 42, team2Runs: 48 },
    { over: 5, team1Runs: 50, team2Runs: 56 },
    { over: 6, team1Runs: 58, team2Runs: 65 },
    { over: 7, team1Runs: 66, team2Runs: 72 },
    { over: 8, team1Runs: 75, team2Runs: 82 },
    { over: 9, team1Runs: 84, team2Runs: 92 },
    { over: 10, team1Runs: 95, team2Runs: 102 },
    { over: 11, team1Runs: 104, team2Runs: 112 },
    { over: 12, team1Runs: 112, team2Runs: 120 },
    { over: 13, team1Runs: 120, team2Runs: 128 },
    { over: 14, team1Runs: 128, team2Runs: 138 },
    { over: 15, team1Runs: 136, team2Runs: 148 },
    { over: 16, team1Runs: 145, team2Runs: 160 },
    { over: 17, team1Runs: 154, team2Runs: 172 },
    { over: 18, team1Runs: 165, team2Runs: 182 }
  ];

  const scorecard = match.scorecard || {
    team1Batting: match.lineups.team1.map((p, idx) => ({
      id: p.id,
      name: p.name,
      status: idx === 0 ? 'not out' : 'b Bowler',
      runs: p.runs || 25,
      balls: p.balls || 16,
      fours: p.fours || 3,
      sixes: p.sixes || 1,
      strikeRate: p.strikeRate || 156.2,
      isCurrent: idx === 0
    })),
    team1Bowling: [
      { id: 'bw1', name: 'Main Bowler 1', overs: '4.0', maidens: 0, runs: 32, wickets: 2, economy: 8.0 },
      { id: 'bw2', name: 'Spin Specialist', overs: '4.0', maidens: 0, runs: 28, wickets: 1, economy: 7.0 },
      { id: 'bw3', name: 'Pace Strike Bowler', overs: '3.0', maidens: 0, runs: 22, wickets: 2, economy: 7.33, isCurrent: true }
    ],
    team2Batting: match.lineups.team2.map((p, idx) => ({
      id: p.id,
      name: p.name,
      status: 'c Catch b Bowler',
      runs: p.runs || 32,
      balls: p.balls || 20,
      fours: p.fours || 4,
      sixes: p.sixes || 2,
      strikeRate: p.strikeRate || 160.0
    })),
    team2Bowling: [
      { id: 'bw4', name: 'Express Pacer', overs: '4.0', maidens: 0, runs: 36, wickets: 3, economy: 9.0 }
    ]
  };

  const partnership = match.partnership || {
    player1: match.currentBatsmen?.[0]?.name || 'MS Dhoni',
    player2: match.currentBatsmen?.[1]?.name || 'Ravindra Jadeja',
    runs: 58,
    balls: 24,
    fours: 5,
    sixes: 4
  };

  const boundaryStats = match.boundaryBreakdown || {
    dotsPercentage: 32,
    singlesDoublesPercentage: 42,
    foursCount: 16,
    sixesCount: 9,
    totalBoundaryRuns: 118
  };

  const h2h = match.headToHead || {
    totalMatches: 36,
    team1Wins: 17,
    team2Wins: 19,
    noResult: 0,
    avgVenueScore: 174,
    tossWinner: match.team1.name,
    tossDecision: 'Elected to field first',
    paceWicketsPct: 62,
    spinWicketsPct: 38
  };

  const fbStats = match.footballStats || {
    possession: [54, 46],
    shots: [14, 9],
    shotsOnTarget: [6, 4],
    expectedGoals: [1.85, 1.12],
    passes: [512, 428],
    passAccuracy: [88, 82],
    fouls: [11, 14],
    yellowCards: [2, 3],
    corners: [7, 4]
  };

  return (
    <div className={`border rounded-2xl p-4 shadow-sm transition-colors ${
      isLight ? 'bg-white border-slate-200 text-slate-900' : 'bg-[#121722] border-[#222D40] text-white shadow-xl'
    }`}>
      
      {/* Top Header & High-Density Stats Mode Navigation */}
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-3 ${
        isLight ? 'border-slate-200' : 'border-[#222D40]'
      }`}>
        <div className="flex items-center gap-2">
          <div className={`p-2 rounded-xl border ${
            isLight ? 'bg-blue-50 border-blue-200 text-blue-600' : 'bg-[#FACC15]/10 border-[#FACC15]/30 text-[#FACC15]'
          }`}>
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h3 className={`font-black text-sm uppercase tracking-wide flex items-center gap-2 ${isLight ? 'text-slate-900' : 'text-white'}`}>
              <span>{isFootball ? 'FOOTBALL ANALYTICS & STATS' : 'IPL 2026 HIGH-DENSITY MATCH CENTER'}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold border ${
                isLight ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-[#10B981]/20 border-[#10B981]/40 text-[#34D399]'
              }`}>
                LIVE
              </span>
            </h3>
            <p className={`text-[11px] ${isLight ? 'text-slate-500' : 'text-[#94A3B8]'}`}>
              {isFootball ? 'Comprehensive match metrics, possession & xG' : 'Live Scorecard, Worm Chart, Partnerships & Pitch Analytics'}
            </p>
          </div>
        </div>

        {/* Sub-Tabs Switcher */}
        {!isFootball && (
          <div className={`flex items-center gap-1 p-1 rounded-xl border overflow-x-auto scrollbar-none ${
            isLight ? 'bg-slate-100 border-slate-200' : 'bg-[#0B0E14] border-[#222D40]'
          }`}>
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer shrink-0 ${
                activeTab === 'overview' 
                  ? isLight ? 'bg-blue-600 text-white shadow font-extrabold' : 'bg-[#FACC15] text-black shadow' 
                  : isLight ? 'text-slate-600 hover:text-slate-900' : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              Win %
            </button>
            <button
              onClick={() => setActiveTab('scorecard')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer shrink-0 ${
                activeTab === 'scorecard' 
                  ? isLight ? 'bg-blue-600 text-white shadow font-extrabold' : 'bg-[#FACC15] text-black shadow' 
                  : isLight ? 'text-slate-600 hover:text-slate-900' : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              Scorecard
            </button>
            <button
              onClick={() => setActiveTab('worm')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer shrink-0 ${
                activeTab === 'worm' ? 'bg-[#FACC15] text-black shadow' : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              Worm & RPO
            </button>
            <button
              onClick={() => setActiveTab('boundaries')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer shrink-0 ${
                activeTab === 'boundaries' ? 'bg-[#FACC15] text-black shadow' : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              Boundaries
            </button>
            <button
              onClick={() => setActiveTab('h2h')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer shrink-0 ${
                activeTab === 'h2h' ? 'bg-[#FACC15] text-black shadow' : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              H2H & Venue
            </button>
          </div>
        )}
      </div>

      {/* FOOTBALL STATS DISPLAY */}
      {isFootball ? (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-[#0B0E14] border border-[#1E2738] rounded-xl p-3 text-center">
              <div className="text-[10px] text-[#94A3B8] font-bold uppercase">POSSESSION</div>
              <div className="text-lg font-black text-[#FDE047] font-mono mt-1">
                {fbStats.possession[0]}% - {fbStats.possession[1]}%
              </div>
            </div>
            <div className="bg-[#0B0E14] border border-[#1E2738] rounded-xl p-3 text-center">
              <div className="text-[10px] text-[#94A3B8] font-bold uppercase">EXPECTED GOALS (xG)</div>
              <div className="text-lg font-black text-[#38BDF8] font-mono mt-1">
                {fbStats.expectedGoals[0]} - {fbStats.expectedGoals[1]}
              </div>
            </div>
            <div className="bg-[#0B0E14] border border-[#1E2738] rounded-xl p-3 text-center">
              <div className="text-[10px] text-[#94A3B8] font-bold uppercase">SHOTS ON TARGET</div>
              <div className="text-lg font-black text-[#10B981] font-mono mt-1">
                {fbStats.shotsOnTarget[0]} / {fbStats.shots[0]} - {fbStats.shotsOnTarget[1]} / {fbStats.shots[1]}
              </div>
            </div>
            <div className="bg-[#0B0E14] border border-[#1E2738] rounded-xl p-3 text-center">
              <div className="text-[10px] text-[#94A3B8] font-bold uppercase">PASS ACCURACY</div>
              <div className="text-lg font-black text-[#C084FC] font-mono mt-1">
                {fbStats.passAccuracy[0]}% - {fbStats.passAccuracy[1]}%
              </div>
            </div>
          </div>

          {/* Football Metrics Comparison Bars */}
          <div className="bg-[#0B0E14] border border-[#1E2738] rounded-xl p-4 space-y-3">
            <div className="text-xs font-bold text-white uppercase mb-2">Detailed Match Matrix</div>
            
            {[
              { label: 'Possession', t1: `${fbStats.possession[0]}%`, t2: `${fbStats.possession[1]}%`, p1: fbStats.possession[0] },
              { label: 'Total Shots', t1: fbStats.shots[0], t2: fbStats.shots[1], p1: (fbStats.shots[0] / (fbStats.shots[0] + fbStats.shots[1])) * 100 },
              { label: 'Passes Completed', t1: fbStats.passes[0], t2: fbStats.passes[1], p1: (fbStats.passes[0] / (fbStats.passes[0] + fbStats.passes[1])) * 100 },
              { label: 'Corners', t1: fbStats.corners[0], t2: fbStats.corners[1], p1: (fbStats.corners[0] / (fbStats.corners[0] + fbStats.corners[1])) * 100 },
              { label: 'Fouls Committed', t1: fbStats.fouls[0], t2: fbStats.fouls[1], p1: (fbStats.fouls[0] / (fbStats.fouls[0] + fbStats.fouls[1])) * 100 }
            ].map((st, i) => (
              <div key={i} className="space-y-1">
                <div className="flex justify-between text-xs font-mono font-bold">
                  <span className="text-[#FACC15]">{st.t1}</span>
                  <span className="text-[#94A3B8] font-sans font-medium text-[11px]">{st.label}</span>
                  <span className="text-[#38BDF8]">{st.t2}</span>
                </div>
                <div className="h-2 w-full bg-[#1E2738] rounded-full overflow-hidden flex">
                  <div style={{ width: `${st.p1}%` }} className="h-full bg-[#FACC15]" />
                  <div style={{ width: `${100 - st.p1}%` }} className="h-full bg-[#2563EB]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* CRICKET RICH STATS TABS */
        <div>
          {/* TAB 1: OVERVIEW & WIN PROBABILITY */}
          {activeTab === 'overview' && (
            <div className="space-y-4">
              {/* Split Bar Gauge */}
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

                <div className="relative h-7 w-full bg-[#1F293D] rounded-lg overflow-hidden flex items-center font-bold text-xs">
                  <div
                    style={{ width: `${match.winProbability.team1}%` }}
                    className="h-full bg-gradient-to-r from-[#FACC15] to-[#EAB308] text-black flex items-center justify-start pl-3 transition-all duration-700 font-extrabold"
                  >
                    {match.team1.shortName} {match.winProbability.team1}%
                  </div>
                  <div
                    style={{ width: `${match.winProbability.team2}%` }}
                    className="h-full bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white flex items-center justify-end pr-3 transition-all duration-700 font-extrabold"
                  >
                    {match.winProbability.team2}% {match.team2.shortName}
                  </div>
                </div>
              </div>

              {/* Win Probability Trajectory Chart */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-[#38BDF8]" />
                    <span className="text-xs font-bold uppercase text-[#CBD5E1]">
                      WIN PROBABILITY TRAJECTORY
                    </span>
                  </div>
                  <span className="text-[10px] text-[#94A3B8]">Match Fluctuations</span>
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
                      <Area type="monotone" dataKey="team1Prob" name={match.team1.shortName} stroke="#FACC15" strokeWidth={2.5} fillOpacity={1} fill="url(#colorTeam1)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Run Rates & Target Summary Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-[#0B0E14] border border-[#1E2738] rounded-xl p-3 text-center">
                  <div className="text-[10px] text-[#94A3B8] font-bold uppercase">CURRENT RUN RATE</div>
                  <div className="text-lg font-black text-[#FDE047] font-mono mt-1">
                    {match.currentRunRate || '9.17'}
                  </div>
                </div>

                <div className="bg-[#0B0E14] border border-[#1E2738] rounded-xl p-3 text-center">
                  <div className="text-[10px] text-[#94A3B8] font-bold uppercase">REQUIRED RUN RATE</div>
                  <div className="text-lg font-black text-[#EF4444] font-mono mt-1">
                    {match.requiredRunRate || '9.00'}
                  </div>
                </div>

                <div className="bg-[#0B0E14] border border-[#1E2738] rounded-xl p-3 text-center">
                  <div className="text-[10px] text-[#94A3B8] font-bold uppercase">TARGET SCORE</div>
                  <div className="text-lg font-black text-[#38BDF8] font-mono mt-1">
                    {match.targetScore || '183'}
                  </div>
                </div>

                <div className="bg-[#0B0E14] border border-[#1E2738] rounded-xl p-3 text-center">
                  <div className="text-[10px] text-[#94A3B8] font-bold uppercase">PROJECTED FINISH</div>
                  <div className="text-lg font-black text-[#10B981] font-mono mt-1">
                    185 - 192
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: INTERACTIVE SCORECARD */}
          {activeTab === 'scorecard' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between bg-[#0B0E14] p-2 rounded-xl border border-[#1E2738]">
                <div className="text-xs font-bold text-white uppercase pl-2">Full Match Scorecard</div>
                
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setScorecardTeam('team1')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      scorecardTeam === 'team1' ? 'bg-[#FACC15] text-black' : 'text-[#94A3B8] hover:text-white'
                    }`}
                  >
                    {match.team1.shortName} Innings
                  </button>
                  <button
                    onClick={() => setScorecardTeam('team2')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      scorecardTeam === 'team2' ? 'bg-[#2563EB] text-white' : 'text-[#94A3B8] hover:text-white'
                    }`}
                  >
                    {match.team2.shortName} Innings
                  </button>
                </div>
              </div>

              {/* Batting Table */}
              <div className="bg-[#0B0E14] border border-[#1E2738] rounded-xl overflow-x-auto">
                <table className="w-full text-left text-xs font-sans">
                  <thead>
                    <tr className="bg-[#161C28] text-[#94A3B8] font-mono border-b border-[#222D40]">
                      <th className="py-2.5 px-3">BATSMAN</th>
                      <th className="py-2.5 px-3">DISMISSAL</th>
                      <th className="py-2.5 px-2 text-right">R</th>
                      <th className="py-2.5 px-2 text-right">B</th>
                      <th className="py-2.5 px-2 text-right">4s</th>
                      <th className="py-2.5 px-2 text-right">6s</th>
                      <th className="py-2.5 px-3 text-right">SR</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1A2234]">
                    {(scorecardTeam === 'team1' ? scorecard.team1Batting : scorecard.team2Batting).map((bat) => (
                      <tr key={bat.id} className={bat.isCurrent ? 'bg-[#FACC15]/10 text-white font-bold' : 'hover:bg-[#121722]'}>
                        <td className="py-2 px-3 font-bold text-white flex items-center gap-1.5">
                          <span>{bat.name}</span>
                          {bat.isCurrent && <span className="text-[9px] bg-[#FACC15] text-black px-1 rounded font-extrabold">CREASE</span>}
                        </td>
                        <td className="py-2 px-3 text-[#94A3B8] text-[11px] truncate max-w-[140px]">{bat.status}</td>
                        <td className="py-2 px-2 text-right font-mono font-black text-[#FDE047]">{bat.runs}</td>
                        <td className="py-2 px-2 text-right font-mono text-[#CBD5E1]">{bat.balls}</td>
                        <td className="py-2 px-2 text-right font-mono text-white">{bat.fours}</td>
                        <td className="py-2 px-2 text-right font-mono text-[#FACC15]">{bat.sixes}</td>
                        <td className="py-2 px-3 text-right font-mono text-[#38BDF8]">{bat.strikeRate}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Bowling Table */}
              <div className="bg-[#0B0E14] border border-[#1E2738] rounded-xl overflow-x-auto">
                <div className="p-2 bg-[#161C28] text-xs font-bold text-[#CBD5E1] border-b border-[#222D40]">
                  BOWLING ANALYSIS ({scorecardTeam === 'team1' ? match.team2.shortName : match.team1.shortName})
                </div>
                <table className="w-full text-left text-xs font-sans">
                  <thead>
                    <tr className="text-[#94A3B8] font-mono border-b border-[#1E2738]">
                      <th className="py-2 px-3">BOWLER</th>
                      <th className="py-2 px-2 text-right">O</th>
                      <th className="py-2 px-2 text-right">M</th>
                      <th className="py-2 px-2 text-right">R</th>
                      <th className="py-2 px-2 text-right">W</th>
                      <th className="py-2 px-3 text-right">ECON</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1A2234]">
                    {(scorecardTeam === 'team1' ? scorecard.team1Bowling : scorecard.team2Bowling).map((bw) => (
                      <tr key={bw.id} className={bw.isCurrent ? 'bg-[#38BDF8]/10 text-white font-bold' : 'hover:bg-[#121722]'}>
                        <td className="py-2 px-3 font-bold text-white flex items-center gap-1">
                          <span>{bw.name}</span>
                          {bw.isCurrent && <span className="text-[9px] bg-[#38BDF8] text-black px-1 rounded font-extrabold">BOWLING</span>}
                        </td>
                        <td className="py-2 px-2 text-right font-mono text-[#CBD5E1]">{bw.overs}</td>
                        <td className="py-2 px-2 text-right font-mono text-[#94A3B8]">{bw.maidens}</td>
                        <td className="py-2 px-2 text-right font-mono text-white">{bw.runs}</td>
                        <td className="py-2 px-2 text-right font-mono font-black text-[#EF4444]">{bw.wickets}</td>
                        <td className="py-2 px-3 text-right font-mono text-[#38BDF8]">{bw.economy}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: INNINGS WORM & MANHATTAN CHART */}
          {activeTab === 'worm' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white uppercase flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-[#FACC15]" />
                  <span>20 OVERS RUN PROGRESSION (WORM CHART)</span>
                </span>
                <span className="text-[10px] text-[#94A3B8]">{match.team1.shortName} vs {match.team2.shortName}</span>
              </div>

              <div className="h-56 w-full bg-[#0B0E14] border border-[#1E2738] rounded-xl p-2">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={wormData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1E2738" />
                    <XAxis dataKey="over" stroke="#64748B" tick={{ fontSize: 10 }} label={{ value: 'Over', position: 'insideBottom', offset: -2 }} />
                    <YAxis stroke="#64748B" tick={{ fontSize: 10 }} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#161C28', borderColor: '#2A354A', borderRadius: '8px', fontSize: '11px' }}
                    />
                    <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '4px' }} />
                    <Area type="monotone" dataKey="team1Runs" name={match.team1.shortName} stroke="#FACC15" strokeWidth={2} fillOpacity={0.15} fill="#FACC15" />
                    <Area type="monotone" dataKey="team2Runs" name={match.team2.shortName} stroke="#2563EB" strokeWidth={2} fillOpacity={0.15} fill="#2563EB" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Run Rate per Over Bars */}
              <div className="bg-[#0B0E14] border border-[#1E2738] rounded-xl p-3 space-y-2">
                <div className="text-xs font-bold text-[#CBD5E1] uppercase">Match Manhattan Summary</div>
                <div className="h-32 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={wormData.slice(0, 18)}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1E2738" />
                      <XAxis dataKey="over" stroke="#64748B" tick={{ fontSize: 9 }} />
                      <YAxis stroke="#64748B" tick={{ fontSize: 9 }} />
                      <Tooltip contentStyle={{ backgroundColor: '#161C28', borderColor: '#2A354A', borderRadius: '8px', fontSize: '11px' }} />
                      <Bar dataKey="team1Runs" name={match.team1.shortName} fill="#FACC15" radius={[2, 2, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: PARTNERSHIP & BOUNDARY MATRIX */}
          {activeTab === 'boundaries' && (
            <div className="space-y-4">
              {/* Active Partnership Card */}
              <div className="bg-[#0B0E14] border border-[#1E2738] rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between border-b border-[#1E2738] pb-2">
                  <div className="flex items-center gap-2">
                    <Swords className="w-4 h-4 text-[#FACC15]" />
                    <span className="text-xs font-bold uppercase text-white">ACTIVE PARTNERSHIP</span>
                  </div>
                  <span className="text-sm font-black text-[#FDE047] font-mono">
                    {partnership.runs} runs <span className="text-xs text-[#94A3B8]">({partnership.balls}b)</span>
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-white">{partnership.player1}</div>
                    <div className="text-[10px] text-[#94A3B8]">28 runs (11b)</div>
                  </div>
                  <div className="text-center font-mono text-[10px] text-[#38BDF8]">
                    RR: {((partnership.runs / partnership.balls) * 6).toFixed(2)}
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-white">{partnership.player2}</div>
                    <div className="text-[10px] text-[#94A3B8]">30 runs (13b)</div>
                  </div>
                </div>

                {/* Contribution bar */}
                <div className="h-2.5 w-full bg-[#1F293D] rounded-full overflow-hidden flex">
                  <div className="h-full bg-[#FACC15] w-[48%]" />
                  <div className="h-full bg-[#38BDF8] w-[52%]" />
                </div>
              </div>

              {/* Boundary Matrix Breakdown */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-[#0B0E14] border border-[#1E2738] rounded-xl p-3 text-center">
                  <div className="text-[10px] text-[#94A3B8] font-bold uppercase">FOURS HIT</div>
                  <div className="text-2xl font-black text-[#38BDF8] font-mono mt-1">
                    {boundaryStats.foursCount}
                  </div>
                  <div className="text-[10px] text-[#64748B] mt-0.5">{boundaryStats.foursCount * 4} Runs</div>
                </div>

                <div className="bg-[#0B0E14] border border-[#1E2738] rounded-xl p-3 text-center">
                  <div className="text-[10px] text-[#94A3B8] font-bold uppercase">SIXES HIT</div>
                  <div className="text-2xl font-black text-[#FACC15] font-mono mt-1">
                    {boundaryStats.sixesCount}
                  </div>
                  <div className="text-[10px] text-[#64748B] mt-0.5">{boundaryStats.sixesCount * 6} Runs</div>
                </div>

                <div className="bg-[#0B0E14] border border-[#1E2738] rounded-xl p-3 text-center">
                  <div className="text-[10px] text-[#94A3B8] font-bold uppercase">DOT BALLS %</div>
                  <div className="text-2xl font-black text-[#EF4444] font-mono mt-1">
                    {boundaryStats.dotsPercentage}%
                  </div>
                  <div className="text-[10px] text-[#64748B] mt-0.5">Control Index</div>
                </div>

                <div className="bg-[#0B0E14] border border-[#1E2738] rounded-xl p-3 text-center">
                  <div className="text-[10px] text-[#94A3B8] font-bold uppercase">BOUNDARY RUNS</div>
                  <div className="text-2xl font-black text-[#10B981] font-mono mt-1">
                    {boundaryStats.totalBoundaryRuns}
                  </div>
                  <div className="text-[10px] text-[#64748B] mt-0.5">71% of Total Score</div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: HEAD-TO-HEAD & VENUE ANALYTICS */}
          {activeTab === 'h2h' && (
            <div className="space-y-4">
              <div className="bg-[#0B0E14] border border-[#1E2738] rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between border-b border-[#1E2738] pb-2">
                  <span className="text-xs font-bold text-white uppercase">HEAD-TO-HEAD RECORD</span>
                  <span className="text-xs font-mono font-bold text-[#FACC15]">{h2h.totalMatches} Matches Played</span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="p-3 bg-[#161C28] rounded-xl border border-[#222D40]">
                    <div className="text-sm font-black text-[#FACC15]">{match.team1.name}</div>
                    <div className="text-2xl font-mono font-black text-white mt-1">{h2h.team1Wins} Wins</div>
                  </div>

                  <div className="p-3 bg-[#161C28] rounded-xl border border-[#222D40]">
                    <div className="text-sm font-black text-[#38BDF8]">{match.team2.name}</div>
                    <div className="text-2xl font-mono font-black text-white mt-1">{h2h.team2Wins} Wins</div>
                  </div>
                </div>

                {/* Venue details */}
                <div className="pt-2 border-t border-[#1E2738] grid grid-cols-2 gap-2 text-xs text-[#CBD5E1]">
                  <div>
                    <span className="text-[#94A3B8]">Venue Avg 1st Innings:</span>{' '}
                    <strong className="font-mono text-[#FDE047]">{h2h.avgVenueScore}</strong>
                  </div>
                  <div>
                    <span className="text-[#94A3B8]">Pace vs Spin Wickets:</span>{' '}
                    <strong className="font-mono text-[#38BDF8]">{h2h.paceWicketsPct}% / {h2h.spinWicketsPct}%</strong>
                  </div>
                  <div>
                    <span className="text-[#94A3B8]">Toss Winner:</span>{' '}
                    <strong className="text-white">{h2h.tossWinner}</strong>
                  </div>
                  <div>
                    <span className="text-[#94A3B8]">Toss Decision:</span>{' '}
                    <strong className="text-white">{h2h.tossDecision}</strong>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

    </div>
  );
};
