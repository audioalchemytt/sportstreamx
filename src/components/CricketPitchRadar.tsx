import React, { useState } from 'react';
import { Target, Zap, Activity, Compass, Flame, ArrowUpRight } from 'lucide-react';
import { MatchDetails } from '../types';

interface CricketPitchRadarProps {
  match: MatchDetails;
}

export const CricketPitchRadar: React.FC<CricketPitchRadarProps> = ({ match }) => {
  const [activeTab, setActiveTab] = useState<'pitch' | 'wagon' | 'field'>('pitch');
  const [selectedBallIndex, setSelectedBallIndex] = useState(0);

  const sampleBalls = [
    { over: '18.0', event: 'SIX', length: 'Full Toss', speed: 142.5, run: 6, desc: 'Over Long-on (98m)' },
    { over: '17.5', event: 'TWO', length: 'Good Length', speed: 146.2, run: 2, desc: 'Deep Mid-wicket' },
    { over: '17.4', event: 'WICKET', length: 'Full Outside Off', speed: 148.0, run: 0, desc: 'Caught at Deep Cover' },
    { over: '17.3', event: 'FOUR', length: 'Short Cutter', speed: 128.4, run: 4, desc: 'Third Man Edge' },
  ];

  const activeBall = sampleBalls[selectedBallIndex] || sampleBalls[0];

  return (
    <div className="bg-[#121722] border border-[#222D40] rounded-2xl p-4 shadow-xl text-white">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#222D40] pb-3 mb-4">
        <div className="flex items-center gap-2">
          <Target className="w-5 h-5 text-[#FACC15]" />
          <div>
            <h3 className="font-extrabold text-sm uppercase text-white tracking-wide">
              PITCH RADAR & SHOT VISUALIZER
            </h3>
            <p className="text-[11px] text-[#94A3B8]">3D Pitch Bounce, Ball Trajectory & Field Layout</p>
          </div>
        </div>

        {/* Mode Switchers */}
        <div className="flex items-center gap-1 bg-[#1A2234] p-1 rounded-xl border border-[#2A354A]">
          <button
            onClick={() => setActiveTab('pitch')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'pitch' ? 'bg-[#EAB308] text-black shadow' : 'text-[#94A3B8] hover:text-white'
            }`}
          >
            3D Pitch
          </button>
          <button
            onClick={() => setActiveTab('wagon')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'wagon' ? 'bg-[#EAB308] text-black shadow' : 'text-[#94A3B8] hover:text-white'
            }`}
          >
            Wagon Wheel
          </button>
        </div>
      </div>

      {/* Main Pitch Graphic Container */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        
        {/* Canvas / Visual Pitch Area */}
        <div className="lg:col-span-2 relative bg-[#0B0E14] border border-[#1E2738] rounded-xl p-4 h-64 flex flex-col items-center justify-center overflow-hidden group">
          
          {/* Pitch Green Grass Field Layer */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#064E3B]/30 via-[#065F46]/20 to-[#0B0E14] opacity-80" />

          {/* 3D Pitch Strip */}
          <div className="relative w-48 h-full bg-[#3F2E21] border-2 border-[#5C4231] rounded-sm shadow-2xl flex flex-col justify-between p-2 overflow-hidden transform perspective-500">
            {/* Crease Lines */}
            <div className="w-full h-1 bg-[#E2E8F0] shadow" /> {/* Bowling Crease */}
            
            {/* Pitch Length Zones */}
            <div className="absolute top-4 left-0 right-0 h-8 bg-[#EF4444]/20 border-y border-[#EF4444]/30 flex items-center justify-center text-[9px] font-bold text-[#EF4444]">
              SHORT
            </div>
            <div className="absolute top-14 left-0 right-0 h-12 bg-[#FACC15]/20 border-y border-[#FACC15]/30 flex items-center justify-center text-[9px] font-bold text-[#FACC15]">
              GOOD LENGTH
            </div>
            <div className="absolute top-28 left-0 right-0 h-10 bg-[#10B981]/20 border-y border-[#10B981]/30 flex items-center justify-center text-[9px] font-bold text-[#10B981]">
              FULL / YORKER
            </div>

            {/* Ball Impact Marker */}
            <div className="absolute top-24 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-[#EF4444] border-2 border-white shadow-[0_0_15px_rgba(239,68,68,1)] animate-ping" />
            <div className="absolute top-24 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-[#EF4444] border-2 border-white flex items-center justify-center text-[8px] font-black text-white">
              {activeBall.event[0]}
            </div>

            {/* Stumps Bottom */}
            <div className="w-full flex justify-center gap-1 my-1">
              <div className="w-1 h-3 bg-white" />
              <div className="w-1 h-3 bg-white" />
              <div className="w-1 h-3 bg-white" />
            </div>

            <div className="w-full h-1 bg-[#E2E8F0] shadow" /> {/* Batting Crease */}
          </div>

          {/* Ball Trajectory SVG Line Overlay */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <path
              d="M 220 30 Q 250 120 280 200"
              fill="none"
              stroke="#FACC15"
              strokeWidth="3"
              strokeDasharray="5,5"
              className="animate-pulse"
            />
          </svg>

          {/* Speed & Event Banner Overlay */}
          <div className="absolute top-3 right-3 bg-[#121722]/90 backdrop-blur border border-[#2A354A] rounded-lg p-2.5 shadow-xl text-right">
            <div className="text-[10px] text-[#94A3B8] font-bold uppercase">BALL SPEED RADAR</div>
            <div className="text-xl font-black text-[#FDE047] font-mono flex items-center justify-end gap-1">
              <Zap className="w-4 h-4 text-[#FACC15] fill-current" />
              {activeBall.speed} <span className="text-xs font-normal text-white">km/h</span>
            </div>
            <div className="text-[10px] font-bold text-[#38BDF8]">{activeBall.length}</div>
          </div>

          <div className="absolute bottom-3 left-3 bg-[#121722]/90 backdrop-blur border border-[#2A354A] rounded-lg p-2 shadow-xl">
            <div className="text-[10px] text-[#94A3B8]">SHOT PLACEMENT</div>
            <div className="text-xs font-extrabold text-[#10B981]">{activeBall.desc}</div>
          </div>
        </div>

        {/* Ball Selector & Bowler Stats */}
        <div className="bg-[#0B0E14] border border-[#1E2738] rounded-xl p-3 flex flex-col justify-between">
          <div>
            <div className="text-xs font-extrabold text-[#FACC15] uppercase mb-2 flex items-center justify-between">
              <span>RECENT BALL LOG</span>
              <span className="text-[10px] text-[#94A3B8]">Click to inspect</span>
            </div>

            <div className="space-y-1.5">
              {sampleBalls.map((b, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedBallIndex(idx)}
                  className={`w-full text-left p-2 rounded-lg border text-xs flex items-center justify-between transition-all cursor-pointer ${
                    selectedBallIndex === idx
                      ? 'bg-[#182133] border-[#EAB308] text-white'
                      : 'bg-[#121722] border-[#222B3D] text-[#94A3B8] hover:bg-[#1A2234]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#1A2234] text-[#FACC15]">
                      {b.over}
                    </span>
                    <span className="font-bold text-white">{b.event}</span>
                  </div>
                  <span className="font-mono text-[10px] text-[#38BDF8]">{b.speed} km/h</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-[#1E2738] text-xs">
            <div className="flex items-center justify-between text-[#94A3B8] text-[11px]">
              <span>Current Bowler:</span>
              <span className="font-bold text-white">{match.currentBowler?.name}</span>
            </div>
            <div className="flex items-center justify-between font-mono text-xs mt-1">
              <span className="text-[#FACC15]">Overs: {match.currentBowler?.overs}</span>
              <span className="text-white">Wickets: {match.currentBowler?.wickets}</span>
              <span className="text-[#38BDF8]">Econ: {match.currentBowler?.economy}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
