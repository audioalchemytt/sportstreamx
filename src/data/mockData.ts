import { MatchDetails, StandingItem, HighlightClip, ChatMessage } from '../types';

// --- CPL MATCH 1: HERO CPL YOUTUBE LIVE (Barbados Royals vs Saint Lucia Kings) ---
export const MOCK_CPL_YOUTUBE_MATCH: MatchDetails = {
  id: 'cpl-t20-youtube-official',
  sport: 'cricket',
  tournament: 'HERO CPL T20 2026 • OFFICIAL YOUTUBE LIVE',
  venue: 'Kensington Oval, Bridgetown, Barbados 🇧🇧',
  status: 'LIVE',
  statusDetail: 'Barbados Royals need 14 runs off 14 balls | Official YouTube (@officialcplt20)',
  
  team1: {
    id: 'br',
    name: 'Barbados Royals',
    shortName: 'BR',
    logo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=120&q=80',
    color: '#2563EB',
    secondaryColor: '#EC4899',
  },
  team2: {
    id: 'slk',
    name: 'Saint Lucia Kings',
    shortName: 'SLK',
    logo: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=120&q=80',
    color: '#38BDF8',
    secondaryColor: '#DC2626',
  },

  team1Score: '162/5 (17.4 Ovs)',
  team2Score: '175/7 (20.0 Ovs)',
  targetScore: '176',
  currentRunRate: 9.17,
  requiredRunRate: 5.25,

  winProbability: {
    team1: 82,
    team2: 18,
  },

  currentBatsmen: [
    {
      id: 'p-mayers',
      name: 'Kyle Mayers',
      role: 'All-Rounder',
      runs: 64,
      balls: 31,
      fours: 4,
      sixes: 5,
      strikeRate: 206.4,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
      isBatting: true,
    },
    {
      id: 'p-holder',
      name: 'Jason Holder',
      role: 'All-Rounder',
      runs: 22,
      balls: 12,
      fours: 1,
      sixes: 2,
      strikeRate: 183.3,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
      isBatting: false,
    }
  ],

  currentBowler: {
    id: 'p-joseph',
    name: 'Alzarri Joseph',
    role: 'Bowler',
    wickets: 2,
    overs: '3.4',
    runs: 31,
    economy: 8.45,
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=120&q=80',
    isBowling: true,
  },

  recentBalls: ['6', '1', '4', '6', '2', 'W'],

  videoStreams: [
    {
      id: 'cpl-yt-feed-main',
      label: '🔴 CPL T20 Official YouTube Channel (@officialcplt20)',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80',
      quality: '4K HDR LIVE',
      iframeUrl: 'https://www.youtube.com/embed/live_stream?channel=UC8o9T1MOn8dJ_N94pI4xG7w',
      youtubeUrl: 'https://www.youtube.com/c/officialcplt20',
      isExternalWebStream: true,
    },
    {
      id: 'cpl-pexels-aerial-cricket-stream',
      label: '🎬 Aerial Night View Stadium Stream (Pexels Cricket Placeholder)',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80',
      quality: '4K Ultra HD',
      youtubeUrl: 'https://www.pexels.com/video/aerial-night-view-of-cricket-match-in-india-32311041/',
    },
    {
      id: 'cpl-yt-feed-alt',
      label: 'Official CPL T20 Broadcast Feed',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80',
      quality: '1080p60',
      iframeUrl: 'https://www.youtube.com/embed/live_stream?channel=UC8o9T1MOn8dJ_N94pI4xG7w',
      youtubeUrl: 'https://www.youtube.com/c/officialcplt20',
      isExternalWebStream: true,
    }
  ],

  winProbHistory: [
    { time: '0 Ov', team1Prob: 50, team2Prob: 50 },
    { time: '10 Ov', team1Prob: 60, team2Prob: 40, eventLabel: 'Mayers 50' },
    { time: '17 Ov', team1Prob: 82, team2Prob: 18, eventLabel: '2x Sixes' },
  ],

  commentary: [
    {
      id: 'cpl-yt-1',
      overOrMinute: '17.4',
      event: 'SIX',
      runsOrGoal: 6,
      text: 'MASSIVE SIX! Kyle Mayers launches Alzarri Joseph high over long-on! Streaming live on the official CPL T20 YouTube channel (@officialcplt20)!',
      bowlerOrPlayer: 'Kyle Mayers',
      timestamp: '1 min ago',
      isKeyMoment: true,
    }
  ],

  lineups: {
    team1: [
      { id: 'br-mayers', name: 'Kyle Mayers', role: 'All-Rounder', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80' },
      { id: 'br-holder', name: 'Jason Holder', role: 'All-Rounder', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80' }
    ],
    team2: [
      { id: 'slk-joseph', name: 'Alzarri Joseph', role: 'Bowler', avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=120&q=80' }
    ]
  },

  viewersCount: 3120000
};

// --- CPL MATCH 2: 360TV TRINIDAD STREAM (Trinbago Knight Riders vs Guyana Amazon Warriors) ---
export const MOCK_TRINIDAD_360TV_MATCH: MatchDetails = {
  id: '360tv-trinidad-cpl-live',
  sport: 'trinidad_360tv',
  tournament: 'HERO CPL T20 2026 • 360TV TRINIDAD STREAM',
  venue: "Queen's Park Oval, Port of Spain, Trinidad & Tobago 🇹🇹",
  status: 'LIVE',
  statusDetail: 'Trinbago Knight Riders need 24 runs in 12 balls | Live on 360tv.vercel.app',

  team1: {
    id: 'tkr',
    name: 'Trinbago Knight Riders',
    shortName: 'TKR',
    logo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=120&q=80',
    color: '#DC2626',
    secondaryColor: '#FACC15',
  },
  team2: {
    id: 'gaw',
    name: 'Guyana Amazon Warriors',
    shortName: 'GAW',
    logo: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=120&q=80',
    color: '#16A34A',
    secondaryColor: '#EAB308',
  },

  team1Score: '178/4 (18.0 Ovs)',
  team2Score: '201/6 (20.0 Ovs)',
  targetScore: '202',
  currentRunRate: 9.89,
  requiredRunRate: 12.00,

  winProbability: {
    team1: 65,
    team2: 35,
  },

  currentBatsmen: [
    {
      id: 'p-pooran',
      name: 'Nicholas Pooran',
      role: 'Wicket-Keeper',
      runs: 78,
      balls: 36,
      fours: 5,
      sixes: 7,
      strikeRate: 216.6,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
      isBatting: true,
    },
    {
      id: 'p-pollard',
      name: 'Kieron Pollard',
      role: 'All-Rounder',
      runs: 41,
      balls: 18,
      fours: 2,
      sixes: 4,
      strikeRate: 227.7,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
      isBatting: false,
    }
  ],

  currentBowler: {
    id: 'p-tahir',
    name: 'Imran Tahir',
    role: 'Bowler',
    wickets: 3,
    overs: '3.0',
    runs: 28,
    economy: 9.33,
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=120&q=80',
    isBowling: true,
  },

  recentBalls: ['6', '6', '1', 'W', '4', '6'],

  videoStreams: [
    {
      id: 'cpl-youtube-live-official',
      label: '🔴 Official CPL T20 YouTube Live Channel (@officialcplt20)',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80',
      quality: '4K HDR LIVE',
      iframeUrl: 'https://www.youtube.com/embed/live_stream?channel=UC8o9T1MOn8dJ_N94pI4xG7w',
      youtubeUrl: 'https://www.youtube.com/c/officialcplt20',
      isExternalWebStream: true,
    },
    {
      id: '360tv-trinidad-main',
      label: '360TV Trinidad Stream (360tv.vercel.app)',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80',
      quality: '4K HDR',
      iframeUrl: 'https://360tv.vercel.app/',
      isExternalWebStream: true,
    },
    {
      id: '360tv-trinidad-pitch',
      label: "Queen's Park Oval Port of Spain Cam",
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80',
      quality: '1080p60',
    }
  ],

  winProbHistory: [
    { time: '0 Ov', team1Prob: 50, team2Prob: 50 },
    { time: '10 Ov', team1Prob: 45, team2Prob: 55, eventLabel: 'Wicket' },
    { time: '15 Ov', team1Prob: 65, team2Prob: 35, eventLabel: 'Pooran 50' },
    { time: '18 Ov', team1Prob: 78, team2Prob: 22, eventLabel: 'Pollard 2x Sixes' },
  ],

  commentary: [
    {
      id: '360tv-1',
      overOrMinute: '17.6',
      event: 'SIX',
      runsOrGoal: 6,
      text: "POORAN DISPATCHES IT OUT OF QUEEN'S PARK OVAL! 360TV Trinidad live stream erupts as Nicholas Pooran hits an 88-meter monster six into the Trini stands! Streaming live on 360tv.vercel.app & official CPL T20 YouTube (@officialcplt20)!",
      bowlerOrPlayer: 'Nicholas Pooran',
      timestamp: 'Just now',
      isKeyMoment: true,
    }
  ],

  lineups: {
    team1: [
      { id: 'tkr-pooran', name: 'Nicholas Pooran', role: 'Wicket-Keeper', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80' },
      { id: 'tkr-pollard', name: 'Kieron Pollard', role: 'All-Rounder', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80' },
      { id: 'tkr-narine', name: 'Sunil Narine', role: 'All-Rounder', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80' }
    ],
    team2: [
      { id: 'gaw-hope', name: 'Shai Hope', role: 'Batsman', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80' }
    ]
  },

  viewersCount: 2850000
};

// --- CPL MATCH 3: FALCONS VS PATRIOTS (Sir Vivian Richards Stadium) ---
export const MOCK_CPL_FALCONS_PATRIOTS: MatchDetails = {
  id: 'cpl-falcons-patriots-2026',
  sport: 'cricket',
  tournament: 'HERO CPL T20 2026 • ANTIGUA LEG',
  venue: 'Sir Vivian Richards Stadium, North Sound, Antigua 🇦🇬',
  status: 'LIVE',
  statusDetail: 'Antigua & Barbuda Falcons vs St Kitts & Nevis Patriots • Antigua Crowd Roaring',

  team1: {
    id: 'abf',
    name: 'Antigua & Barbuda Falcons',
    shortName: 'ABF',
    logo: 'https://images.unsplash.com/photo-1512719991214-e018e4a16352?auto=format&fit=crop&w=120&q=80',
    color: '#059669',
    secondaryColor: '#F59E0B',
  },
  team2: {
    id: 'sknp',
    name: 'St Kitts & Nevis Patriots',
    shortName: 'SKNP',
    logo: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=120&q=80',
    color: '#E11D48',
    secondaryColor: '#10B981',
  },

  team1Score: '145/3 (15.2 Ovs)',
  team2Score: '168/8 (20.0 Ovs)',
  targetScore: '169',
  currentRunRate: 9.45,
  requiredRunRate: 5.14,

  winProbability: {
    team1: 75,
    team2: 25,
  },

  currentBatsmen: [
    {
      id: 'p-king',
      name: 'Brandon King',
      role: 'Batsman',
      runs: 58,
      balls: 32,
      fours: 6,
      sixes: 3,
      strikeRate: 181.2,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
      isBatting: true,
    },
    {
      id: 'p-allen',
      name: 'Fabian Allen',
      role: 'All-Rounder',
      runs: 19,
      balls: 9,
      fours: 1,
      sixes: 2,
      strikeRate: 211.1,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
      isBatting: false,
    }
  ],

  currentBowler: {
    id: 'p-cottrell',
    name: 'Sheldon Cottrell',
    role: 'Bowler',
    wickets: 1,
    overs: '3.2',
    runs: 29,
    economy: 8.70,
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=120&q=80',
    isBowling: true,
  },

  recentBalls: ['4', '1', '6', '2', '1', '1'],

  videoStreams: [
    {
      id: 'cpl-falcons-yt',
      label: '🔴 CPL T20 Official YouTube Stream (@officialcplt20)',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1512719991214-e018e4a16352?auto=format&fit=crop&w=800&q=80',
      quality: '4K HDR LIVE',
      iframeUrl: 'https://www.youtube.com/embed/live_stream?channel=UC8o9T1MOn8dJ_N94pI4xG7w',
      youtubeUrl: 'https://www.youtube.com/c/officialcplt20',
      isExternalWebStream: true,
    }
  ],

  winProbHistory: [
    { time: '0 Ov', team1Prob: 50, team2Prob: 50 },
    { time: '10 Ov', team1Prob: 65, team2Prob: 35, eventLabel: 'King 50' },
  ],

  commentary: [
    {
      id: 'abf-1',
      overOrMinute: '15.2',
      event: 'FOUR',
      runsOrGoal: 4,
      text: 'CRACKING COVER DRIVE! Brandon King pierces the off-side field in Antigua!',
      bowlerOrPlayer: 'Brandon King',
      timestamp: '3 mins ago',
      isKeyMoment: true,
    }
  ],

  lineups: {
    team1: [
      { id: 'abf-king', name: 'Brandon King', role: 'Batsman', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80' }
    ],
    team2: [
      { id: 'sknp-cottrell', name: 'Sheldon Cottrell', role: 'Bowler', avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=120&q=80' }
    ]
  },

  viewersCount: 1980000
};

// --- CPL MATCH 4: GUYANA VS BARBADOS (Providence Stadium) ---
export const MOCK_CPL_GAW_ROYALS: MatchDetails = {
  id: 'cpl-gaw-royals-2026',
  sport: 'cricket',
  tournament: 'HERO CPL T20 2026 • GUYANA LEG',
  venue: 'Providence Stadium, Georgetown, Guyana 🇬🇾',
  status: 'LIVE',
  statusDetail: 'Guyana Amazon Warriors vs Barbados Royals • Providence Night Thriller',

  team1: {
    id: 'gaw',
    name: 'Guyana Amazon Warriors',
    shortName: 'GAW',
    logo: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=120&q=80',
    color: '#16A34A',
    secondaryColor: '#EAB308',
  },
  team2: {
    id: 'br',
    name: 'Barbados Royals',
    shortName: 'BR',
    logo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=120&q=80',
    color: '#2563EB',
    secondaryColor: '#EC4899',
  },

  team1Score: '185/4 (20.0 Ovs)',
  team2Score: '142/6 (16.2 Ovs)',
  targetScore: '186',
  currentRunRate: 8.69,
  requiredRunRate: 11.90,

  winProbability: {
    team1: 88,
    team2: 12,
  },

  currentBatsmen: [
    {
      id: 'p-hope',
      name: 'Shai Hope',
      role: 'Batsman',
      runs: 72,
      balls: 40,
      fours: 6,
      sixes: 4,
      strikeRate: 180.0,
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80',
      isBatting: true,
    }
  ],

  currentBowler: {
    id: 'p-mccoy',
    name: 'Obed McCoy',
    role: 'Bowler',
    wickets: 2,
    overs: '3.2',
    runs: 34,
    economy: 10.20,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
    isBowling: true,
  },

  recentBalls: ['W', '1', '6', '1', '0', '4'],

  videoStreams: [
    {
      id: 'gaw-royals-yt',
      label: '🔴 CPL T20 Official YouTube Channel (@officialcplt20)',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=800&q=80',
      quality: '4K HDR LIVE',
      iframeUrl: 'https://www.youtube.com/embed/live_stream?channel=UC8o9T1MOn8dJ_N94pI4xG7w',
      youtubeUrl: 'https://www.youtube.com/c/officialcplt20',
      isExternalWebStream: true,
    }
  ],

  winProbHistory: [
    { time: '0 Ov', team1Prob: 50, team2Prob: 50 },
    { time: '10 Ov', team1Prob: 70, team2Prob: 30, eventLabel: 'Shai Hope 50' },
  ],

  commentary: [
    {
      id: 'gaw-1',
      overOrMinute: '16.2',
      event: 'WICKET',
      runsOrGoal: 0,
      text: 'CLEAN BOWLED! Gudakesh Motie turns one past the outside edge in Guyana!',
      bowlerOrPlayer: 'Gudakesh Motie',
      timestamp: 'Just now',
      isKeyMoment: true,
    }
  ],

  lineups: {
    team1: [
      { id: 'gaw-hope', name: 'Shai Hope', role: 'Batsman', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80' }
    ],
    team2: [
      { id: 'br-mccoy', name: 'Obed McCoy', role: 'Bowler', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80' }
    ]
  },

  viewersCount: 2240000
};

// Aliases for legacy component imports so no code crashes
export const MOCK_IPL_MATCH = MOCK_CPL_YOUTUBE_MATCH;
export const MOCK_FOOTBALL_MATCH = MOCK_TRINIDAD_360TV_MATCH;
export const MOCK_CRICKET_RCB_KKR = MOCK_CPL_FALCONS_PATRIOTS;
export const MOCK_CRICKET_IND_AUS = MOCK_CPL_GAW_ROYALS;
export const MOCK_FOOTBALL_ARS_MCI = MOCK_CPL_YOUTUBE_MATCH;
export const MOCK_FOOTBALL_BAY_PSG = MOCK_TRINIDAD_360TV_MATCH;

// ARRAY OF ALL CPL LIVE MATCHES FOR EASY FILTERING
export const ALL_LIVE_MATCHES: MatchDetails[] = [
  MOCK_CPL_YOUTUBE_MATCH,
  MOCK_TRINIDAD_360TV_MATCH,
  MOCK_CPL_FALCONS_PATRIOTS,
  MOCK_CPL_GAW_ROYALS,
];

// --- CPL T20 OFFICIAL POINTS TABLE ---
export const MOCK_CPL_STANDINGS: StandingItem[] = [
  { pos: 1, team: { id: 'tkr', name: 'Trinbago Knight Riders', shortName: 'TKR', logo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=120&q=80', color: '#DC2626', secondaryColor: '#FACC15' }, played: 7, won: 6, lost: 1, points: 12, netRunRateOrGoalDiff: '+1.240', form: ['W', 'W', 'W', 'L', 'W'] },
  { pos: 2, team: { id: 'gaw', name: 'Guyana Amazon Warriors', shortName: 'GAW', logo: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=120&q=80', color: '#16A34A', secondaryColor: '#EAB308' }, played: 7, won: 5, lost: 2, points: 10, netRunRateOrGoalDiff: '+0.850', form: ['W', 'L', 'W', 'W', 'W'] },
  { pos: 3, team: { id: 'br', name: 'Barbados Royals', shortName: 'BR', logo: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=120&q=80', color: '#2563EB', secondaryColor: '#EC4899' }, played: 7, won: 4, lost: 3, points: 8, netRunRateOrGoalDiff: '+0.420', form: ['W', 'W', 'L', 'L', 'W'] },
  { pos: 4, team: { id: 'slk', name: 'Saint Lucia Kings', shortName: 'SLK', logo: 'https://images.unsplash.com/photo-1512719991214-e018e4a16352?auto=format&fit=crop&w=120&q=80', color: '#38BDF8', secondaryColor: '#DC2626' }, played: 7, won: 3, lost: 4, points: 6, netRunRateOrGoalDiff: '-0.180', form: ['L', 'W', 'W', 'L', 'L'] },
  { pos: 5, team: { id: 'abf', name: 'Antigua & Barbuda Falcons', shortName: 'ABF', logo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80', color: '#059669', secondaryColor: '#F59E0B' }, played: 7, won: 2, lost: 5, points: 4, netRunRateOrGoalDiff: '-0.610', form: ['L', 'L', 'W', 'L', 'L'] },
  { pos: 6, team: { id: 'sknp', name: 'St Kitts & Nevis Patriots', shortName: 'SKNP', logo: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=120&q=80', color: '#E11D48', secondaryColor: '#10B981' }, played: 7, won: 1, lost: 6, points: 2, netRunRateOrGoalDiff: '-1.320', form: ['L', 'L', 'L', 'W', 'L'] },
];

export const MOCK_IPL_STANDINGS = MOCK_CPL_STANDINGS;

// --- CPL T20 HIGHLIGHTS ---
export const MOCK_HIGHLIGHTS: HighlightClip[] = [
  {
    id: 'h1',
    title: "Nicholas Pooran 88m Monster Six Out of Queen's Park Oval! TKR vs GAW",
    tournament: 'HERO CPL T20 2026',
    duration: '03:45',
    thumbnail: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    views: '2.8M views',
    timeAgo: '2 hours ago',
    category: 'Cricket'
  },
  {
    id: 'h2',
    title: 'Kyle Mayers 64 off 31 Balls Masterclass - Barbados Royals vs SLK',
    tournament: 'HERO CPL T20 2026',
    duration: '02:40',
    thumbnail: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutback2012.mp4',
    views: '1.9M views',
    timeAgo: '4 hours ago',
    category: 'Cricket'
  },
  {
    id: 'h3',
    title: "Sunil Narine Spin Magic at Queen's Park Oval Port of Spain",
    tournament: 'HERO CPL T20 2026',
    duration: '04:15',
    thumbnail: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyflights.mp4',
    views: '2.1M views',
    timeAgo: '1 hour ago',
    category: 'Cricket'
  },
  {
    id: 'h4',
    title: 'Kieron Pollard 52* Off 18 Balls Explosive Finish in Trinidad',
    tournament: 'HERO CPL T20 2026',
    duration: '03:10',
    thumbnail: 'https://images.unsplash.com/photo-1512719991214-e018e4a16352?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    views: '3.4M views',
    timeAgo: '3 hours ago',
    category: 'Cricket'
  }
];

// --- CPL FAN HUB INITIAL MESSAGES ---
export const MOCK_INITIAL_CHAT: ChatMessage[] = [
  { id: 'msg1', user: 'TriniPower_86', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80', message: 'TKR TKR TKR!! Nicholas Pooran is unstoppable at Queen’s Park Oval! ❤️🔥🇹🇹', time: 'Just now', badge: 'VIP', teamSupport: 'TKR' },
  { id: 'msg2', user: 'BajanRoyals_Fan', avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&q=80', message: 'Kyle Mayers hitting 6s into the Kensington Oval stands! Barbados Royals all the way! 🇧🇧💙', time: '1m ago', badge: 'PRO', teamSupport: 'BR' },
  { id: 'msg3', user: 'GuyanaWarrior_592', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&q=80', message: 'Shai Hope & Gudakesh Motie bringing the heat at Providence Stadium! 🇬🇾🔥', time: '2m ago', teamSupport: 'GAW' },
  { id: 'msg4', user: 'CPL_Caribbean_Vibes', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80', message: 'Streaming live on 360tv.vercel.app and official CPL YouTube @officialcplt20! 📺⚡', time: '2m ago', teamSupport: 'TKR' },
];
