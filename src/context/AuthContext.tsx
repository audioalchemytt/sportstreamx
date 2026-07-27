import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  User, 
  signInWithPopup, 
  signOut as firebaseSignOut, 
  onAuthStateChanged 
} from 'firebase/auth';
import { auth, googleAuthProvider } from '../lib/firebase';
import { Badge, UserStats } from '../types';
import { 
  getUserStatsAndBadges, 
  recordUserChatMessage, 
  recordUserInsightView, 
  subscribeToPremiumTier,
  ALL_BADGES, 
  INITIAL_USER_STATS 
} from '../lib/badgeService';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  userStats: UserStats;
  earnedBadges: Badge[];
  latestUnlockedBadge: Badge | null;
  clearUnlockedModal: () => void;
  signInWithGoogle: () => Promise<User | null>;
  logout: () => Promise<void>;
  notifyChatMessageSent: (sportType?: string) => Promise<void>;
  notifyInsightOpened: () => Promise<void>;
  subscribeToTier: (tier: 'pro' | 'vip') => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  userStats: INITIAL_USER_STATS,
  earnedBadges: [],
  latestUnlockedBadge: null,
  clearUnlockedModal: () => {},
  signInWithGoogle: async () => null,
  logout: async () => {},
  notifyChatMessageSent: async () => {},
  notifyInsightOpened: async () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [userStats, setUserStats] = useState<UserStats>(INITIAL_USER_STATS);
  const [latestUnlockedBadge, setLatestUnlockedBadge] = useState<Badge | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        const { stats } = await getUserStatsAndBadges(currentUser.uid);
        setUserStats(stats);
      } else {
        setUserStats(INITIAL_USER_STATS);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async (): Promise<User | null> => {
    try {
      const result = await signInWithPopup(auth, googleAuthProvider);
      setUser(result.user);
      if (result.user) {
        const { stats } = await getUserStatsAndBadges(result.user.uid);
        setUserStats(stats);
      }
      return result.user;
    } catch (error: any) {
      console.error('Google Sign-In Error:', error);
      if (error.code === 'auth/popup-closed-by-user') {
        return null;
      }
      throw error;
    }
  };

  const logout = async () => {
    try {
      await firebaseSignOut(auth);
      setUser(null);
      setUserStats(INITIAL_USER_STATS);
    } catch (error) {
      console.error('Logout Error:', error);
    }
  };

  const notifyChatMessageSent = async (sportType?: string) => {
    if (!user) return;
    const { newStats, newlyUnlocked } = await recordUserChatMessage(user.uid, sportType);
    if (newStats) setUserStats(newStats);
    if (newlyUnlocked && newlyUnlocked.length > 0) {
      setLatestUnlockedBadge(newlyUnlocked[0]);
    }
  };

  const notifyInsightOpened = async () => {
    if (!user) return;
    const { newStats, newlyUnlocked } = await recordUserInsightView(user.uid);
    if (newStats) setUserStats(newStats);
    if (newlyUnlocked && newlyUnlocked.length > 0) {
      setLatestUnlockedBadge(newlyUnlocked[0]);
    }
  };

  const subscribeToTier = async (tier: 'pro' | 'vip') => {
    if (!user) return;
    const { newStats, newlyUnlocked } = await subscribeToPremiumTier(user.uid, tier);
    if (newStats) setUserStats(newStats);
    if (newlyUnlocked && newlyUnlocked.length > 0) {
      setLatestUnlockedBadge(newlyUnlocked[0]);
    }
  };

  const clearUnlockedModal = () => {
    setLatestUnlockedBadge(null);
  };

  const earnedBadges: Badge[] = (userStats.earnedBadges || [])
    .map((id) => ALL_BADGES[id])
    .filter(Boolean);

  return (
    <AuthContext.Provider value={{ 
      user, 
      loading, 
      userStats, 
      earnedBadges, 
      latestUnlockedBadge, 
      clearUnlockedModal, 
      signInWithGoogle, 
      logout,
      notifyChatMessageSent,
      notifyInsightOpened,
      subscribeToTier
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

