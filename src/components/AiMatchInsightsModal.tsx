import React, { useState, useEffect } from 'react';
import { Sparkles, X, BrainCircuit, Target, Lightbulb, TrendingUp, RefreshCw, Crown, ArrowRight } from 'lucide-react';
import { MatchDetails } from '../types';

interface AiMatchInsightsModalProps {
  isOpen: boolean;
  onClose: () => void;
  match: MatchDetails;
  onOpenSubscribe?: () => void;
}

export const AiMatchInsightsModal: React.FC<AiMatchInsightsModalProps> = ({
  isOpen,
  onClose,
  match,
  onOpenSubscribe,
}) => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<{
    summary?: string;
    turningPoint?: string;
    tacticalAdvice?: string;
    prediction?: string;
  } | null>(null);

  const fetchAiInsights = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/ai/match-summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          matchName: `${match.tournament} - ${match.team1.name} vs ${match.team2.name}`,
          score: `${match.team1Score} vs ${match.team2Score}`,
          commentarySnippet: match.commentary[0]?.text || 'Dhoni on 28 (11), 18 needed off 12 balls',
        }),
      });
      const result = await res.json();
      setData(result);
    } catch (err) {
      console.error('Failed to load AI insights:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchAiInsights();
    }
  }, [isOpen, match.id]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#121722] border border-[#2A354A] rounded-2xl max-w-lg w-full p-6 shadow-2xl relative text-white">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#222D40] pb-4 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] p-[1.5px] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-white">SPORTSTREAM X AI ANALYST</h3>
              <p className="text-xs text-[#94A3B8]">Powered by Gemini 2.5 • Real-Time Tactical Breakdown</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 bg-[#1A2234] hover:bg-[#25314A] rounded-full text-[#94A3B8] hover:text-white transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        {loading ? (
          <div className="py-12 flex flex-col items-center justify-center gap-3 text-center">
            <RefreshCw className="w-8 h-8 text-[#60A5FA] animate-spin" />
            <p className="text-xs font-bold text-[#38BDF8]">Analyzing pitch condition, ball speeds & run rates...</p>
          </div>
        ) : (
          <div className="space-y-4 text-xs">
            {/* Overview */}
            <div className="bg-[#0B0E14] p-3.5 rounded-xl border border-[#1E2738]">
              <div className="flex items-center gap-2 font-extrabold text-[#FACC15] uppercase mb-1">
                <BrainCircuit className="w-4 h-4 text-[#FACC15]" />
                Live Situation Summary
              </div>
              <p className="text-[#CBD5E1] leading-relaxed">
                {data?.summary || 'CSK are in prime position needing 18 runs from 12 balls. Dhoni & Jadeja have taken control.'}
              </p>
            </div>

            {/* Turning Point */}
            <div className="bg-[#0B0E14] p-3.5 rounded-xl border border-[#1E2738]">
              <div className="flex items-center gap-2 font-extrabold text-[#EF4444] uppercase mb-1">
                <Target className="w-4 h-4 text-[#EF4444]" />
                Critical Turning Point
              </div>
              <p className="text-[#CBD5E1] leading-relaxed">
                {data?.turningPoint || '98m Six by MS Dhoni off Jasprit Bumrah in over 18.0 shifted win probability from 52% to 68%.'}
              </p>
            </div>

            {/* Tactical Advice */}
            <div className="bg-[#0B0E14] p-3.5 rounded-xl border border-[#1E2738]">
              <div className="flex items-center gap-2 font-extrabold text-[#38BDF8] uppercase mb-1">
                <Lightbulb className="w-4 h-4 text-[#38BDF8]" />
                Tactical Recommendation
              </div>
              <p className="text-[#CBD5E1] leading-relaxed">
                {data?.tacticalAdvice || 'Bowlers should target wide yorkers outside off stump to restrict arc extension.'}
              </p>
            </div>

            {/* Prediction */}
            <div className="bg-[#0B0E14] p-3.5 rounded-xl border border-[#1E2738]">
              <div className="flex items-center gap-2 font-extrabold text-[#10B981] uppercase mb-1">
                <TrendingUp className="w-4 h-4 text-[#10B981]" />
                Win Probability Forecast
              </div>
              <p className="text-[#CBD5E1] leading-relaxed">
                {data?.prediction || 'CSK win probability: 68% (favorable inside 19.4 overs).'}
              </p>
            </div>

            {/* Subscribe Teaser Box */}
            <div className="p-3.5 rounded-xl bg-gradient-to-r from-[#FACC15]/15 via-[#38BDF8]/15 to-[#FACC15]/15 border border-[#FACC15]/40 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Crown className="w-5 h-5 text-[#FACC15] shrink-0" />
                <div>
                  <div className="font-extrabold text-white text-xs">Want deeper ball-by-ball AI predictive modeling?</div>
                  <div className="text-[10px] text-[#CBD5E1]">Subscribe to Pro Analyst to unlock 3D hawkeye pitch radar & 4K streams</div>
                </div>
              </div>
              <button
                onClick={() => {
                  onClose();
                  if (onOpenSubscribe) onOpenSubscribe();
                }}
                className="px-3 py-1.5 bg-gradient-to-r from-[#FACC15] to-[#EAB308] text-black font-extrabold rounded-lg text-xs hover:shadow-[0_0_12px_rgba(250,204,21,0.4)] transition-all cursor-pointer shrink-0 flex items-center gap-1"
              >
                <span>Subscribe</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-5 pt-3 border-t border-[#222D40] flex justify-between items-center text-[11px] text-[#94A3B8]">
          <span>Refreshes dynamically on every ball</span>
          <button
            onClick={fetchAiInsights}
            className="flex items-center gap-1.5 px-3 py-1 bg-[#1A2234] hover:bg-[#25314A] text-white font-bold rounded-lg transition-all cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Re-Analyze</span>
          </button>
        </div>

      </div>
    </div>
  );
};
