import React, { useState } from 'react';
import { 
  Target, 
  Zap, 
  Activity, 
  Compass, 
  Flame, 
  BarChart3, 
  PieChart, 
  Layers, 
  Gauge, 
  Wind, 
  Thermometer, 
  TrendingUp,
  Shield,
  CircleDot
} from 'lucide-react';
import { MatchDetails } from '../types';
import { useTheme } from '../context/ThemeContext';

interface CricketPitchRadarProps {
  match: MatchDetails;
}

export const CricketPitchRadar: React.FC<CricketPitchRadarProps> = ({ match }) => {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const [activeTab, setActiveTab] = useState<'lengths' | 'wagon' | 'seam' | 'heatmap'>('lengths');
  const [selectedBallIndex, setSelectedBallIndex] = useState(0);

  const sampleBalls = [
    { over: '18.0', event: 'SIX', length: 'Full Toss', speed: 142.5, run: 6, desc: 'Over Long-on (98m)', bounceCm: 112, seamDeg: 0.2 },
    { over: '17.5', event: 'TWO', length: 'Good Length', speed: 146.2, run: 2, desc: 'Deep Mid-wicket', bounceCm: 74, seamDeg: 1.4 },
    { over: '17.4', event: 'WICKET', length: 'Full Outside Off', speed: 148.0, run: 0, desc: 'Caught Deep Cover', bounceCm: 48, seamDeg: 2.1 },
    { over: '17.3', event: 'FOUR', length: 'Short Cutter', speed: 128.4, run: 4, desc: 'Third Man Edge', bounceCm: 135, seamDeg: 3.2 },
    { over: '17.2', event: 'DOT', length: 'Yorker Line', speed: 144.1, run: 0, desc: 'Blocked at Crease', bounceCm: 18, seamDeg: 0.5 },
  ];

  const activeBall = sampleBalls[selectedBallIndex] || sampleBalls[0];

  // Statistical data replacing all graphical field placeholders
  const lengthStats = [
    { name: 'Good Length (6-8m)', pct: 54, runs: 62, wkts: 3, econ: 6.8, bounce: '65-80 cm', color: '#10B981' },
    { name: 'Short / Bouncer (8-10m)', pct: 22, runs: 45, wkts: 1, econ: 9.2, bounce: '120-145 cm', color: '#EF4444' },
    { name: 'Full / Yorker (0-4m)', pct: 18, runs: 28, wkts: 2, econ: 5.4, bounce: '15-35 cm', color: '#38BDF8' },
    { name: 'Full Toss', pct: 6, runs: 18, wkts: 0, econ: 18.0, bounce: '110+ cm', color: '#FACC15' }
  ];

  const wagonSectorStats = [
    { sector: 'Deep Mid-Wicket & Cow Corner', pct: 28, runs: 46, fours: 4, sixes: 3, efficiency: 'High Impact' },
    { sector: 'Long-On & Straight Drive', pct: 22, runs: 36, fours: 3, sixes: 2, efficiency: 'Optimal Risk' },
    { sector: 'Cover & Extra Cover', pct: 18, runs: 30, fours: 4, sixes: 1, efficiency: 'High Control' },
    { sector: 'Point & Backward Point', pct: 14, runs: 22, fours: 3, sixes: 0, efficiency: 'Moderate' },
    { sector: 'Fine Leg & Square Leg', pct: 12, runs: 18, fours: 2, sixes: 1, efficiency: 'High Control' },
    { sector: 'Third Man Edge', pct: 6, runs: 10, fours: 1, sixes: 0, efficiency: 'Unintentional' }
  ];

  const lineHeatmap = [
    { zone: 'Outside Off (6th-7th Stump)', pct: 42, wkts: 3, econ: 6.4, status: 'Tight Line' },
    { zone: 'Off Stump Channel', pct: 32, wkts: 2, econ: 7.8, status: 'Attacking' },
    { zone: 'Middle & Leg Line', pct: 18, wkts: 1, econ: 9.8, status: 'Flickable' },
    { zone: 'Wide Outside Off / Leg', pct: 8, wkts: 0, econ: 14.0, status: 'Wayward' }
  ];

  return (
    <div className={`border rounded-2xl p-4 shadow-sm space-y-4 transition-colors ${
      isLight ? 'bg-white border-slate-200 text-slate-900' : 'bg-[#121722] border-[#222D40] text-white shadow-xl'
    }`}>
      
      {/* Header */}
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-3 ${
        isLight ? 'border-slate-200' : 'border-[#222D40]'
      }`}>
        <div className="flex items-center gap-2">
          <div className={`p-2 rounded-xl border ${
            isLight ? 'bg-blue-50 border-blue-200 text-blue-600' : 'bg-[#FACC15]/10 border-[#FACC15]/30 text-[#FACC15]'
          }`}>
            <Gauge className="w-5 h-5" />
          </div>
          <div>
            <h3 className={`font-extrabold text-sm uppercase tracking-wide flex items-center gap-2 ${
              isLight ? 'text-slate-900' : 'text-white'
            }`}>
              <span>PITCH STATS & DELIVERY TELEMETRY</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold border ${
                isLight ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-[#10B981]/20 border-[#10B981]/40 text-[#34D399]'
              }`}>
                HIGH DENSITY DATA
              </span>
            </h3>
            <p className={`text-[11px] ${isLight ? 'text-slate-500' : 'text-[#94A3B8]'}`}>Comprehensive length analysis, seam movement & directional scoring stats</p>
          </div>
        </div>

        {/* Analytics Mode Switchers */}
        <div className={`flex items-center gap-1 p-1 rounded-xl border overflow-x-auto scrollbar-none ${
          isLight ? 'bg-slate-100 border-slate-200' : 'bg-[#0B0E14] border-[#222D40]'
        }`}>
          <button
            onClick={() => setActiveTab('lengths')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer shrink-0 ${
              activeTab === 'lengths' 
                ? isLight ? 'bg-blue-600 text-white shadow' : 'bg-[#FACC15] text-black shadow' 
                : isLight ? 'text-slate-600 hover:text-slate-900' : 'text-[#94A3B8] hover:text-white'
            }`}
          >
            Length Matrix
          </button>
          <button
            onClick={() => setActiveTab('wagon')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer shrink-0 ${
              activeTab === 'wagon' 
                ? isLight ? 'bg-blue-600 text-white shadow' : 'bg-[#FACC15] text-black shadow' 
                : isLight ? 'text-slate-600 hover:text-slate-900' : 'text-[#94A3B8] hover:text-white'
            }`}
          >
            Wagon Sectors
          </button>
          <button
            onClick={() => setActiveTab('heatmap')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer shrink-0 ${
              activeTab === 'heatmap' 
                ? isLight ? 'bg-blue-600 text-white shadow' : 'bg-[#FACC15] text-black shadow' 
                : isLight ? 'text-slate-600 hover:text-slate-900' : 'text-[#94A3B8] hover:text-white'
            }`}
          >
            Stump Line Stats
          </button>
          <button
            onClick={() => setActiveTab('seam')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer shrink-0 ${
              activeTab === 'seam' 
                ? isLight ? 'bg-blue-600 text-white shadow' : 'bg-[#FACC15] text-black shadow' 
                : isLight ? 'text-slate-600 hover:text-slate-900' : 'text-[#94A3B8] hover:text-white'
            }`}
          >
            Seam & Telemetry
          </button>
        </div>
      </div>

      {/* Main Stats Display replacing field placeholders */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        
        {/* Left Column: Comprehensive Statistical Cards */}
        <div className="lg:col-span-2 space-y-4">
          
          {/* Pitch Telemetry Quick Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div className="bg-[#0B0E14] border border-[#1E2738] rounded-xl p-3 text-center">
              <div className="text-[10px] text-[#94A3B8] font-bold uppercase flex items-center justify-center gap-1">
                <Thermometer className="w-3 h-3 text-[#FACC15]" />
                PITCH TEMP
              </div>
              <div className="text-base font-black text-white font-mono mt-1">31°C Dry</div>
            </div>

            <div className="bg-[#0B0E14] border border-[#1E2738] rounded-xl p-3 text-center">
              <div className="text-[10px] text-[#94A3B8] font-bold uppercase flex items-center justify-center gap-1">
                <Activity className="w-3 h-3 text-[#38BDF8]" />
                SEAM DEVIATION
              </div>
              <div className="text-base font-black text-[#38BDF8] font-mono mt-1">1.8° Avg</div>
            </div>

            <div className="bg-[#0B0E14] border border-[#1E2738] rounded-xl p-3 text-center">
              <div className="text-[10px] text-[#94A3B8] font-bold uppercase flex items-center justify-center gap-1">
                <Zap className="w-3 h-3 text-[#10B981]" />
                MAX BOUNCE
              </div>
              <div className="text-base font-black text-[#10B981] font-mono mt-1">145 cm</div>
            </div>

            <div className="bg-[#0B0E14] border border-[#1E2738] rounded-xl p-3 text-center">
              <div className="text-[10px] text-[#94A3B8] font-bold uppercase flex items-center justify-center gap-1">
                <Shield className="w-3 h-3 text-[#C084FC]" />
                SURFACE INDEX
              </div>
              <div className="text-base font-black text-[#C084FC] font-mono mt-1">8.6 / 10</div>
            </div>
          </div>

          {/* TAB 1: PITCH LENGTH MATRIX STATS */}
          {activeTab === 'lengths' && (
            <div className="bg-[#0B0E14] border border-[#1E2738] rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-[#1E2738] pb-2">
                <span className="text-xs font-bold text-white uppercase flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-[#FACC15]" />
                  <span>BOWLING LENGTH DISTRIBUTION & IMPACT METRICS</span>
                </span>
                <span className="text-[10px] text-[#94A3B8] font-mono">108 DELIVERIES ANALYZED</span>
              </div>

              <div className="space-y-3">
                {lengthStats.map((st, i) => (
                  <div key={i} className="bg-[#121722] p-3 rounded-xl border border-[#222D40] space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-white flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: st.color }} />
                        {st.name}
                      </span>
                      <span className="font-mono text-[#FDE047]">{st.pct}% of balls</span>
                    </div>

                    {/* Progress Bar */}
                    <div className="h-2 w-full bg-[#1A2234] rounded-full overflow-hidden">
                      <div style={{ width: `${st.pct}%`, backgroundColor: st.color }} className="h-full rounded-full transition-all duration-500" />
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-mono text-[#94A3B8] pt-1">
                      <span>Runs: <strong className="text-white">{st.runs}</strong></span>
                      <span>Wickets: <strong className="text-[#EF4444] font-bold">{st.wkts}</strong></span>
                      <span>Economy: <strong className="text-[#38BDF8]">{st.econ}</strong></span>
                      <span>Bounce: <strong className="text-white">{st.bounce}</strong></span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: WAGON SECTOR DIRECTIONAL STATS */}
          {activeTab === 'wagon' && (
            <div className="bg-[#0B0E14] border border-[#1E2738] rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-[#1E2738] pb-2">
                <span className="text-xs font-bold text-white uppercase flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#38BDF8]" />
                  <span>DIRECTIONAL SCORING BREAKDOWN (WAGON WHEEL)</span>
                </span>
                <span className="text-[10px] text-[#94A3B8] font-mono">162 RUNS SCORED</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {wagonSectorStats.map((sec, idx) => (
                  <div key={idx} className="bg-[#121722] p-3 rounded-xl border border-[#222D40] space-y-1">
                    <div className="text-xs font-bold text-white truncate">{sec.sector}</div>
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-[#FACC15] font-black">{sec.runs} runs ({sec.pct}%)</span>
                      <span className="text-[10px] text-[#34D399] bg-[#10B981]/10 px-1.5 py-0.5 rounded border border-[#10B981]/30">{sec.efficiency}</span>
                    </div>
                    <div className="text-[10px] text-[#94A3B8] font-mono pt-1">
                      4s: <strong className="text-white">{sec.fours}</strong> | 6s: <strong className="text-[#FACC15]">{sec.sixes}</strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: STUMP LINE HEATMAP STATS */}
          {activeTab === 'heatmap' && (
            <div className="bg-[#0B0E14] border border-[#1E2738] rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-[#1E2738] pb-2">
                <span className="text-xs font-bold text-white uppercase flex items-center gap-2">
                  <Target className="w-4 h-4 text-[#10B981]" />
                  <span>STUMP LINE & OFF-SIDE/LEG-SIDE CONTROL STATS</span>
                </span>
                <span className="text-[10px] text-[#94A3B8] font-mono font-bold">STUMP RADAR</span>
              </div>

              <div className="space-y-2">
                {lineHeatmap.map((line, i) => (
                  <div key={i} className="bg-[#121722] p-3 rounded-xl border border-[#222D40] flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-white">{line.zone}</div>
                      <div className="text-[10px] text-[#94A3B8]">{line.status}</div>
                    </div>
                    <div className="text-right font-mono text-xs">
                      <div className="font-black text-[#FDE047]">{line.pct}% Balls</div>
                      <div className="text-[10px] text-[#94A3B8]">
                        <span className="text-[#EF4444]">{line.wkts} Wkts</span> | Econ {line.econ}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: SEAM & TELEMETRY */}
          {activeTab === 'seam' && (
            <div className="bg-[#0B0E14] border border-[#1E2738] rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-[#1E2738] pb-2">
                <span className="text-xs font-bold text-white uppercase flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#C084FC]" />
                  <span>BOWLER RELEASE SPEED & BALL DYNAMICS TELEMETRY</span>
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                <div className="bg-[#121722] p-3 rounded-xl border border-[#222D40]">
                  <div className="text-[10px] text-[#94A3B8]">AVERAGE RELEASE SPEED</div>
                  <div className="text-xl font-black text-[#FDE047] mt-1">143.8 km/h</div>
                </div>

                <div className="bg-[#121722] p-3 rounded-xl border border-[#222D40]">
                  <div className="text-[10px] text-[#94A3B8]">PEAK RELEASE SPEED</div>
                  <div className="text-xl font-black text-[#EF4444] mt-1">149.2 km/h</div>
                </div>

                <div className="bg-[#121722] p-3 rounded-xl border border-[#222D40]">
                  <div className="text-[10px] text-[#94A3B8]">SEAM MOVEMENT ANGLE</div>
                  <div className="text-xl font-black text-[#38BDF8] mt-1">1.8° Outswing</div>
                </div>

                <div className="bg-[#121722] p-3 rounded-xl border border-[#222D40]">
                  <div className="text-[10px] text-[#94A3B8]">SPIN DEVIATION (SPINNERS)</div>
                  <div className="text-xl font-black text-[#10B981] mt-1">3.4° Off-Break</div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Right Column: Ball-by-Ball Inspection Log */}
        <div className="bg-[#0B0E14] border border-[#1E2738] rounded-xl p-3 flex flex-col justify-between">
          <div>
            <div className="text-xs font-extrabold text-[#FACC15] uppercase mb-2 flex items-center justify-between">
              <span>REAL-TIME DELIVERY TELEMETRY</span>
              <span className="text-[10px] text-[#94A3B8]">Select ball</span>
            </div>

            <div className="space-y-1.5">
              {sampleBalls.map((b, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedBallIndex(idx)}
                  className={`w-full text-left p-2.5 rounded-lg border text-xs flex items-center justify-between transition-all cursor-pointer ${
                    selectedBallIndex === idx
                      ? 'bg-[#182133] border-[#EAB308] text-white shadow-lg'
                      : 'bg-[#121722] border-[#222B3D] text-[#94A3B8] hover:bg-[#1A2234]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#1A2234] text-[#FACC15]">
                      {b.over}
                    </span>
                    <span className="font-bold text-white">{b.event}</span>
                  </div>
                  <div className="text-right font-mono text-[10px]">
                    <div className="text-[#38BDF8] font-bold">{b.speed} km/h</div>
                    <div className="text-[#94A3B8] text-[9px]">{b.length}</div>
                  </div>
                </button>
              ))}
            </div>

            {/* Inspected Ball Detailed Matrix */}
            <div className="mt-3 bg-[#121722] border border-[#222D40] rounded-xl p-3 space-y-1.5 text-xs">
              <div className="text-[10px] font-bold text-[#FACC15] uppercase">INSPECTED BALL STATS</div>
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-[#94A3B8]">Bounce Height:</span>
                <span className="font-bold text-white">{activeBall.bounceCm} cm</span>
              </div>
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-[#94A3B8]">Seam Angle:</span>
                <span className="font-bold text-[#38BDF8]">{activeBall.seamDeg}°</span>
              </div>
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-[#94A3B8]">Placement:</span>
                <span className="font-bold text-[#10B981]">{activeBall.desc}</span>
              </div>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-[#1E2738] text-xs">
            <div className="flex items-center justify-between text-[#94A3B8] text-[11px]">
              <span>Active Bowler:</span>
              <span className="font-bold text-white">{match.currentBowler?.name}</span>
            </div>
            <div className="flex items-center justify-between font-mono text-xs mt-1">
              <span className="text-[#FACC15]">Overs: {match.currentBowler?.overs}</span>
              <span className="text-white">Wkts: {match.currentBowler?.wickets}</span>
              <span className="text-[#38BDF8]">Econ: {match.currentBowler?.economy}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
