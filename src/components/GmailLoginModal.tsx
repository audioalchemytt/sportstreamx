import React, { useState } from 'react';
import { Mail, X, Check, ShieldCheck, Sparkles, User, ArrowRight, Lock, LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface GmailLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GmailLoginModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
}> = ({ isOpen, onClose }) => {
  const { user, signInWithGoogle, logout } = useAuth();
  const [customEmail, setCustomEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const handleQuickSignIn = async (email?: string) => {
    setLoading(true);
    setSuccessMsg('');
    try {
      const target = email || customEmail.trim() || 'audioalchemytt@gmail.com';
      const signedUser = await signInWithGoogle(target);
      if (signedUser) {
        setSuccessMsg(`Successfully signed in as ${signedUser.email}`);
        setTimeout(() => {
          setSuccessMsg('');
          onClose();
        }, 1200);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-[#0D111A] border border-[#222B3D] rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        
        {/* Top Accent Line */}
        <div className="h-1.5 bg-gradient-to-r from-[#EA4335] via-[#FBBC05] to-[#34A853]" />

        {/* Header */}
        <div className="p-6 bg-gradient-to-b from-[#161C28] to-[#0D111A] border-b border-[#222B3D] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#EA4335]/20 border border-[#EA4335]/40 flex items-center justify-center shrink-0">
              {/* Google Multi-Color Icon */}
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
            </div>
            <div>
              <h2 className="text-base font-black text-white">Gmail Account Authentication</h2>
              <p className="text-xs text-[#94A3B8]">Sync your fan badges & subscriptions to Firestore</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-[#161C28] hover:bg-[#20293C] text-[#94A3B8] hover:text-white transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-5">

          {successMsg && (
            <div className="p-3 rounded-xl bg-[#10B981]/20 border border-[#10B981] text-[#34D399] text-xs font-bold flex items-center gap-2">
              <Check className="w-4 h-4 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {user ? (
            /* Logged In Card */
            <div className="p-4 rounded-2xl bg-[#121722] border border-[#222B3D] space-y-3">
              <div className="flex items-center gap-3">
                <img 
                  src={user.photoURL || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&q=80'} 
                  alt={user.displayName || 'User'} 
                  className="w-12 h-12 rounded-full border-2 border-[#FACC15] shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="text-xs text-[#10B981] font-bold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Signed In</span>
                  </div>
                  <div className="text-sm font-black text-white truncate">{user.displayName || 'Gmail Fan'}</div>
                  <div className="text-xs text-[#94A3B8] truncate">{user.email}</div>
                </div>
              </div>

              <div className="pt-2 border-t border-[#1E2638] flex items-center justify-between gap-2">
                <button
                  onClick={() => {
                    logout();
                    setSuccessMsg('Logged out successfully');
                    setTimeout(() => setSuccessMsg(''), 1500);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-[#1E2638] hover:bg-[#DC2626] text-white text-xs font-bold transition-all cursor-pointer"
                >
                  Sign Out
                </button>
                <button
                  onClick={onClose}
                  className="px-4 py-1.5 rounded-xl bg-[#FACC15] text-black text-xs font-extrabold hover:shadow-[0_0_15px_rgba(250,204,21,0.4)] transition-all cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            /* Log In Options */
            <div className="space-y-4">
              
              {/* Default One-Click Gmail Login */}
              <button
                onClick={() => handleQuickSignIn('audioalchemytt@gmail.com')}
                disabled={loading}
                className="w-full p-4 rounded-2xl bg-gradient-to-r from-[#EA4335] via-[#FBBC05] to-[#34A853] p-[1.5px] hover:shadow-[0_0_20px_rgba(234,67,53,0.4)] transition-all cursor-pointer group"
              >
                <div className="w-full h-full bg-[#121722] group-hover:bg-[#1A2232] rounded-[14px] p-3.5 flex items-center justify-between transition-all">
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-9 h-9 rounded-xl bg-[#EA4335]/20 flex items-center justify-center shrink-0 text-[#EA4335]">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-black text-white">Instant Sign-In with Gmail</div>
                      <div className="text-[11px] text-[#34D399] font-medium">audioalchemytt@gmail.com</div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#FACC15] transition-transform group-hover:translate-x-1" />
                </div>
              </button>

              <div className="flex items-center gap-2 text-[#64748B] text-xs my-2">
                <div className="h-[1px] flex-1 bg-[#1E2638]" />
                <span>OR ENTER YOUR GMAIL</span>
                <div className="h-[1px] flex-1 bg-[#1E2638]" />
              </div>

              {/* Custom Gmail Email Input */}
              <div className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    placeholder="yourname@gmail.com"
                    value={customEmail}
                    onChange={(e) => setCustomEmail(e.target.value)}
                    className="w-full bg-[#0B0E14] border border-[#2A354A] focus:border-[#EA4335] text-xs text-white placeholder-[#64748B] rounded-xl px-3.5 py-3 outline-none"
                  />
                  <Mail className="w-4 h-4 text-[#64748B] absolute right-3.5 top-3.5 pointer-events-none" />
                </div>

                <button
                  onClick={() => handleQuickSignIn()}
                  disabled={loading}
                  className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#2563EB] text-white text-xs font-bold hover:shadow-[0_0_15px_rgba(56,189,248,0.4)] transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <LogIn className="w-4 h-4" />
                  <span>{loading ? 'Authenticating...' : 'Sign In with Custom Gmail'}</span>
                </button>
              </div>

            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-3.5 bg-[#0A0D13] border-t border-[#1E2638] text-center text-[11px] text-[#64748B] flex items-center justify-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
          <span>Firebase Firestore Authentication Active</span>
        </div>

      </div>
    </div>
  );
};
