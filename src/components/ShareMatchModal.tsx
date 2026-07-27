import React, { useState } from 'react';
import { 
  Share2, 
  X, 
  Copy, 
  Check, 
  Globe, 
  MessageCircle, 
  Twitter, 
  Facebook, 
  Send, 
  Code, 
  Radio, 
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { MatchDetails } from '../types';

interface ShareMatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  match: MatchDetails;
}

export const ShareMatchModal: React.FC<ShareMatchModalProps> = ({ isOpen, onClose, match }) => {
  const [copied, setCopied] = useState(false);
  const [embedCopied, setEmbedCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'link' | 'embed'>('link');

  if (!isOpen) return null;

  const currentUrl = typeof window !== 'undefined' 
    ? `${window.location.origin}${window.location.pathname}?match=${match.id}` 
    : `https://sportstreamx.app/?match=${match.id}`;

  const shareText = `🔥 Watch ${match.team1.name} vs ${match.team2.name} LIVE on SportStream X! ${match.statusDetail}`;
  const embedCode = `<iframe src="${currentUrl}" width="100%" height="500" frameborder="0" allowfullscreen></iframe>`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  const handleCopyEmbed = async () => {
    try {
      await navigator.clipboard.writeText(embedCode);
      setEmbedCopied(true);
      setTimeout(() => setEmbedCopied(false), 2500);
    } catch (err) {
      console.error('Failed to copy embed code:', err);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${match.team1.name} vs ${match.team2.name} Live Stream`,
          text: shareText,
          url: currentUrl,
        });
      } catch (err) {
        console.log('Share canceled or failed', err);
      }
    } else {
      handleCopyLink();
    }
  };

  const socialLinks = [
    {
      name: 'WhatsApp',
      icon: MessageCircle,
      color: 'bg-[#25D366] hover:bg-[#20bd5a] text-white',
      url: `https://api.whatsapp.com/send?text=${encodeURIComponent(`${shareText} ${currentUrl}`)}`
    },
    {
      name: 'X (Twitter)',
      icon: Twitter,
      color: 'bg-[#1DA1F2] hover:bg-[#0c85d0] text-white',
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(currentUrl)}`
    },
    {
      name: 'Facebook',
      icon: Facebook,
      color: 'bg-[#1877F2] hover:bg-[#0d65d9] text-white',
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`
    },
    {
      name: 'Telegram',
      icon: Send,
      color: 'bg-[#229ED9] hover:bg-[#1a88bd] text-white',
      url: `https://t.me/share/url?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(shareText)}`
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-[#0D111A] border border-[#222B3D] rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-[#161C28] via-[#0D111A] to-[#121824] border-b border-[#222B3D] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#FACC15] to-[#D97706] p-[2px] shadow-[0_0_15px_rgba(250,204,21,0.3)]">
              <div className="w-full h-full bg-[#0D111A] rounded-[14px] flex items-center justify-center">
                <Share2 className="w-5 h-5 text-[#FACC15]" />
              </div>
            </div>
            <div>
              <h2 className="text-base font-black text-white flex items-center gap-2">
                <span>Share Live Match</span>
                <span className="px-2 py-0.5 rounded-full bg-[#EF4444]/20 border border-[#EF4444]/40 text-[#EF4444] text-[9px] font-extrabold uppercase animate-pulse">
                  LIVE
                </span>
              </h2>
              <p className="text-xs text-[#94A3B8]">Invite friends to watch with zero latency</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-[#161C28] hover:bg-[#20293C] text-[#94A3B8] hover:text-white transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Match Card Preview */}
        <div className="p-4 bg-[#121722] border-b border-[#222B3D]">
          <div className="p-3.5 rounded-2xl bg-[#0B0E14] border border-[#1E2638] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 font-black text-white text-sm">
                <span>{match.team1.shortName}</span>
                <span className="text-xs text-[#FACC15] font-mono">{match.team1Score}</span>
              </div>
              <span className="text-xs text-[#64748B] font-bold">VS</span>
              <div className="flex items-center gap-1.5 font-black text-white text-sm">
                <span>{match.team2.shortName}</span>
                <span className="text-xs text-[#FACC15] font-mono">{match.team2Score}</span>
              </div>
            </div>
            <div className="text-[10px] font-semibold text-[#94A3B8] bg-[#161C28] px-2.5 py-1 rounded-lg border border-[#222B3D]">
              {match.tournament}
            </div>
          </div>
        </div>

        {/* Mode Selector Tabs */}
        <div className="flex border-b border-[#1E2638] bg-[#0A0D13]">
          <button
            onClick={() => setActiveTab('link')}
            className={`flex-1 py-2.5 text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
              activeTab === 'link'
                ? 'text-[#FACC15] border-b-2 border-[#FACC15] bg-[#121722]'
                : 'text-[#64748B] hover:text-white'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Direct Match Link</span>
          </button>

          <button
            onClick={() => setActiveTab('embed')}
            className={`flex-1 py-2.5 text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
              activeTab === 'embed'
                ? 'text-[#FACC15] border-b-2 border-[#FACC15] bg-[#121722]'
                : 'text-[#64748B] hover:text-white'
            }`}
          >
            <Code className="w-3.5 h-3.5" />
            <span>Embed Player Code</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-5 space-y-4">
          
          {activeTab === 'link' ? (
            <>
              {/* Copy URL Input Box */}
              <div>
                <label className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-wider mb-1.5 block">
                  Match Link
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={currentUrl}
                    className="flex-1 bg-[#0B0E14] border border-[#2A354A] rounded-xl px-3 py-2.5 text-xs text-white outline-none font-mono selection:bg-[#FACC15] selection:text-black"
                  />
                  <button
                    onClick={handleCopyLink}
                    className={`px-4 py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
                      copied
                        ? 'bg-[#10B981] text-black shadow-[0_0_15px_rgba(16,185,129,0.4)]'
                        : 'bg-gradient-to-r from-[#FACC15] to-[#EAB308] text-black hover:shadow-[0_0_15px_rgba(250,204,21,0.3)]'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy Link</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Native Device Share (Mobile / Supported Browsers) */}
              {typeof navigator !== 'undefined' && 'share' in navigator && (
                <button
                  onClick={handleNativeShare}
                  className="w-full py-2.5 rounded-xl bg-[#161C28] hover:bg-[#20293C] border border-[#2A354A] text-white text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Share2 className="w-4 h-4 text-[#FACC15]" />
                  <span>Share via System Options</span>
                </button>
              )}

              {/* Social Platform Quick Share Grid */}
              <div>
                <label className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-wider mb-2 block">
                  Share to Social Apps
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {socialLinks.map((platform) => {
                    const Icon = platform.icon;
                    return (
                      <a
                        key={platform.name}
                        href={platform.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-md ${platform.color}`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{platform.name}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            /* Embed Code Box */
            <div className="space-y-3">
              <div>
                <label className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-wider mb-1.5 block">
                  iFrame Embed Code for Websites
                </label>
                <textarea
                  readOnly
                  rows={3}
                  value={embedCode}
                  className="w-full bg-[#0B0E14] border border-[#2A354A] rounded-xl p-3 text-xs text-[#CBD5E1] font-mono outline-none resize-none"
                />
              </div>

              <button
                onClick={handleCopyEmbed}
                className={`w-full py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  embedCopied
                    ? 'bg-[#10B981] text-black shadow-[0_0_15px_rgba(16,185,129,0.4)]'
                    : 'bg-gradient-to-r from-[#38BDF8] to-[#2563EB] text-white hover:shadow-[0_0_15px_rgba(56,189,248,0.4)]'
                }`}
              >
                {embedCopied ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Embed Code Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy iFrame Embed Code</span>
                  </>
                )}
              </button>
            </div>
          )}

        </div>

        {/* Footer info */}
        <div className="p-3.5 bg-[#0A0D13] border-t border-[#1E2638] text-center text-[10px] text-[#64748B]">
          SportStream X low-latency streams synced across all shared viewers.
        </div>

      </div>
    </div>
  );
};
