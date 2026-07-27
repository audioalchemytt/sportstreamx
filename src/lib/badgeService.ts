import { doc, getDoc, setDoc, updateDoc, arrayUnion, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase';
import { Badge, UserStats } from '../types';

export const ALL_BADGES: Record<string, Badge> = {
  rookie: {
    id: 'rookie',
    title: 'Rookie Fan',
    description: 'Signed in with Gmail & joined SportStream X stadium',
    icon: '🔰',
    tier: 'Bronze',
    maxProgress: 1,
  },
  first_chat: {
    id: 'first_chat',
    title: 'First Words',
    description: 'Sent your very first live match chat message',
    icon: '💬',
    tier: 'Bronze',
    maxProgress: 1,
  },
  chatterbox: {
    id: 'chatterbox',
    title: 'Chatterbox',
    description: 'Sent 5 live match messages to the fan hub',
    icon: '🗣️',
    tier: 'Silver',
    maxProgress: 5,
  },
  super_fan: {
    id: 'super_fan',
    title: 'Super Fan',
    description: 'Frequent chatter with 15+ live stream messages!',
    icon: '🔥',
    tier: 'Gold',
    maxProgress: 15,
  },
  stadium_legend: {
    id: 'stadium_legend',
    title: 'Stadium Legend',
    description: 'Ultimate fan status with 30+ live match messages!',
    icon: '👑',
    tier: 'Platinum',
    maxProgress: 30,
  },
  trinidad_star: {
    id: 'trinidad_star',
    title: 'Trinbago Fanatic',
    description: 'Represented Trinidad & Tobago in 360TV Stream Hub',
    icon: '🇹🇹',
    tier: 'Special',
    maxProgress: 1,
  },
  ai_tactician: {
    id: 'ai_tactician',
    title: 'AI Tactician',
    description: 'Opened AI Match Insights 3 times for tactical analysis',
    icon: '🧠',
    tier: 'Silver',
    maxProgress: 3,
  },
  pro_analyst: {
    id: 'pro_analyst',
    title: 'PRO VIP Analyst',
    description: 'Subscribed to SportStream X Premium Match Insights & Ultra Streams',
    icon: '⚡',
    tier: 'Platinum',
    maxProgress: 1,
  },
};

export const INITIAL_USER_STATS: UserStats = {
  messageCount: 0,
  matchesWatched: 1,
  insightsOpened: 0,
  reactionsCount: 0,
  earnedBadges: ['rookie'],
  subscriptionTier: 'free',
};

export async function getUserStatsAndBadges(userId: string): Promise<{ stats: UserStats; newlyUnlocked: Badge[] }> {
  try {
    const userRef = doc(db, 'users', userId);
    const snap = await getDoc(userRef);

    let stats: UserStats;

    if (!snap.exists()) {
      stats = { ...INITIAL_USER_STATS };
      await setDoc(userRef, {
        uid: userId,
        messageCount: 0,
        matchesWatched: 1,
        insightsOpened: 0,
        earnedBadges: ['rookie'],
        createdAt: new Date().toISOString(),
        lastActive: new Date().toISOString(),
      });
    } else {
      const data = snap.data();
      stats = {
        messageCount: data.messageCount || 0,
        matchesWatched: data.matchesWatched || 1,
        insightsOpened: data.insightsOpened || 0,
        reactionsCount: data.reactionsCount || 0,
        earnedBadges: data.earnedBadges || ['rookie'],
      };
    }

    // Always ensure 'rookie' is granted for logged-in users
    if (!stats.earnedBadges.includes('rookie')) {
      stats.earnedBadges.push('rookie');
      await updateDoc(userRef, {
        earnedBadges: arrayUnion('rookie'),
      });
    }

    return { stats, newlyUnlocked: [] };
  } catch (err) {
    console.error('Error fetching user stats:', err);
    return { stats: INITIAL_USER_STATS, newlyUnlocked: [] };
  }
}

export async function recordUserChatMessage(
  userId: string,
  sportType?: string
): Promise<{ newStats: UserStats; newlyUnlocked: Badge[] }> {
  try {
    const userRef = doc(db, 'users', userId);
    const snap = await getDoc(userRef);

    let stats: UserStats = snap.exists()
      ? {
          messageCount: snap.data().messageCount || 0,
          matchesWatched: snap.data().matchesWatched || 1,
          insightsOpened: snap.data().insightsOpened || 0,
          reactionsCount: snap.data().reactionsCount || 0,
          earnedBadges: snap.data().earnedBadges || ['rookie'],
        }
      : { ...INITIAL_USER_STATS };

    const newMsgCount = stats.messageCount + 1;
    stats.messageCount = newMsgCount;

    const newlyUnlocked: Badge[] = [];

    // Check thresholds
    const checkBadge = (badgeId: string, condition: boolean) => {
      if (condition && !stats.earnedBadges.includes(badgeId)) {
        stats.earnedBadges.push(badgeId);
        newlyUnlocked.push(ALL_BADGES[badgeId]);
      }
    };

    checkBadge('first_chat', newMsgCount >= 1);
    checkBadge('chatterbox', newMsgCount >= 5);
    checkBadge('super_fan', newMsgCount >= 15);
    checkBadge('stadium_legend', newMsgCount >= 30);

    if (sportType === 'trinidad_360tv') {
      checkBadge('trinidad_star', true);
    }

    // Save to Firestore
    await setDoc(
      userRef,
      {
        messageCount: newMsgCount,
        earnedBadges: stats.earnedBadges,
        lastActive: new Date().toISOString(),
      },
      { merge: true }
    );

    // Write individual badge documents for audit
    for (const b of newlyUnlocked) {
      const badgeDocRef = doc(db, 'users', userId, 'badges', b.id);
      await setDoc(
        badgeDocRef,
        {
          badgeId: b.id,
          title: b.title,
          description: b.description,
          icon: b.icon,
          tier: b.tier,
          unlockedAt: new Date().toISOString(),
        },
        { merge: true }
      );
    }

    return { newStats: stats, newlyUnlocked };
  } catch (err) {
    console.error('Error updating chat badge stats:', err);
    return { stats: INITIAL_USER_STATS, newlyUnlocked: [] } as any;
  }
}

export async function recordUserInsightView(
  userId: string
): Promise<{ newStats: UserStats; newlyUnlocked: Badge[] }> {
  try {
    const userRef = doc(db, 'users', userId);
    const snap = await getDoc(userRef);

    let stats: UserStats = snap.exists()
      ? {
          messageCount: snap.data().messageCount || 0,
          matchesWatched: snap.data().matchesWatched || 1,
          insightsOpened: snap.data().insightsOpened || 0,
          reactionsCount: snap.data().reactionsCount || 0,
          earnedBadges: snap.data().earnedBadges || ['rookie'],
        }
      : { ...INITIAL_USER_STATS };

    const newInsights = stats.insightsOpened + 1;
    stats.insightsOpened = newInsights;

    const newlyUnlocked: Badge[] = [];
    if (newInsights >= 3 && !stats.earnedBadges.includes('ai_tactician')) {
      stats.earnedBadges.push('ai_tactician');
      newlyUnlocked.push(ALL_BADGES['ai_tactician']);
    }

    await setDoc(
      userRef,
      {
        insightsOpened: newInsights,
        earnedBadges: stats.earnedBadges,
        lastActive: new Date().toISOString(),
      },
      { merge: true }
    );

    return { newStats: stats, newlyUnlocked };
  } catch (err) {
    console.error('Error updating insight stats:', err);
    return { newStats: INITIAL_USER_STATS, newlyUnlocked: [] };
  }
}

export async function subscribeToPremiumTier(
  userId: string,
  tier: 'pro' | 'vip'
): Promise<{ newStats: UserStats; newlyUnlocked: Badge[] }> {
  try {
    const userRef = doc(db, 'users', userId);
    const snap = await getDoc(userRef);

    let stats: UserStats = snap.exists()
      ? {
          messageCount: snap.data().messageCount || 0,
          matchesWatched: snap.data().matchesWatched || 1,
          insightsOpened: snap.data().insightsOpened || 0,
          reactionsCount: snap.data().reactionsCount || 0,
          earnedBadges: snap.data().earnedBadges || ['rookie'],
          subscriptionTier: snap.data().subscriptionTier || 'free',
        }
      : { ...INITIAL_USER_STATS };

    stats.subscriptionTier = tier;
    stats.subscribedAt = new Date().toISOString();

    const newlyUnlocked: Badge[] = [];
    if (!stats.earnedBadges.includes('pro_analyst')) {
      stats.earnedBadges.push('pro_analyst');
      newlyUnlocked.push(ALL_BADGES['pro_analyst']);
    }

    await setDoc(
      userRef,
      {
        subscriptionTier: tier,
        subscribedAt: stats.subscribedAt,
        earnedBadges: stats.earnedBadges,
        lastActive: new Date().toISOString(),
      },
      { merge: true }
    );

    // Save badge document
    const badgeDocRef = doc(db, 'users', userId, 'badges', 'pro_analyst');
    await setDoc(
      badgeDocRef,
      {
        badgeId: 'pro_analyst',
        title: ALL_BADGES['pro_analyst'].title,
        description: ALL_BADGES['pro_analyst'].description,
        icon: ALL_BADGES['pro_analyst'].icon,
        tier: ALL_BADGES['pro_analyst'].tier,
        unlockedAt: new Date().toISOString(),
      },
      { merge: true }
    );

    return { newStats: stats, newlyUnlocked };
  } catch (err) {
    console.error('Error updating premium subscription:', err);
    return { newStats: INITIAL_USER_STATS, newlyUnlocked: [] };
  }
}
