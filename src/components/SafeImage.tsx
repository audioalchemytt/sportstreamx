import React, { useState } from 'react';
import { Shield, User, Tv, Trophy, Film, Camera } from 'lucide-react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackType?: 'team' | 'player' | 'user' | 'thumbnail' | 'generic';
  teamName?: string;
  teamColor?: string;
  shortName?: string;
}

/**
 * Team Crest SVG Generators for Teams (CSK, MI, KKR, RCB, RR, SRH, GT, DC, RMA, BAR, ARS, MCI, BAY, PSG, IND, AUS)
 */
export const TeamCrestSvg: React.FC<{ name: string; shortName?: string; color?: string; className?: string }> = ({
  name,
  shortName,
  color = '#EAB308',
  className = 'w-8 h-8',
}) => {
  const code = (shortName || name.slice(0, 3)).toUpperCase();
  const primaryColor = color || '#EAB308';

  return (
    <div className={`relative flex items-center justify-center shrink-0 ${className}`}>
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
        <defs>
          <linearGradient id={`crest-grad-${code}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={primaryColor} />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
        </defs>
        {/* Shield Outer Path */}
        <path
          d="M 50,5 L 88,20 C 88,65 50,92 50,92 C 50,92 12,65 12,20 Z"
          fill={`url(#crest-grad-${code})`}
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Shield Inner Star/Accent */}
        <polygon points="50,18 55,30 68,30 58,38 62,50 50,42 38,50 42,38 32,30 45,30" fill="#FFFFFF" opacity="0.3" />
        {/* Short Text Code */}
        <text
          x="50"
          y="62"
          fontSize="26"
          fontWeight="900"
          fontFamily="system-ui, sans-serif"
          fill="#FFFFFF"
          textAnchor="middle"
          letterSpacing="1"
        >
          {code}
        </text>
      </svg>
    </div>
  );
};

/**
 * Player Avatar SVG fallback
 */
export const PlayerAvatarSvg: React.FC<{ name?: string; teamColor?: string; className?: string }> = ({
  name = 'P',
  teamColor = '#FACC15',
  className = 'w-10 h-10',
}) => {
  const initial = (name[0] || 'P').toUpperCase();

  return (
    <div className={`relative rounded-full overflow-hidden flex items-center justify-center bg-slate-900 border-2 shrink-0 ${className}`} style={{ borderColor: teamColor }}>
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <circle cx="50" cy="50" r="48" fill="#1E293B" />
        {/* Player Silhouette / Jersey */}
        <circle cx="50" cy="38" r="20" fill={teamColor} opacity="0.9" />
        <path d="M 20 85 C 20 62, 32 58, 50 58 C 68 58, 80 62, 80 85 Z" fill={teamColor} opacity="0.8" />
        <text x="50" y="44" fontSize="22" fontWeight="900" fill="#000000" textAnchor="middle">
          {initial}
        </text>
      </svg>
    </div>
  );
};

/**
 * Stadium Stream Thumbnail SVG Fallback
 */
export const StadiumThumbnailSvg: React.FC<{ title?: string; className?: string }> = ({
  title = 'LIVE MATCH STREAM',
  className = 'w-full h-full',
}) => {
  return (
    <div className={`relative bg-gradient-to-br from-[#0B0E14] via-[#121826] to-[#0A0D13] flex flex-col items-center justify-center p-4 overflow-hidden ${className}`}>
      {/* Stadium Floodlights & Field Lines SVG Graphics */}
      <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 400 225" preserveAspectRatio="none">
        {/* Pitch oval */}
        <ellipse cx="200" cy="140" rx="150" ry="60" fill="none" stroke="#38BDF8" strokeWidth="2" strokeDasharray="6 4" />
        <ellipse cx="200" cy="140" rx="100" ry="40" fill="none" stroke="#10B981" strokeWidth="1.5" />
        {/* Pitch crease/center */}
        <rect x="185" y="125" width="30" height="30" fill="none" stroke="#FACC15" strokeWidth="1.5" />
        {/* Light rays */}
        <line x1="20" y1="10" x2="120" y2="120" stroke="#FDE047" strokeWidth="2" />
        <line x1="380" y1="10" x2="280" y2="120" stroke="#FDE047" strokeWidth="2" />
      </svg>

      <div className="relative z-10 flex flex-col items-center text-center space-y-2">
        <div className="p-3 rounded-full bg-[#EAB308]/20 border border-[#EAB308] text-[#FACC15] shadow-[0_0_15px_rgba(234,179,8,0.4)]">
          <Tv className="w-6 h-6" />
        </div>
        <span className="text-xs font-black text-white uppercase tracking-wider max-w-[200px] truncate">
          {title}
        </span>
        <span className="text-[10px] text-[#38BDF8] font-mono bg-[#0284C7]/20 px-2 py-0.5 rounded border border-[#0284C7]/30">
          4K ULTRA HD BROADCAST
        </span>
      </div>
    </div>
  );
};

/**
 * Safe Image Component with automatic SVG fallbacks on missing src or onError
 */
export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt = '',
  className = '',
  fallbackType = 'generic',
  teamName,
  teamColor,
  shortName,
  onError,
  ...props
}) => {
  const [hasError, setHasError] = useState(!src || src.trim() === '');

  if (hasError || !src || src.trim() === '') {
    if (fallbackType === 'team' || teamName || shortName) {
      return (
        <TeamCrestSvg
          name={teamName || alt || 'TEAM'}
          shortName={shortName}
          color={teamColor}
          className={className}
        />
      );
    }

    if (fallbackType === 'player') {
      return (
        <PlayerAvatarSvg
          name={alt || 'P'}
          teamColor={teamColor}
          className={className}
        />
      );
    }

    if (fallbackType === 'thumbnail') {
      return <StadiumThumbnailSvg title={alt || 'STADIUM STREAM'} className={className} />;
    }

    if (fallbackType === 'user') {
      return (
        <div className={`rounded-full bg-[#1E293B] border border-[#334155] flex items-center justify-center text-[#FACC15] ${className}`}>
          <User className="w-1/2 h-1/2" />
        </div>
      );
    }

    // Generic SVG fallback
    return (
      <div className={`bg-[#1E293B] border border-[#334155] rounded-lg flex items-center justify-center text-[#94A3B8] ${className}`}>
        <Camera className="w-1/2 h-1/2" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={(e) => {
        setHasError(true);
        if (onError) onError(e);
      }}
      {...props}
    />
  );
};
