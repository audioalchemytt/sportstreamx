import React, { useState } from 'react';
import { Play, Film, Eye, Clock, X } from 'lucide-react';
import { HighlightClip } from '../types';
import { MOCK_HIGHLIGHTS } from '../data/mockData';
import { SafeImage } from './SafeImage';
import { useTheme } from '../context/ThemeContext';

export const HighlightsVault: React.FC = () => {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const [selectedClip, setSelectedClip] = useState<HighlightClip | null>(null);

  return (
    <div className={`border rounded-2xl p-4 shadow-sm transition-colors ${
      isLight ? 'bg-white border-slate-200 text-slate-900' : 'bg-[#121722] border-[#222D40] text-white shadow-xl'
    }`}>
      {/* Header */}
      <div className={`flex items-center justify-between border-b pb-3 mb-4 ${
        isLight ? 'border-slate-200' : 'border-[#222D40]'
      }`}>
        <div className="flex items-center gap-2">
          <Film className={`w-5 h-5 ${isLight ? 'text-blue-600' : 'text-[#FACC15]'}`} />
          <div>
            <h3 className={`font-extrabold text-sm uppercase tracking-wide ${isLight ? 'text-slate-900' : 'text-white'}`}>
              MATCH HIGHLIGHTS & REPLAY VAULT
            </h3>
            <p className={`text-[11px] ${isLight ? 'text-slate-500' : 'text-[#94A3B8]'}`}>CPL mega sixes, hat-tricks, and match-winning moments</p>
          </div>
        </div>

        <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${
          isLight ? 'text-blue-700 bg-blue-50 border-blue-200' : 'text-[#FACC15] bg-[#FACC15]/10 border-[#FACC15]/30'
        }`}>
          ULTRA HD REPLAYS
        </span>
      </div>

      {/* Grid of Highlight Clips */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {MOCK_HIGHLIGHTS.map((clip) => (
          <div
            key={clip.id}
            onClick={() => setSelectedClip(clip)}
            className={`group relative border rounded-xl overflow-hidden transition-all cursor-pointer shadow-sm ${
              isLight 
                ? 'bg-slate-50 border-slate-200 hover:border-blue-600' 
                : 'bg-[#0B0E14] border-[#1E2738] hover:border-[#EAB308]'
            }`}
          >
            {/* Thumbnail */}
            <div className="relative aspect-video w-full overflow-hidden bg-black">
              <SafeImage
                src={clip.thumbnail}
                alt={clip.title}
                fallbackType="thumbnail"
                className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300 opacity-90 group-hover:opacity-100"
              />

              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/10 transition-all">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  isLight ? 'bg-blue-600 text-white shadow-md' : 'bg-[#EAB308] text-black shadow-[0_0_20px_rgba(234,179,8,0.8)]'
                }`}>
                  <Play className={`w-5 h-5 translate-x-0.5 ${isLight ? 'fill-white text-white' : 'fill-black text-black'}`} />
                </div>
              </div>

              {/* Duration Badge */}
              <span className="absolute bottom-2 right-2 bg-black/80 backdrop-blur text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded">
                {clip.duration}
              </span>

              {/* Category Badge */}
              <span className={`absolute top-2 left-2 font-extrabold text-[10px] uppercase px-2 py-0.5 rounded ${
                isLight ? 'bg-blue-600 text-white' : 'bg-[#EAB308] text-black'
              }`}>
                {clip.category}
              </span>
            </div>

            {/* Info */}
            <div className="p-3">
              <h4 className={`font-bold text-xs line-clamp-2 transition-colors ${
                isLight ? 'text-slate-900 group-hover:text-blue-600' : 'text-white group-hover:text-[#FDE047]'
              }`}>
                {clip.title}
              </h4>
              <div className={`flex items-center justify-between mt-2 text-[10px] ${
                isLight ? 'text-slate-500' : 'text-[#94A3B8]'
              }`}>
                <span className="flex items-center gap-1">
                  <Eye className={`w-3 h-3 ${isLight ? 'text-blue-600' : 'text-[#38BDF8]'}`} />
                  {clip.views}
                </span>
                <span>{clip.timeAgo}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Video Modal Player */}
      {selectedClip && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#121722] border border-[#2A354A] rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl relative">
            <div className="flex items-center justify-between p-4 border-b border-[#222D40]">
              <h3 className="font-bold text-sm text-white">{selectedClip.title}</h3>
              <button
                onClick={() => setSelectedClip(null)}
                className="p-1.5 bg-[#1A2234] hover:bg-[#25314A] rounded-full text-[#94A3B8] hover:text-white transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-video w-full bg-black">
              <video
                src={selectedClip.videoUrl}
                controls
                autoPlay
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

