import { MatchDetails, StandingItem, HighlightClip, ChatMessage } from '../types';

// --- CRICKET MATCH 1: CSK vs MI ---
export const MOCK_IPL_MATCH: MatchDetails = {
  id: 'ipl-2026-csk-mi',
  sport: 'cricket',
  tournament: 'IPL 2026 • Match 28',
  venue: 'MA Chidambaram Stadium, Chepauk, Chennai',
  status: 'LIVE',
  statusDetail: 'CSK need 18 runs in 12 balls to win | RRR: 9.00',
  
  team1: {
    id: 'csk',
    name: 'Chennai Super Kings',
    shortName: 'CSK',
    logo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=120&q=80',
    color: '#FACC15', // Yellow
    secondaryColor: '#1E3A8A',
  },
  team2: {
    id: 'mi',
    name: 'Mumbai Indians',
    shortName: 'MI',
    logo: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=120&q=80',
    color: '#2563EB', // Blue
    secondaryColor: '#F59E0B',
  },

  team1Score: '165/4 (18.0 Ovs)',
  team2Score: '182/6 (20.0 Ovs)',
  targetScore: '183',
  currentRunRate: 9.17,
  requiredRunRate: 9.00,

  winProbability: {
    team1: 68,
    team2: 32,
  },

  currentBatsmen: [
    {
      id: 'p1',
      name: 'MS Dhoni',
      role: 'Wicket-Keeper',
      runs: 28,
      balls: 11,
      fours: 2,
      sixes: 3,
      strikeRate: 254.5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
      isBatting: true,
    },
    {
      id: 'p2',
      name: 'Ravindra Jadeja',
      role: 'All-Rounder',
      runs: 34,
      balls: 19,
      fours: 3,
      sixes: 1,
      strikeRate: 178.9,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
      isBatting: false,
    }
  ],

  currentBowler: {
    id: 'p3',
    name: 'Jasprit Bumrah',
    role: 'Bowler',
    wickets: 2,
    overs: '3.0',
    runs: 22,
    economy: 7.33,
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=120&q=80',
    isBowling: true,
  },

  recentBalls: ['4', '6', '1', 'W', '2', '6'],

  videoStreams: [
    {
      id: 'cpl-youtube-official-feed',
      label: '🔴 CPL T20 Official YouTube Channel (@officialcplt20)',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80',
      quality: '4K HDR LIVE',
      iframeUrl: 'https://www.youtube.com/embed/live_stream?channel=UC8o9T1MOn8dJ_N94pI4xG7w',
      youtubeUrl: 'https://www.youtube.com/c/officialcplt20',
      isExternalWebStream: true,
    },
    {
      id: 'pexels-cricket-aerial-night-placeholder',
      label: '🎬 Aerial Night View Stadium Stream (Pexels Cricket Placeholder)',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80',
      quality: '4K Ultra HD',
      youtubeUrl: 'https://www.pexels.com/video/aerial-night-view-of-cricket-match-in-india-32311041/',
    },
    {
      id: 'csk-mi-stream-main',
      label: 'Main 4K Broadcast Feed',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80',
      quality: '4K HDR',
    },
    {
      id: 'csk-mi-stream-dhoni',
      label: 'MS Dhoni ISO Star Cam',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80',
      quality: '1080p60',
    },
    {
      id: 'csk-mi-stream-spider',
      label: '3D SpiderCam Pitch View',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1512719991214-e018e4a16352?auto=format&fit=crop&w=800&q=80',
      quality: '1080p60',
    },
    {
      id: 'csk-mi-stream-dugout',
      label: 'Fleming & Dugout Cam',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=800&q=80',
      quality: '720p',
    }
  ],

  winProbHistory: [
    { time: '0 Ov', team1Prob: 50, team2Prob: 50 },
    { time: '5 Ov', team1Prob: 42, team2Prob: 58, eventLabel: 'Gaikwad Wicket' },
    { time: '10 Ov', team1Prob: 55, team2Prob: 45, eventLabel: '50 Partnership' },
    { time: '15 Ov', team1Prob: 40, team2Prob: 60, eventLabel: 'Bumrah Wicket' },
    { time: '18 Ov', team1Prob: 68, team2Prob: 32, eventLabel: 'Dhoni 2x Sixes' },
  ],

  commentary: [
    {
      id: 'c1',
      overOrMinute: '18.0',
      event: 'SIX',
      runsOrGoal: 6,
      text: 'MAJESTIC FINISH IN SIGHT! MS Dhoni whips this length ball over deep mid-wicket for a massive 98-meter SIX off Bumrah! Chepauk roars!',
      bowlerOrPlayer: 'Jasprit Bumrah',
      batsmanOrAssister: 'MS Dhoni',
      speedKmH: 142.5,
      timestamp: '2 mins ago',
      isKeyMoment: true,
    },
    {
      id: 'c2',
      overOrMinute: '17.5',
      event: 'RUN',
      runsOrGoal: 2,
      text: 'Pushed into the gap at deep extra cover. Jadeja calls for two immediately and Dhoni completes the turn safely.',
      bowlerOrPlayer: 'Jasprit Bumrah',
      batsmanOrAssister: 'Ravindra Jadeja',
      speedKmH: 139.8,
      timestamp: '3 mins ago',
    },
    {
      id: 'c3',
      overOrMinute: '17.4',
      event: 'FOUR',
      runsOrGoal: 4,
      text: 'FOUR! Slashed away! Full outside off, Jadeja carves it behind point. Boundary for CSK!',
      bowlerOrPlayer: 'Jasprit Bumrah',
      batsmanOrAssister: 'Ravindra Jadeja',
      speedKmH: 141.2,
      timestamp: '4 mins ago',
      isKeyMoment: true,
    },
    {
      id: 'c4',
      overOrMinute: '17.3',
      event: 'DOT',
      runsOrGoal: 0,
      text: 'Inswinging Yorker at 145.2 km/h! Blocked right back to the bowler.',
      bowlerOrPlayer: 'Jasprit Bumrah',
      batsmanOrAssister: 'Ravindra Jadeja',
      speedKmH: 145.2,
      timestamp: '5 mins ago',
    }
  ],

  lineups: {
    team1: [
      { id: 'csk1', name: 'Ruturaj Gaikwad (C)', role: 'Batsman', runs: 45, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80' },
      { id: 'csk2', name: 'Rachin Ravindra', role: 'Batsman', runs: 28, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80' },
      { id: 'csk3', name: 'MS Dhoni (WK)', role: 'Wicket-Keeper', runs: 28, avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=120&q=80' },
      { id: 'csk4', name: 'Ravindra Jadeja', role: 'All-Rounder', runs: 34, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80' },
    ],
    team2: [
      { id: 'mi1', name: 'Hardik Pandya (C)', role: 'All-Rounder', runs: 42, avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80' },
      { id: 'mi2', name: 'Rohit Sharma', role: 'Batsman', runs: 68, avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=120&q=80' },
      { id: 'mi3', name: 'Suryakumar Yadav', role: 'Batsman', runs: 39, avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=120&q=80' },
      { id: 'mi4', name: 'Jasprit Bumrah', role: 'Bowler', wickets: 2, avatar: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=120&q=80' },
    ]
  },

  viewersCount: 4250800,

  // High-Density Match Statistics
  scorecard: {
    team1Batting: [
      { id: 'sb1', name: 'Ruturaj Gaikwad', status: 'c Rohit b Bumrah', runs: 45, balls: 28, fours: 5, sixes: 2, strikeRate: 160.7 },
      { id: 'sb2', name: 'Rachin Ravindra', status: 'b Coetzee', runs: 28, balls: 18, fours: 3, sixes: 1, strikeRate: 155.5 },
      { id: 'sb3', name: 'Shivam Dube', status: 'c Hardik b Chawla', runs: 22, balls: 12, fours: 1, sixes: 2, strikeRate: 183.3 },
      { id: 'sb4', name: 'Ajinkya Rahane', status: 'c Kishan b Bumrah', runs: 8, balls: 6, fours: 1, sixes: 0, strikeRate: 133.3 },
      { id: 'sb5', name: 'Ravindra Jadeja', status: 'not out', runs: 34, balls: 19, fours: 3, sixes: 1, strikeRate: 178.9, isCurrent: true },
      { id: 'sb6', name: 'MS Dhoni', status: 'not out', runs: 28, balls: 11, fours: 2, sixes: 3, strikeRate: 254.5, isCurrent: true }
    ],
    team1Bowling: [
      { id: 'sbo1', name: 'Jasprit Bumrah', overs: '3.0', maidens: 0, runs: 22, wickets: 2, economy: 7.33, isCurrent: true },
      { id: 'sbo2', name: 'Gerald Coetzee', overs: '4.0', maidens: 0, runs: 38, wickets: 1, economy: 9.50 },
      { id: 'sbo3', name: 'Piyush Chawla', overs: '4.0', maidens: 0, runs: 32, wickets: 1, economy: 8.00 },
      { id: 'sbo4', name: 'Hardik Pandya', overs: '3.0', maidens: 0, runs: 35, wickets: 0, economy: 11.66 },
      { id: 'sbo5', name: 'Romario Shepherd', overs: '4.0', maidens: 0, runs: 38, wickets: 0, economy: 9.50 }
    ],
    team2Batting: [
      { id: 'sb7', name: 'Rohit Sharma', status: 'c Dhoni b Pathirana', runs: 68, balls: 42, fours: 7, sixes: 4, strikeRate: 161.9 },
      { id: 'sb8', name: 'Ishan Kishan', status: 'c Rahane b Santner', runs: 24, balls: 15, fours: 3, sixes: 1, strikeRate: 160.0 },
      { id: 'sb9', name: 'Suryakumar Yadav', status: 'c Jadeja b Pathirana', runs: 39, balls: 22, fours: 4, sixes: 2, strikeRate: 177.2 },
      { id: 'sb10', name: 'Hardik Pandya', status: 'b Pathirana', runs: 42, balls: 26, fours: 3, sixes: 2, strikeRate: 161.5 },
      { id: 'sb11', name: 'Tilak Varma', status: 'run out (Dhoni)', runs: 5, balls: 4, fours: 0, sixes: 0, strikeRate: 125.0 }
    ],
    team2Bowling: [
      { id: 'sbo6', name: 'Matheesha Pathirana', overs: '4.0', maidens: 0, runs: 36, wickets: 3, economy: 9.00 },
      { id: 'sbo7', name: 'Mitchell Santner', overs: '4.0', maidens: 0, runs: 28, wickets: 1, economy: 7.00 },
      { id: 'sbo8', name: 'Deepak Chahar', overs: '4.0', maidens: 0, runs: 42, wickets: 1, economy: 10.50 },
      { id: 'sbo9', name: 'Tushar Deshpande', overs: '4.0', maidens: 0, runs: 44, wickets: 1, economy: 11.00 },
      { id: 'sbo10', name: 'Ravindra Jadeja', overs: '4.0', maidens: 0, runs: 32, wickets: 0, economy: 8.00 }
    ]
  },

  overProgression: [
    { over: 1, team1Runs: 8, team2Runs: 10, team1Wickets: 0, team2Wickets: 0 },
    { over: 2, team1Runs: 18, team2Runs: 22, team1Wickets: 0, team2Wickets: 0 },
    { over: 3, team1Runs: 29, team2Runs: 35, team1Wickets: 0, team2Wickets: 0 },
    { over: 4, team1Runs: 42, team2Runs: 48, team1Wickets: 0, team2Wickets: 0 },
    { over: 5, team1Runs: 50, team2Runs: 56, team1Wickets: 1, team2Wickets: 0 },
    { over: 6, team1Runs: 58, team2Runs: 65, team1Wickets: 1, team2Wickets: 1 },
    { over: 7, team1Runs: 66, team2Runs: 72, team1Wickets: 1, team2Wickets: 1 },
    { over: 8, team1Runs: 75, team2Runs: 82, team1Wickets: 2, team2Wickets: 1 },
    { over: 9, team1Runs: 84, team2Runs: 92, team1Wickets: 2, team2Wickets: 2 },
    { over: 10, team1Runs: 95, team2Runs: 102, team1Wickets: 2, team2Wickets: 2 },
    { over: 11, team1Runs: 104, team2Runs: 112, team1Wickets: 3, team2Wickets: 2 },
    { over: 12, team1Runs: 112, team2Runs: 120, team1Wickets: 3, team2Wickets: 3 },
    { over: 13, team1Runs: 120, team2Runs: 128, team1Wickets: 4, team2Wickets: 3 },
    { over: 14, team1Runs: 128, team2Runs: 138, team1Wickets: 4, team2Wickets: 4 },
    { over: 15, team1Runs: 136, team2Runs: 148, team1Wickets: 4, team2Wickets: 4 },
    { over: 16, team1Runs: 145, team2Runs: 160, team1Wickets: 4, team2Wickets: 5 },
    { over: 17, team1Runs: 154, team2Runs: 172, team1Wickets: 4, team2Wickets: 6 },
    { over: 18, team1Runs: 165, team2Runs: 182, team1Wickets: 4, team2Wickets: 6 }
  ],

  partnership: {
    player1: 'MS Dhoni',
    player2: 'Ravindra Jadeja',
    runs: 58,
    balls: 24,
    fours: 5,
    sixes: 4
  },

  boundaryBreakdown: {
    dotsPercentage: 32,
    singlesDoublesPercentage: 42,
    foursCount: 16,
    sixesCount: 9,
    totalBoundaryRuns: 118
  },

  headToHead: {
    totalMatches: 36,
    team1Wins: 17,
    team2Wins: 19,
    noResult: 0,
    avgVenueScore: 174,
    tossWinner: 'Chennai Super Kings',
    tossDecision: 'Elected to field first',
    paceWicketsPct: 62,
    spinWicketsPct: 38
  }
};

// --- CRICKET MATCH 2: RCB vs KKR ---
export const MOCK_CRICKET_RCB_KKR: MatchDetails = {
  id: 'ipl-rcb-kkr',
  sport: 'cricket',
  tournament: 'IPL 2026 • Match 29',
  venue: 'M. Chinnaswamy Stadium, Bengaluru',
  status: 'LIVE',
  statusDetail: 'RCB 142/2 (13.4 Ovs) | Kohli 76* (41) • Maxwell 22* (11)',
  
  team1: {
    id: 'rcb',
    name: 'Royal Challengers Bengaluru',
    shortName: 'RCB',
    logo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=120&q=80',
    color: '#EF4444', // Red
    secondaryColor: '#000000',
  },
  team2: {
    id: 'kkr',
    name: 'Kolkata Knight Riders',
    shortName: 'KKR',
    logo: 'https://images.unsplash.com/photo-1512719991214-e018e4a16352?auto=format&fit=crop&w=120&q=80',
    color: '#8B5CF6', // Purple
    secondaryColor: '#FACC15',
  },

  team1Score: '142/2 (13.4 Ovs)',
  team2Score: 'Yet to Bat',
  currentRunRate: 10.39,

  winProbability: {
    team1: 74,
    team2: 26,
  },

  currentBatsmen: [
    {
      id: 'rcb-vk',
      name: 'Virat Kohli',
      role: 'Batsman',
      runs: 76,
      balls: 41,
      fours: 8,
      sixes: 4,
      strikeRate: 185.3,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
      isBatting: true,
    },
    {
      id: 'rcb-gm',
      name: 'Glenn Maxwell',
      role: 'All-Rounder',
      runs: 22,
      balls: 11,
      fours: 2,
      sixes: 2,
      strikeRate: 200.0,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
      isBatting: false,
    }
  ],

  currentBowler: {
    id: 'kkr-sp',
    name: 'Sunil Narine',
    role: 'Bowler',
    wickets: 1,
    overs: '2.4',
    runs: 28,
    economy: 10.5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
    isBowling: true,
  },

  recentBalls: ['6', '4', '1', '1', '6', '2'],

  videoStreams: [
    {
      id: 'rcb-kkr-main',
      label: 'Main Broadcaster 4K HDR',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80',
      quality: '4K HDR',
    },
    {
      id: 'rcb-kkr-kohli',
      label: 'Virat Kohli King ISO Cam',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyflights.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
      quality: '1080p60',
    },
    {
      id: 'rcb-kkr-boundary',
      label: 'Chinnaswamy High View',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1512719991214-e018e4a16352?auto=format&fit=crop&w=800&q=80',
      quality: '1080p60',
    }
  ],

  winProbHistory: [
    { time: '0 Ov', team1Prob: 52, team2Prob: 48 },
    { time: '6 Ov', team1Prob: 65, team2Prob: 35, eventLabel: 'Powerplay 62/0' },
    { time: '13 Ov', team1Prob: 74, team2Prob: 26, eventLabel: 'Kohli 50 Half Century' },
  ],

  commentary: [
    {
      id: 'rcb-c1',
      overOrMinute: '13.4',
      event: 'SIX',
      runsOrGoal: 6,
      text: 'INTO THE TOP TIER! Virat Kohli dances down the pitch and launches Sunil Narine over long-off for a towering SIX!',
      bowlerOrPlayer: 'Sunil Narine',
      batsmanOrAssister: 'Virat Kohli',
      speedKmH: 132.0,
      timestamp: '1 min ago',
      isKeyMoment: true,
    }
  ],

  lineups: {
    team1: [
      { id: 'v1', name: 'Virat Kohli', role: 'Batsman', runs: 76, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80' },
      { id: 'v2', name: 'Faf du Plessis (C)', role: 'Batsman', runs: 32, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80' },
    ],
    team2: [
      { id: 'k1', name: 'Shreyas Iyer (C)', role: 'Batsman', runs: 0, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80' },
      { id: 'k2', name: 'Sunil Narine', role: 'All-Rounder', wickets: 1, avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=120&q=80' },
    ]
  },

  viewersCount: 3890100
};

// --- CRICKET MATCH 3: INDIA VS AUSTRALIA ---
export const MOCK_CRICKET_IND_AUS: MatchDetails = {
  id: 'icc-t20-ind-aus',
  sport: 'cricket',
  tournament: 'ICC T20 World Cup Final',
  venue: 'Narendra Modi Stadium, Ahmedabad',
  status: 'LIVE',
  statusDetail: 'India 198/3 (19.2 Ovs) | Target 205 | Need 7 runs in 4 balls',
  
  team1: {
    id: 'ind',
    name: 'India',
    shortName: 'IND',
    logo: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=120&q=80',
    color: '#0284C7', // Blue
    secondaryColor: '#F97316',
  },
  team2: {
    id: 'aus',
    name: 'Australia',
    shortName: 'AUS',
    logo: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=120&q=80',
    color: '#EAB308', // Gold
    secondaryColor: '#15803D',
  },

  team1Score: '198/3 (19.2 Ovs)',
  team2Score: '204/5 (20.0 Ovs)',
  targetScore: '205',
  currentRunRate: 10.24,
  requiredRunRate: 10.50,

  winProbability: {
    team1: 62,
    team2: 38,
  },

  currentBatsmen: [
    {
      id: 'ind-hp',
      name: 'Hardik Pandya',
      role: 'All-Rounder',
      runs: 48,
      balls: 22,
      fours: 4,
      sixes: 3,
      strikeRate: 218.1,
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80',
      isBatting: true,
    },
    {
      id: 'ind-rr',
      name: 'Rinku Singh',
      role: 'Batsman',
      runs: 18,
      balls: 8,
      fours: 2,
      sixes: 1,
      strikeRate: 225.0,
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=120&q=80',
      isBatting: false,
    }
  ],

  currentBowler: {
    id: 'aus-ms',
    name: 'Mitchell Starc',
    role: 'Bowler',
    wickets: 1,
    overs: '3.2',
    runs: 41,
    economy: 12.3,
    avatar: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=120&q=80',
    isBowling: true,
  },

  recentBalls: ['4', '1', '2', '6', 'W', '4'],

  videoStreams: [
    {
      id: 'ind-aus-world',
      label: 'ICC World Feed 4K HDR',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=800&q=80',
      quality: '4K HDR',
    },
    {
      id: 'ind-aus-panning',
      label: 'Ahmedabad 130K Crowd Stadium Cam',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutback2012.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80',
      quality: '1080p60',
    }
  ],

  winProbHistory: [
    { time: '0 Ov', team1Prob: 50, team2Prob: 50 },
    { time: '10 Ov', team1Prob: 45, team2Prob: 55 },
    { time: '19 Ov', team1Prob: 62, team2Prob: 38 },
  ],

  commentary: [
    {
      id: 'ind-c1',
      overOrMinute: '19.2',
      event: 'FOUR',
      runsOrGoal: 4,
      text: 'FOUR! Hardik Pandya smashes Starc through cover point! 7 needed off 4 balls now in this epic World Cup Final!',
      bowlerOrPlayer: 'Mitchell Starc',
      batsmanOrAssister: 'Hardik Pandya',
      speedKmH: 147.8,
      timestamp: 'Just now',
      isKeyMoment: true,
    }
  ],

  lineups: {
    team1: [
      { id: 'i1', name: 'Rohit Sharma (C)', role: 'Batsman', runs: 57, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80' },
      { id: 'i2', name: 'Hardik Pandya', role: 'All-Rounder', runs: 48, avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80' },
    ],
    team2: [
      { id: 'a1', name: 'Pat Cummins (C)', role: 'Bowler', wickets: 2, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80' },
      { id: 'a2', name: 'Travis Head', role: 'Batsman', runs: 82, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80' },
    ]
  },

  viewersCount: 9210000
};

// --- FOOTBALL MATCH 1: EL CLÁSICO (Real Madrid vs Barcelona) ---
export const MOCK_FOOTBALL_MATCH: MatchDetails = {
  id: 'el-clasico-2026',
  sport: 'football',
  tournament: 'La Liga EA Sports • Matchday 28',
  venue: 'Santiago Bernabéu, Madrid',
  status: 'LIVE',
  statusDetail: '2nd Half • 78\' - Bellingham scores late goal!',
  
  team1: {
    id: 'rma',
    name: 'Real Madrid',
    shortName: 'RMA',
    logo: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=120&q=80',
    color: '#EAB308',
    secondaryColor: '#1E293B',
  },
  team2: {
    id: 'bar',
    name: 'FC Barcelona',
    shortName: 'BAR',
    logo: 'https://images.unsplash.com/photo-1512719991214-e018e4a16352?auto=format&fit=crop&w=120&q=80',
    color: '#93C5FD',
    secondaryColor: '#991B1B',
  },

  team1Score: '2',
  team2Score: '1',

  winProbability: {
    team1: 72,
    team2: 28,
  },

  videoStreams: [
    {
      id: 'stream-fb-main',
      label: 'Bernabéu Main 4K Feed',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80',
      quality: '4K HDR',
    },
    {
      id: 'stream-fb-bellingham',
      label: 'Jude Bellingham ISO Cam',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1512719991214-e018e4a16352?auto=format&fit=crop&w=800&q=80',
      quality: '1080p60',
    },
    {
      id: 'stream-fb-[#tactical]',
      label: '105m Overhead Pitch Cam',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80',
      quality: '1080p60',
    },
    {
      id: 'stream-fb-touchline',
      label: 'Ancelotti vs Hansi Flick Bench Cam',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80',
      quality: '720p',
    }
  ],

  recentBalls: ['GOAL 72\'', 'YELLOW 68\'', 'CORNER 64\'', 'SAVED 59\''],

  winProbHistory: [
    { time: '0\'', team1Prob: 50, team2Prob: 50 },
    { time: '25\'', team1Prob: 60, team2Prob: 40, eventLabel: 'Vinicius Goal 1-0' },
    { time: '45\'', team1Prob: 48, team2Prob: 52, eventLabel: 'Lewandowski Goal 1-1' },
    { time: '72\'', team1Prob: 72, team2Prob: 28, eventLabel: 'Bellingham Goal 2-1' },
  ],

  commentary: [
    {
      id: 'fb-1',
      overOrMinute: '72\'',
      event: 'GOAL',
      runsOrGoal: 1,
      text: 'GOOOOOAL! Jude Bellingham strikes from inside the box after a brilliant cross from Modric! Real Madrid lead 2-1!',
      bowlerOrPlayer: 'Jude Bellingham',
      timestamp: '6 mins ago',
      isKeyMoment: true,
    },
    {
      id: 'fb-2',
      overOrMinute: '68\'',
      event: 'YELLOW_CARD',
      text: 'Yellow card for Gavi following a late tactical foul on Camavinga.',
      bowlerOrPlayer: 'Gavi',
      timestamp: '10 mins ago',
    }
  ],

  lineups: {
    team1: [
      { id: 'rma-1', name: 'Vinicius Jr', role: 'Forward', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80' },
      { id: 'rma-2', name: 'Jude Bellingham', role: 'Midfielder', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80' }
    ],
    team2: [
      { id: 'bar-1', name: 'Robert Lewandowski', role: 'Forward', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80' },
      { id: 'bar-2', name: 'Lamine Yamal', role: 'Forward', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80' }
    ]
  },

  viewersCount: 5850900
};

// --- FOOTBALL MATCH 2: ARSENAL VS MANCHESTER CITY ---
export const MOCK_FOOTBALL_ARS_MCI: MatchDetails = {
  id: 'epl-ars-mci',
  sport: 'football',
  tournament: 'Premier League • Title Clash',
  venue: 'Emirates Stadium, London',
  status: 'LIVE',
  statusDetail: '1st Half • 38\' - High pressing battle | Saka down injured',
  
  team1: {
    id: 'ars',
    name: 'Arsenal',
    shortName: 'ARS',
    logo: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=120&q=80',
    color: '#EF4444',
    secondaryColor: '#FFFFFF',
  },
  team2: {
    id: 'mci',
    name: 'Manchester City',
    shortName: 'MCI',
    logo: 'https://images.unsplash.com/photo-1512719991214-e018e4a16352?auto=format&fit=crop&w=120&q=80',
    color: '#38BDF8',
    secondaryColor: '#0F172A',
  },

  team1Score: '1',
  team2Score: '1',

  winProbability: {
    team1: 50,
    team2: 50,
  },

  videoStreams: [
    {
      id: 'epl-ars-main',
      label: 'Sky Sports Ultra 4K Feed',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80',
      quality: '4K HDR',
    },
    {
      id: 'epl-ars-haaland',
      label: 'Haaland & Saka Star Cam',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1512719991214-e018e4a16352?auto=format&fit=crop&w=800&q=80',
      quality: '1080p60',
    }
  ],

  recentBalls: ['CORNER 35\'', 'GOAL 28\'', 'GOAL 12\''],

  winProbHistory: [
    { time: '0\'', team1Prob: 45, team2Prob: 55 },
    { time: '12\'', team1Prob: 30, team2Prob: 70, eventLabel: 'Haaland Goal 0-1' },
    { time: '28\'', team1Prob: 50, team2Prob: 50, eventLabel: 'Saka Goal 1-1' },
  ],

  commentary: [
    {
      id: 'epl-1',
      overOrMinute: '28\'',
      event: 'GOAL',
      runsOrGoal: 1,
      text: 'GOAL FOR ARSENAL! Bukayo Saka cuts inside Gvardiol and curls a beauty into the far corner!',
      bowlerOrPlayer: 'Bukayo Saka',
      timestamp: '10 mins ago',
      isKeyMoment: true,
    }
  ],

  lineups: {
    team1: [
      { id: 'a-saka', name: 'Bukayo Saka', role: 'Forward', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80' },
      { id: 'a-ode', name: 'Martin Ødegaard', role: 'Midfielder', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80' }
    ],
    team2: [
      { id: 'm-haa', name: 'Erling Haaland', role: 'Forward', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80' },
      { id: 'm-deb', name: 'Kevin De Bruyne', role: 'Midfielder', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80' }
    ]
  },

  viewersCount: 4120000
};

// --- FOOTBALL MATCH 3: BAYERN MUNICH VS PSG ---
export const MOCK_FOOTBALL_BAY_PSG: MatchDetails = {
  id: 'ucl-bay-psg',
  sport: 'football',
  tournament: 'UEFA Champions League • Quarter-Final',
  venue: 'Allianz Arena, Munich',
  status: 'LIVE',
  statusDetail: '2nd Half • 88\' - Bayern pushing for equalizer!',
  
  team1: {
    id: 'bay',
    name: 'Bayern Munich',
    shortName: 'BAY',
    logo: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=120&q=80',
    color: '#DC2626',
    secondaryColor: '#FFFFFF',
  },
  team2: {
    id: 'psg',
    name: 'Paris Saint-Germain',
    shortName: 'PSG',
    logo: 'https://images.unsplash.com/photo-1512719991214-e018e4a16352?auto=format&fit=crop&w=120&q=80',
    color: '#1E3A8A',
    secondaryColor: '#EF4444',
  },

  team1Score: '1',
  team2Score: '2',

  winProbability: {
    team1: 35,
    team2: 65,
  },

  videoStreams: [
    {
      id: 'ucl-bay-main',
      label: 'UCL Official Stream 4K',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutback2012.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80',
      quality: '4K HDR',
    }
  ],

  winProbHistory: [
    { time: '0\'', team1Prob: 55, team2Prob: 45 },
    { time: '55\'', team1Prob: 35, team2Prob: 65 },
  ],

  commentary: [
    {
      id: 'ucl-1',
      overOrMinute: '88\'',
      event: 'CORNER',
      runsOrGoal: 0,
      text: 'Corner kick for Bayern Munich! Harry Kane rises highest but the header skims off the crossbar!',
      bowlerOrPlayer: 'Harry Kane',
      timestamp: '2 mins ago',
      isKeyMoment: true,
    }
  ],

  lineups: {
    team1: [
      { id: 'bay-kane', name: 'Harry Kane', role: 'Forward', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80' }
    ],
    team2: [
      { id: 'psg-dembe', name: 'Ousmane Dembélé', role: 'Forward', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80' }
    ]
  },

  viewersCount: 3600000
};

// --- TRINIDADIAN 360TV MATCH: TRINBAGO KNIGHT RIDERS VS GUYANA AMAZON WARRIORS ---
export const MOCK_TRINIDAD_360TV_MATCH: MatchDetails = {
  id: '360tv-trinidad-tkr-gaw',
  sport: 'trinidad_360tv',
  tournament: '360TV TRINIDAD LIVE • CPL T20',
  venue: "Queen's Park Oval, Port of Spain, Trinidad & Tobago 🇹🇹",
  status: 'LIVE',
  statusDetail: 'TKR need 14 runs off 12 balls | Nicholas Pooran 72* (34) | 360TV Trinidad Stream Feed',
  
  team1: {
    id: 'tkr',
    name: 'Trinbago Knight Riders',
    shortName: 'TKR',
    logo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=120&q=80',
    color: '#DC2626', // Red
    secondaryColor: '#FACC15', // Gold
  },
  team2: {
    id: 'gaw',
    name: 'Guyana Amazon Warriors',
    shortName: 'GAW',
    logo: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=120&q=80',
    color: '#16A34A', // Green
    secondaryColor: '#F59E0B',
  },

  team1Score: '178/4 (18.0 Ovs)',
  team2Score: '191/6 (20.0 Ovs)',
  targetScore: '192',
  currentRunRate: 9.88,
  requiredRunRate: 7.00,

  winProbability: {
    team1: 78,
    team2: 22,
  },

  currentBatsmen: [
    {
      id: 'p-pooran',
      name: 'Nicholas Pooran',
      role: 'Wicket-Keeper',
      runs: 72,
      balls: 34,
      fours: 5,
      sixes: 6,
      strikeRate: 211.7,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
      isBatting: true,
    },
    {
      id: 'p-pollard',
      name: 'Kieron Pollard',
      role: 'All-Rounder',
      runs: 28,
      balls: 14,
      fours: 2,
      sixes: 2,
      strikeRate: 200.0,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
      isBatting: false,
    }
  ],

  currentBowler: {
    id: 'p-motie',
    name: 'Gudakesh Motie',
    role: 'Bowler',
    wickets: 2,
    overs: '3.0',
    runs: 28,
    economy: 9.33,
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=120&q=80',
    isBowling: true,
  },

  recentBalls: ['6', '4', '1', '6', '2', '1'],

  videoStreams: [
    {
      id: 'cpl-youtube-live-official',
      label: '🔴 Official CPL T20 YouTube Live Channel (@officialcplt20)',
      url: 'https://www.youtube.com/c/officialcplt20',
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
    },
    {
      id: '360tv-trinidad-caribbean-feed',
      label: 'Caribbean World Feed (360TV Broadcast)',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1512719991214-e018e4a16352?auto=format&fit=crop&w=800&q=80',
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

// --- HERO CPL T20 YOUTUBE LIVE MATCH ---
export const MOCK_CPL_YOUTUBE_MATCH: MatchDetails = {
  id: 'cpl-t20-youtube-official',
  sport: 'cricket',
  tournament: 'HERO CPL T20 2026 • OFFICIAL YOUTUBE LIVE',
  venue: 'Kensington Oval, Bridgetown, Barbados 🇧🇧',
  status: 'LIVE',
  statusDetail: 'Barbados Royals vs Saint Lucia Kings • Official YouTube Stream (@officialcplt20)',
  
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
      label: '🔴 CPL T20 YouTube Live Stream (youtube.com/c/officialcplt20)',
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
      label: 'Official CPL T20 YouTube Channel (@officialcplt20)',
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

// ARRAY OF ALL LIVE MATCHES FOR EASY FILTERING
export const ALL_LIVE_MATCHES: MatchDetails[] = [
  MOCK_CPL_YOUTUBE_MATCH,
  MOCK_TRINIDAD_360TV_MATCH,
  MOCK_IPL_MATCH,
  MOCK_CRICKET_RCB_KKR,
  MOCK_CRICKET_IND_AUS,
  MOCK_FOOTBALL_MATCH,
  MOCK_FOOTBALL_ARS_MCI,
  MOCK_FOOTBALL_BAY_PSG,
];

export const MOCK_IPL_STANDINGS: StandingItem[] = [
  { pos: 1, team: { id: 'csk', name: 'Chennai Super Kings', shortName: 'CSK', logo: '', color: '#FACC15', secondaryColor: '' }, played: 7, won: 5, lost: 2, points: 10, netRunRateOrGoalDiff: '+0.824', form: ['W', 'W', 'L', 'W', 'W'] },
  { pos: 2, team: { id: 'kkr', name: 'Kolkata Knight Riders', shortName: 'KKR', logo: '', color: '#8B5CF6', secondaryColor: '' }, played: 7, won: 5, lost: 2, points: 10, netRunRateOrGoalDiff: '+0.640', form: ['W', 'L', 'W', 'W', 'W'] },
  { pos: 3, team: { id: 'rr', name: 'Rajasthan Royals', shortName: 'RR', logo: '', color: '#EC4899', secondaryColor: '' }, played: 7, won: 4, lost: 3, points: 8, netRunRateOrGoalDiff: '+0.412', form: ['L', 'W', 'W', 'L', 'W'] },
  { pos: 4, team: { id: 'srh', name: 'Sunrisers Hyderabad', shortName: 'SRH', logo: '', color: '#F97316', secondaryColor: '' }, played: 7, won: 4, lost: 3, points: 8, netRunRateOrGoalDiff: '+0.250', form: ['W', 'W', 'L', 'L', 'W'] },
  { pos: 5, team: { id: 'mi', name: 'Mumbai Indians', shortName: 'MI', logo: '', color: '#2563EB', secondaryColor: '' }, played: 7, won: 3, lost: 4, points: 6, netRunRateOrGoalDiff: '-0.120', form: ['L', 'W', 'L', 'W', 'L'] },
  { pos: 6, team: { id: 'rcb', name: 'Royal Challengers Bengaluru', shortName: 'RCB', logo: '', color: '#EF4444', secondaryColor: '' }, played: 7, won: 3, lost: 4, points: 6, netRunRateOrGoalDiff: '-0.210', form: ['W', 'L', 'L', 'W', 'L'] },
  { pos: 7, team: { id: 'gt', name: 'Gujarat Titans', shortName: 'GT', logo: '', color: '#0EA5E9', secondaryColor: '' }, played: 7, won: 2, lost: 5, points: 4, netRunRateOrGoalDiff: '-0.450', form: ['L', 'L', 'W', 'L', 'L'] },
  { pos: 8, team: { id: 'dc', name: 'Delhi Capitals', shortName: 'DC', logo: '', color: '#3B82F6', secondaryColor: '' }, played: 7, won: 2, lost: 5, points: 4, netRunRateOrGoalDiff: '-0.680', form: ['L', 'W', 'L', 'L', 'L'] },
];

export const MOCK_HIGHLIGHTS: HighlightClip[] = [
  {
    id: 'h1',
    title: 'MS Dhoni Finishes in Style! 28 runs off 11 balls vs MI',
    tournament: 'IPL 2026',
    duration: '03:45',
    thumbnail: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    views: '2.4M views',
    timeAgo: '2 hours ago',
    category: 'Cricket'
  },
  {
    id: 'h2',
    title: 'Bellingham 89th Minute Winner in El Clasico HD',
    tournament: 'La Liga',
    duration: '02:15',
    thumbnail: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutback2012.mp4',
    views: '1.8M views',
    timeAgo: '4 hours ago',
    category: 'Football'
  },
  {
    id: 'h3',
    title: 'Virat Kohli 76* vs KKR - Masterclass in Bengaluru',
    tournament: 'IPL 2026',
    duration: '04:20',
    thumbnail: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyflights.mp4',
    views: '1.9M views',
    timeAgo: '1 hour ago',
    category: 'Cricket'
  },
  {
    id: 'h4',
    title: 'Saka Curler vs Manchester City - Goal of the Month',
    tournament: 'Premier League',
    duration: '01:50',
    thumbnail: 'https://images.unsplash.com/photo-1512719991214-e018e4a16352?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    views: '1.1M views',
    timeAgo: '3 hours ago',
    category: 'Football'
  }
];

export const MOCK_INITIAL_CHAT: ChatMessage[] = [
  { id: 'msg1', user: 'DhoniFan77', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80', message: 'DHONI DHONI DHONI!! 💛🔥', time: 'Just now', badge: 'VIP', teamSupport: 'CSK' },
  { id: 'msg2', user: 'Madridista_07', avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&q=80', message: 'BELLINGHAM IS UNSTOPPABLE!! HALA MADRID! 🤍🔥', time: '1m ago', badge: 'PRO', teamSupport: 'RMA' },
  { id: 'msg3', user: 'KingKohli_18', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&q=80', message: 'Virat 76 off 41 on the other channel! Switching streams now! 🏏', time: '2m ago', teamSupport: 'RCB' },
  { id: 'msg4', user: 'YellowBrigade', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80', message: 'Chepauk stadium noise level at 122 dB right now!! 📣⚡', time: '2m ago', teamSupport: 'CSK' },
];
