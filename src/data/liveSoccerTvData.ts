export interface TvChannelListing {
  country: string;
  countryCode: string; // e.g. "US", "GB", "ES", "IN", "CA", "MX", "FR", "DE", "TT"
  flagEmoji: string;
  channels: {
    name: string;
    type: 'Streaming App' | 'Pay TV' | 'Free-to-Air' | 'Satellite' | 'Cable';
    logo?: string;
    isOfficialStream: boolean;
    directUrl?: string;
  }[];
}

export interface SoccerTvMatch {
  id: string;
  competition: string;
  competitionCode: 'EPL' | 'UCL' | 'LALIGA' | 'SERIEA' | 'BUNDESLIGA' | 'MLS' | 'CPL' | 'LIGUE1' | 'WCQ';
  competitionLogo: string;
  homeTeam: {
    name: string;
    shortName: string;
    logo: string;
    form: string[]; // e.g. ['W', 'W', 'D', 'L', 'W']
  };
  awayTeam: {
    name: string;
    shortName: string;
    logo: string;
    form: string[];
  };
  status: 'LIVE' | 'UPCOMING' | 'FINISHED' | 'POSTPONED';
  matchTime: string;
  kickoffTimestamp: string;
  minuteOrResult?: string;
  score?: {
    home: number;
    away: number;
  };
  venue: string;
  cityCountry: string;
  referee?: string;
  tvListings: TvChannelListing[];
  featuredBroadcaster: string;
  summary?: string;
  isHotMatch?: boolean;
}

export interface TvBroadcasterProfile {
  id: string;
  name: string;
  country: string;
  flag: string;
  category: 'Streaming Service' | 'Television Network' | 'OTT Platform';
  description: string;
  popularLeagues: string[];
  officialWebsite: string;
  logo: string;
  activeMatchesCount: number;
}

export interface TvRightsNews {
  id: string;
  title: string;
  date: string;
  source: string;
  snippet: string;
  category: string;
  imageUrl: string;
}

export const MOCK_SOCCER_TV_MATCHES: SoccerTvMatch[] = [
  {
    id: 'cpl-t20-youtube-official',
    competition: 'HERO CPL T20 2026 • BARBADOS LEG',
    competitionCode: 'CPL',
    competitionLogo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=120&q=80',
    homeTeam: {
      name: 'Barbados Royals',
      shortName: 'BR',
      logo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=120&q=80',
      form: ['W', 'W', 'L', 'L', 'W'],
    },
    awayTeam: {
      name: 'Saint Lucia Kings',
      shortName: 'SLK',
      logo: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=120&q=80',
      form: ['L', 'W', 'W', 'L', 'L'],
    },
    status: 'LIVE',
    matchTime: '23:00 UTC',
    kickoffTimestamp: '2026-08-08T23:00:00Z',
    minuteOrResult: '17.4 Ovs',
    score: { home: 162, away: 175 },
    venue: 'Kensington Oval',
    cityCountry: 'Bridgetown, Barbados 🇧🇧',
    referee: 'Nigel Duguid & Joel Wilson',
    featuredBroadcaster: 'Official CPL T20 YouTube (@officialcplt20) / SportsMax / Willow TV',
    isHotMatch: true,
    summary: 'Kyle Mayers and Jason Holder chasing 176 in Barbados! Streaming live on Official CPL YouTube and SportsMax.',
    tvListings: [
      {
        country: 'Global / Worldwide',
        countryCode: 'WW',
        flagEmoji: '🌐',
        channels: [
          { name: 'Official CPL T20 YouTube Channel (@officialcplt20)', type: 'Streaming App', isOfficialStream: true, directUrl: 'https://www.youtube.com/c/officialcplt20' },
          { name: '360TV Trinidad Web Stream', type: 'Streaming App', isOfficialStream: true, directUrl: 'https://360tv.vercel.app/' },
        ]
      },
      {
        country: 'Trinidad & Tobago / Caribbean',
        countryCode: 'TT',
        flagEmoji: '🇹🇹',
        channels: [
          { name: 'SportsMax 1 HD', type: 'Pay TV', isOfficialStream: true },
          { name: 'SportsMax App', type: 'Streaming App', isOfficialStream: true },
          { name: '360TV Trinidad Channel', type: 'Cable', isOfficialStream: true, directUrl: 'https://360tv.vercel.app/' },
        ]
      },
      {
        country: 'United States',
        countryCode: 'US',
        flagEmoji: '🇺🇸',
        channels: [
          { name: 'Willow TV HD', type: 'Cable', isOfficialStream: true },
          { name: 'Willow Xtra Stream', type: 'Streaming App', isOfficialStream: true },
        ]
      },
      {
        country: 'India',
        countryCode: 'IN',
        flagEmoji: '🇮🇳',
        channels: [
          { name: 'Star Sports 2 HD', type: 'Satellite', isOfficialStream: true },
          { name: 'FanCode App & Web', type: 'Streaming App', isOfficialStream: true },
        ]
      },
      {
        country: 'United Kingdom',
        countryCode: 'GB',
        flagEmoji: '🇬🇧',
        channels: [
          { name: 'Sky Sports Cricket', type: 'Pay TV', isOfficialStream: true },
          { name: 'NOW TV Sky Sports Pass', type: 'Streaming App', isOfficialStream: true },
        ]
      }
    ]
  },
  {
    id: '360tv-trinidad-cpl-live',
    competition: 'HERO CPL T20 2026 • TRINIDAD LEG',
    competitionCode: 'CPL',
    competitionLogo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=120&q=80',
    homeTeam: {
      name: 'Trinbago Knight Riders',
      shortName: 'TKR',
      logo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=120&q=80',
      form: ['W', 'W', 'W', 'L', 'W'],
    },
    awayTeam: {
      name: 'Guyana Amazon Warriors',
      shortName: 'GAW',
      logo: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=120&q=80',
      form: ['W', 'L', 'W', 'W', 'W'],
    },
    status: 'LIVE',
    matchTime: '20:00 UTC',
    kickoffTimestamp: '2026-08-08T20:00:00Z',
    minuteOrResult: '18.0 Ovs',
    score: { home: 178, away: 201 },
    venue: "Queen's Park Oval",
    cityCountry: 'Port of Spain, Trinidad 🇹🇹',
    referee: 'Leslie Reifer & Gregory Brathwaite',
    featuredBroadcaster: '360TV Trinidad (360tv.vercel.app) / SportsMax / CPL YouTube',
    isHotMatch: true,
    summary: "Nicholas Pooran & Kieron Pollard firing at Queen's Park Oval in Trinidad! Broadcast on 360TV Trinidad.",
    tvListings: [
      {
        country: 'Trinidad & Tobago / Caribbean',
        countryCode: 'TT',
        flagEmoji: '🇹🇹',
        channels: [
          { name: '360TV Trinidad Stream', type: 'Streaming App', isOfficialStream: true, directUrl: 'https://360tv.vercel.app/' },
          { name: 'SportsMax Caribbean', type: 'Pay TV', isOfficialStream: true },
        ]
      },
      {
        country: 'Global / Worldwide',
        countryCode: 'WW',
        flagEmoji: '🌐',
        channels: [
          { name: 'Official CPL T20 YouTube (@officialcplt20)', type: 'Streaming App', isOfficialStream: true, directUrl: 'https://www.youtube.com/c/officialcplt20' },
        ]
      }
    ]
  },
  {
    id: 'cpl-falcons-patriots-2026',
    competition: 'HERO CPL T20 2026 • ANTIGUA LEG',
    competitionCode: 'CPL',
    competitionLogo: 'https://images.unsplash.com/photo-1512719991214-e018e4a16352?auto=format&fit=crop&w=120&q=80',
    homeTeam: {
      name: 'Antigua & Barbuda Falcons',
      shortName: 'ABF',
      logo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
      form: ['L', 'L', 'W', 'L', 'L'],
    },
    awayTeam: {
      name: 'St Kitts & Nevis Patriots',
      shortName: 'SKNP',
      logo: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=120&q=80',
      form: ['L', 'L', 'L', 'W', 'L'],
    },
    status: 'LIVE',
    matchTime: '15:20 UTC',
    kickoffTimestamp: '2026-08-08T15:20:00Z',
    minuteOrResult: '15.2 Ovs',
    score: { home: 145, away: 168 },
    venue: 'Sir Vivian Richards Stadium',
    cityCountry: 'North Sound, Antigua 🇦🇬',
    referee: 'Patrick Gustard',
    featuredBroadcaster: 'Official CPL T20 YouTube (@officialcplt20) / SportsMax',
    isHotMatch: false,
    summary: 'Brandon King leading the Falcons charge in Antigua!',
    tvListings: [
      {
        country: 'Global / Worldwide',
        countryCode: 'WW',
        flagEmoji: '🌐',
        channels: [
          { name: 'Official CPL T20 YouTube Channel (@officialcplt20)', type: 'Streaming App', isOfficialStream: true, directUrl: 'https://www.youtube.com/c/officialcplt20' },
        ]
      }
    ]
  }
];

export const MOCK_BROADCASTERS: TvBroadcasterProfile[] = [
  {
    id: 'cpl-yt-official',
    name: 'Official CPL T20 YouTube Channel',
    country: 'Global / Worldwide',
    flag: '🌐',
    category: 'OTT Platform',
    description: 'Official Caribbean Premier League YouTube channel streaming live 4K HDR feeds and instant match highlights worldwide.',
    popularLeagues: ['Hero CPL T20', 'CPL Women WCPL'],
    officialWebsite: 'https://www.youtube.com/c/officialcplt20',
    logo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=120&q=80',
    activeMatchesCount: 4,
  },
  {
    id: '360tv-trinidad',
    name: '360TV Trinidad Stream',
    country: 'Trinidad & Tobago',
    flag: '🇹🇹',
    category: 'Streaming Service',
    description: "Trinidad's premium sports broadcast network covering live CPL T20 matches from Queen's Park Oval and Tarouba Stadium.",
    popularLeagues: ['Hero CPL T20', 'Trinidad T20 Festival'],
    officialWebsite: 'https://360tv.vercel.app/',
    logo: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=120&q=80',
    activeMatchesCount: 1,
  },
  {
    id: 'sportsmax-caribbean',
    name: 'SportsMax Caribbean',
    country: 'Caribbean',
    flag: '🇯🇲',
    category: 'Television Network',
    description: 'The premier sports channel of the Caribbean broadcasting all CPL T20 matches live across 26 Caribbean territories.',
    popularLeagues: ['Hero CPL T20', 'West Indies Cricket'],
    officialWebsite: 'https://www.sportsmax.tv',
    logo: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=120&q=80',
    activeMatchesCount: 4,
  },
  {
    id: 'willow-tv-us',
    name: 'Willow TV',
    country: 'United States',
    flag: '🇺🇸',
    category: 'Television Network',
    description: 'Official US broadcast partner for CPL T20 cricket, delivering ball-by-ball HD live commentary and match analysis.',
    popularLeagues: ['Hero CPL T20', 'ICC Cricket', 'IPL'],
    officialWebsite: 'https://www.willow.tv',
    logo: 'https://images.unsplash.com/photo-1512719991214-e018e4a16352?auto=format&fit=crop&w=120&q=80',
    activeMatchesCount: 4,
  }
];

export const MOCK_TV_RIGHTS_NEWS: TvRightsNews[] = [
  {
    id: 'news-1',
    title: 'Hero CPL T20 2026 Live YouTube Stream Hits 3 Million Simultaneous Viewers Worldwide',
    date: 'August 8, 2026',
    source: 'CPL Media Release',
    snippet: 'The official CPL T20 YouTube channel (@officialcplt20) and 360TV Trinidad have broken all Caribbean streaming records with over 3 million live concurrent viewers.',
    category: 'Broadcasting Rights',
    imageUrl: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'news-2',
    title: '360TV Trinidad Extends Live CPL Broadcast Contract Through 2028',
    date: 'August 5, 2026',
    source: 'Trinidad Express',
    snippet: "360TV Trinidad (360tv.vercel.app) secures exclusive local streaming rights for all Trinbago Knight Riders matches at Queen's Park Oval.",
    category: 'Streaming Rights',
    imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80'
  }
];
