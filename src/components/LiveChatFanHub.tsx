import React, { useState } from 'react';
import { Send, Users, Heart, MessageSquare, ThumbsUp, ShieldAlert, Award, LogIn } from 'lucide-react';
import { ChatMessage } from '../types';
import { MOCK_INITIAL_CHAT } from '../data/mockData';
import { SafeImage } from './SafeImage';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

interface LiveChatFanHubProps {
  onSendMessage?: (msg: string) => void;
}

export const LiveChatFanHub: React.FC<LiveChatFanHubProps> = () => {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const { user, userStats, earnedBadges, signInWithGoogle, notifyChatMessageSent } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>(MOCK_INITIAL_CHAT);
  const [inputText, setInputText] = useState('');
  const [selectedTeam, setSelectedTeam] = useState<'TKR' | 'GAW' | 'BR'>('TKR');
  const [pollVotes, setPollVotes] = useState({ TKR: 68, GAW: 32 });
  const [hasVoted, setHasVoted] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    // Get highest tier badge
    const primaryBadge = earnedBadges.length > 0 ? earnedBadges[earnedBadges.length - 1] : null;
    const badgeTag = primaryBadge ? `${primaryBadge.icon} ${primaryBadge.title}` : user ? '🔰 ROOKIE' : 'FAN';

    const newMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      user: user ? user.displayName || user.email?.split('@')[0] || 'Gmail Fan' : 'Guest Fan',
      avatar: user?.photoURL || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80',
      message: inputText.trim(),
      time: 'Just now',
      teamSupport: selectedTeam,
      badge: badgeTag
    };

    setMessages((prev) => [newMsg, ...prev]);
    setInputText('');

    if (user) {
      notifyChatMessageSent();
    }
  };

  const handleVote = (team: 'TKR' | 'GAW') => {
    if (hasVoted) return;
    setPollVotes((prev) => ({
      ...prev,
      [team]: prev[team] + 1,
    }));
    setHasVoted(true);
  };

  return (
    <div className={`border rounded-2xl p-4 shadow-sm flex flex-col h-full transition-colors ${
      isLight ? 'bg-white border-slate-200 text-slate-900' : 'bg-[#121722] border-[#222D40] text-white shadow-xl'
    }`}>
      
      {/* Header */}
      <div className={`flex items-center justify-between border-b pb-3 mb-3 ${
        isLight ? 'border-slate-200' : 'border-[#222D40]'
      }`}>
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-[#38BDF8]" />
          <div>
            <h3 className="font-extrabold text-sm uppercase text-white tracking-wide">
              LIVE FAN CHAT & POLLS
            </h3>
            <p className="text-[11px] text-[#94A3B8]">1.4M fans connected in stream</p>
          </div>
        </div>

        {/* Team pledge toggle */}
        <div className="flex items-center gap-1 bg-[#0B0E14] p-1 rounded-lg border border-[#222D40] text-[10px] font-bold">
          <button
            onClick={() => setSelectedTeam('TKR')}
            className={`px-2 py-0.5 rounded transition-all cursor-pointer ${
              selectedTeam === 'TKR' ? 'bg-[#DC2626] text-white' : 'text-[#94A3B8]'
            }`}
          >
            TKR ❤️
          </button>
          <button
            onClick={() => setSelectedTeam('GAW')}
            className={`px-2 py-0.5 rounded transition-all cursor-pointer ${
              selectedTeam === 'GAW' ? 'bg-[#16A34A] text-white' : 'text-[#94A3B8]'
            }`}
          >
            GAW 💚
          </button>
          <button
            onClick={() => setSelectedTeam('BR')}
            className={`px-2 py-0.5 rounded transition-all cursor-pointer ${
              selectedTeam === 'BR' ? 'bg-[#2563EB] text-white' : 'text-[#94A3B8]'
            }`}
          >
            BR 💙
          </button>
        </div>
      </div>

      {/* Live Fan Poll Card */}
      <div className="bg-[#0B0E14] border border-[#1E2738] rounded-xl p-3 mb-3">
        <div className="flex items-center justify-between text-xs font-bold mb-2">
          <span className="text-[#FACC15] uppercase">CPL FAN POLL: WHO WINS AT QUEEN'S PARK OVAL?</span>
          <span className="text-[10px] text-[#94A3B8]">{pollVotes.TKR + pollVotes.GAW} votes</span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => handleVote('TKR')}
            disabled={hasVoted}
            className={`p-2 rounded-lg border text-left text-xs font-extrabold flex items-center justify-between transition-all cursor-pointer ${
              hasVoted ? 'bg-[#182133] border-[#DC2626] text-[#EF4444]' : 'bg-[#121722] border-[#222D40] hover:border-[#DC2626]'
            }`}
          >
            <span>TKR ❤️</span>
            <span>{Math.round((pollVotes.TKR / (pollVotes.TKR + pollVotes.GAW)) * 100)}%</span>
          </button>

          <button
            onClick={() => handleVote('GAW')}
            disabled={hasVoted}
            className={`p-2 rounded-lg border text-left text-xs font-extrabold flex items-center justify-between transition-all cursor-pointer ${
              hasVoted ? 'bg-[#182133] border-[#16A34A] text-[#4ADE80]' : 'bg-[#121722] border-[#222D40] hover:border-[#16A34A]'
            }`}
          >
            <span>GAW 💚</span>
            <span>{Math.round((pollVotes.GAW / (pollVotes.TKR + pollVotes.GAW)) * 100)}%</span>
          </button>
        </div>
      </div>

      {/* Messages Stream */}
      <div className="flex-1 space-y-2.5 overflow-y-auto max-h-[280px] pr-1 mb-3 scrollbar-thin">
        {messages.map((m) => (
          <div key={m.id} className="flex items-start gap-2 bg-[#0B0E14] p-2.5 rounded-xl border border-[#1E2738]">
            <SafeImage
              src={m.avatar}
              alt={m.user}
              fallbackType="user"
              className="w-7 h-7 rounded-full object-cover mt-0.5 shrink-0"
            />
            <div className="flex-1 text-xs">
              <div className="flex items-center justify-between mb-0.5">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-white">{m.user}</span>
                  {m.teamSupport && (
                    <span className={`px-1.5 py-0.2 text-[9px] rounded font-bold ${
                      m.teamSupport === 'CSK' ? 'bg-[#FACC15] text-black' : 'bg-[#2563EB] text-white'
                    }`}>
                      {m.teamSupport}
                    </span>
                  )}
                  {m.badge && (
                    <span className="px-1.5 py-0.2 text-[9px] rounded bg-[#0284C7]/20 text-[#38BDF8] font-mono">
                      {m.badge}
                    </span>
                  )}
                </div>
                <span className="text-[10px] text-[#64748B]">{m.time}</span>
              </div>
              <p className="text-[#CBD5E1] text-[11px]">{m.message}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Message Composer */}
      {!user && (
        <div className="mb-2 p-2 bg-gradient-to-r from-[#EA4335]/15 via-[#FBBC05]/15 to-[#34A853]/15 border border-[#EA4335]/30 rounded-xl flex items-center justify-between text-[11px]">
          <span className="text-[#E2E8F0] font-medium">Sign in with Gmail to get a verified fan badge</span>
          <button
            type="button"
            onClick={() => signInWithGoogle()}
            className="px-2.5 py-1 bg-[#EA4335] hover:bg-[#D93025] text-white font-bold rounded-lg text-[10px] transition-all cursor-pointer shrink-0"
          >
            Sign in with Gmail
          </button>
        </div>
      )}

      <form onSubmit={handleSend} className="flex items-center gap-2">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={user ? `Chatting as ${user.displayName || 'Fan'} (${selectedTeam})...` : `Chat as ${selectedTeam} supporter...`}
          className="flex-1 bg-[#0B0E14] border border-[#2A354A] focus:border-[#EAB308] text-xs text-white placeholder-[#64748B] rounded-xl px-3 py-2 outline-none"
        />
        <button
          type="submit"
          className="p-2.5 bg-gradient-to-r from-[#EAB308] to-[#CA8A04] text-black font-bold rounded-xl hover:scale-105 transition-all cursor-pointer"
        >
          <Send className="w-4 h-4 fill-black" />
        </button>
      </form>

    </div>
  );
};

