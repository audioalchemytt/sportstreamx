export type SportType = 'cricket' | 'football' | 'tennis' | 'trinidad_360tv' | 'livesoccertv';

export type MatchStatus = 'LIVE' | 'UPCOMING' | 'FINISHED' | 'INNINGS_BREAK' | 'HALFTIME';

export interface Team {
  id: string;
  name: string;
  shortName: string;
  logo: string;
  color: string;
  secondaryColor: string;
}

export interface Player {
  id: string;
  name: string;
  role: 'Batsman' | 'Bowler' | 'All-Rounder' | 'Wicket-Keeper' | 'Forward' | 'Midfielder' | 'Guard';
  runs?: number;
  balls?: number;
  fours?: number;
  sixes?: number;
  wickets?: number;
  overs?: string;
  economy?: number;
  strikeRate?: number;
  avatar: string;
  isBatting?: boolean;
  isBowling?: boolean;
}

export interface BallByBallCommentary {
  id: string;
  overOrMinute: string; // e.g. "18.4" or "78'"
  event: 'FOUR' | 'SIX' | 'WICKET' | 'RUN' | 'GOAL' | 'YELLOW_CARD' | 'RED_CARD' | 'DOT' | 'WIDE' | 'NO_BALL' | 'CORNER' | 'SAVED';
  runsOrGoal?: number;
  text: string;
  bowlerOrPlayer?: string;
  batsmanOrAssister?: string;
  speedKmH?: number;
  timestamp: string;
  isKeyMoment?: boolean;
}

export interface WinProbabilityPoint {
  time: string; // Over or minute e.g. "15 Ov"
  team1Prob: number;
  team2Prob: number;
  eventLabel?: string;
}

export interface ScorecardBattingItem {
  id: string;
  name: string;
  status: string; // e.g. "b Bumrah", "c Rohit b Chahar", "not out"
  runs: number;
  balls: number;
  fours: number;
  sixes: number;
  strikeRate: number;
  isCurrent?: boolean;
}

export interface ScorecardBowlingItem {
  id: string;
  name: string;
  overs: string;
  maidens: number;
  runs: number;
  wickets: number;
  economy: number;
  isCurrent?: boolean;
}

export interface OverProgressionPoint {
  over: number;
  team1Runs: number;
  team2Runs?: number;
  team1Wickets?: number;
  team2Wickets?: number;
}

export interface PartnershipInfo {
  player1: string;
  player2: string;
  runs: number;
  balls: number;
  fours: number;
  sixes: number;
}

export interface BoundaryBreakdown {
  dotsPercentage: number;
  singlesDoublesPercentage: number;
  foursCount: number;
  sixesCount: number;
  totalBoundaryRuns: number;
}

export interface HeadToHeadInfo {
  totalMatches: number;
  team1Wins: number;
  team2Wins: number;
  noResult: number;
  avgVenueScore: number;
  tossWinner: string;
  tossDecision: string;
  paceWicketsPct: number;
  spinWicketsPct: number;
}

export interface FootballMatchStats {
  possession: [number, number]; // [48, 52]
  shots: [number, number];
  shotsOnTarget: [number, number];
  expectedGoals: [number, number];
  passes: [number, number];
  passAccuracy: [number, number];
  fouls: [number, number];
  yellowCards: [number, number];
  corners: [number, number];
}

export interface MatchDetails {
  id: string;
  sport: SportType;
  tournament: string; // e.g. "IPL 2026", "Premier League"
  venue: string;
  status: MatchStatus;
  statusDetail: string; // e.g. "CSK need 18 runs off 12 balls" or "2nd Half - 78 mins"
  
  team1: Team;
  team2: Team;
  
  // Scores
  team1Score: string; // e.g. "186/4 (18.2 ov)" or "2"
  team2Score: string; // e.g. "182/6 (20.0 ov)" or "1"
  
  targetScore?: string;
  requiredRunRate?: number;
  currentRunRate?: number;

  winProbability: {
    team1: number;
    team2: number;
  };

  currentBatsmen?: Player[];
  currentBowler?: Player;
  recentBalls?: string[]; // e.g. ["4", "1", "6", "W", "0", "2"]
  
  videoStreams: {
    id: string;
    label: string; // e.g. "Main Broadcast 4K", "Player Cam (Dhoni ISO)", "Tactical Drone"
    url: string;
    thumbnail: string;
    quality: string;
    iframeUrl?: string;
    youtubeUrl?: string;
    isExternalWebStream?: boolean;
  }[];

  commentary: BallByBallCommentary[];
  winProbHistory: WinProbabilityPoint[];
  lineups: {
    team1: Player[];
    team2: Player[];
  };
  
  viewersCount: number;

  // Expanded High-Density Statistics
  scorecard?: {
    team1Batting: ScorecardBattingItem[];
    team1Bowling: ScorecardBowlingItem[];
    team2Batting: ScorecardBattingItem[];
    team2Bowling: ScorecardBowlingItem[];
  };
  overProgression?: OverProgressionPoint[];
  partnership?: PartnershipInfo;
  boundaryBreakdown?: BoundaryBreakdown;
  headToHead?: HeadToHeadInfo;
  footballStats?: FootballMatchStats;
}

export interface StandingItem {
  pos: number;
  team: Team;
  played: number;
  won: number;
  lost: number;
  tiedOrDrawn?: number;
  points: number;
  netRunRateOrGoalDiff: string;
  form: ('W' | 'L' | 'D' | 'N')[];
}

export interface HighlightClip {
  id: string;
  title: string;
  tournament: string;
  duration: string;
  thumbnail: string;
  videoUrl: string;
  views: string;
  timeAgo: string;
  category: string;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Special';
  unlockedAt?: string;
  progress?: number;
  maxProgress?: number;
}

export interface UserStats {
  messageCount: number;
  matchesWatched: number;
  insightsOpened: number;
  reactionsCount: number;
  earnedBadges: string[];
  subscriptionTier?: 'free' | 'pro' | 'vip';
  subscribedAt?: string;
}

export interface ChatMessage {
  id: string;
  user: string;
  avatar: string;
  message: string;
  time: string;
  badge?: string;
  badges?: string[];
  teamSupport?: string;
}
