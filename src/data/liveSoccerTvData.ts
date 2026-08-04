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
  matchTime: string; // e.g. "20:00 UTC" or "15:00 EST"
  kickoffTimestamp: string;
  minuteOrResult?: string; // e.g. "78'" or "2 - 1 FT" or "20:00"
  score?: {
    home: number;
    away: number;
  };
  venue: string;
  cityCountry: string;
  referee?: string;
  tvListings: TvChannelListing[];
  featuredBroadcaster: string; // e.g. "Peacock / Sky Sports"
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
    id: 'stv-rma-bar',
    competition: 'La Liga EA Sports • El Clásico',
    competitionCode: 'LALIGA',
    competitionLogo: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=120&q=80',
    homeTeam: {
      name: 'Real Madrid',
      shortName: 'RMA',
      logo: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=120&q=80',
      form: ['W', 'W', 'W', 'D', 'W'],
    },
    awayTeam: {
      name: 'FC Barcelona',
      shortName: 'BAR',
      logo: 'https://images.unsplash.com/photo-1512719991214-e018e4a16352?auto=format&fit=crop&w=120&q=80',
      form: ['W', 'D', 'W', 'W', 'L'],
    },
    status: 'LIVE',
    matchTime: '20:00 UTC',
    kickoffTimestamp: '2026-07-29T20:00:00Z',
    minuteOrResult: "78'",
    score: { home: 2, away: 1 },
    venue: 'Santiago Bernabéu',
    cityCountry: 'Madrid, Spain',
    referee: 'Gil Manzano',
    featuredBroadcaster: 'ESPN+ / Movistar+ / Premier Sports',
    isHotMatch: true,
    summary: 'Bellingham & Vinicius Jr put Real Madrid ahead in a high-octane El Clásico broadcast live worldwide!',
    tvListings: [
      {
        country: 'United States',
        countryCode: 'US',
        flagEmoji: '🇺🇸',
        channels: [
          { name: 'ESPN+', type: 'Streaming App', isOfficialStream: true, directUrl: 'https://www.espn.com/watch/' },
          { name: 'ESPN Deportes', type: 'Pay TV', isOfficialStream: true },
          { name: 'FuboTV USA', type: 'Streaming App', isOfficialStream: true },
        ],
      },
      {
        country: 'United Kingdom',
        countryCode: 'GB',
        flagEmoji: '🇬🇧',
        channels: [
          { name: 'Premier Sports 1', type: 'Pay TV', isOfficialStream: true },
          { name: 'LaLigaTV UK', type: 'Cable', isOfficialStream: true },
          { name: 'Viaplay UK App', type: 'Streaming App', isOfficialStream: true },
        ],
      },
      {
        country: 'Spain',
        countryCode: 'ES',
        flagEmoji: '🇪🇸',
        channels: [
          { name: 'Movistar+ LaLiga', type: 'Pay TV', isOfficialStream: true },
          { name: 'DAZN Spain', type: 'Streaming App', isOfficialStream: true },
          { name: 'LALIGA TV Bar', type: 'Satellite', isOfficialStream: true },
        ],
      },
      {
        country: 'Canada',
        countryCode: 'CA',
        flagEmoji: '🇨🇦',
        channels: [
          { name: 'TSN 3', type: 'Cable', isOfficialStream: true },
          { name: 'TSN+ App', type: 'Streaming App', isOfficialStream: true },
        ],
      },
      {
        country: 'India / South Asia',
        countryCode: 'IN',
        flagEmoji: '🇮🇳',
        channels: [
          { name: 'Sports18 1 HD', type: 'Pay TV', isOfficialStream: true },
          { name: 'JioCinema App', type: 'Streaming App', isOfficialStream: true },
        ],
      },
      {
        country: 'Trinidad & Tobago / Caribbean',
        countryCode: 'TT',
        flagEmoji: '🇹🇹',
        channels: [
          { name: 'ESPN Caribbean', type: 'Cable', isOfficialStream: true },
          { name: '360TV Trinidad Stream', type: 'Streaming App', isOfficialStream: true, directUrl: 'https://360tv.vercel.app/' },
        ],
      },
      {
        country: 'International / MENA',
        countryCode: 'QA',
        flagEmoji: '🌍',
        channels: [
          { name: 'beIN Sports HD 1 Premium', type: 'Pay TV', isOfficialStream: true },
          { name: 'beIN CONNECT App', type: 'Streaming App', isOfficialStream: true },
        ],
      },
    ],
  },
  {
    id: 'stv-ars-mci',
    competition: 'Premier League • Title Decider',
    competitionCode: 'EPL',
    competitionLogo: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=120&q=80',
    homeTeam: {
      name: 'Arsenal',
      shortName: 'ARS',
      logo: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=120&q=80',
      form: ['W', 'W', 'D', 'W', 'W'],
    },
    awayTeam: {
      name: 'Manchester City',
      shortName: 'MCI',
      logo: 'https://images.unsplash.com/photo-1512719991214-e018e4a16352?auto=format&fit=crop&w=120&q=80',
      form: ['W', 'L', 'W', 'W', 'D'],
    },
    status: 'LIVE',
    matchTime: '16:30 UTC',
    kickoffTimestamp: '2026-07-29T16:30:00Z',
    minuteOrResult: "38'",
    score: { home: 1, away: 1 },
    venue: 'Emirates Stadium',
    cityCountry: 'London, England',
    referee: 'Anthony Taylor',
    featuredBroadcaster: 'Peacock / Sky Sports Main Event',
    isHotMatch: true,
    summary: 'Saka and Haaland score early in a thrilling Premier League top-of-the-table clash.',
    tvListings: [
      {
        country: 'United States',
        countryCode: 'US',
        flagEmoji: '🇺🇸',
        channels: [
          { name: 'Peacock Premium', type: 'Streaming App', isOfficialStream: true, directUrl: 'https://www.peacocktv.com/' },
          { name: 'USA Network', type: 'Cable', isOfficialStream: true },
          { name: 'Telemundo Deportes', type: 'Free-to-Air', isOfficialStream: true },
        ],
      },
      {
        country: 'United Kingdom',
        countryCode: 'GB',
        flagEmoji: '🇬🇧',
        channels: [
          { name: 'Sky Sports Main Event', type: 'Pay TV', isOfficialStream: true },
          { name: 'Sky Sports Premier League', type: 'Pay TV', isOfficialStream: true },
          { name: 'NOW TV Premier Pass', type: 'Streaming App', isOfficialStream: true },
        ],
      },
      {
        country: 'Canada',
        countryCode: 'CA',
        flagEmoji: '🇨🇦',
        channels: [
          { name: 'FuboTV Canada (Exclusive)', type: 'Streaming App', isOfficialStream: true, directUrl: 'https://www.fubo.tv/' },
        ],
      },
      {
        country: 'Australia',
        countryCode: 'AU',
        flagEmoji: '🇦🇺',
        channels: [
          { name: 'Optus Sport 1', type: 'Streaming App', isOfficialStream: true },
        ],
      },
      {
        country: 'India',
        countryCode: 'IN',
        flagEmoji: '🇮🇳',
        channels: [
          { name: 'Star Sports Select 1 HD', type: 'Pay TV', isOfficialStream: true },
          { name: 'Disney+ Hotstar App', type: 'Streaming App', isOfficialStream: true },
        ],
      },
    ],
  },
  {
    id: 'stv-bay-psg',
    competition: 'UEFA Champions League • Quarter-Final',
    competitionCode: 'UCL',
    competitionLogo: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=120&q=80',
    homeTeam: {
      name: 'Bayern Munich',
      shortName: 'BAY',
      logo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=120&q=80',
      form: ['W', 'W', 'W', 'W', 'D'],
    },
    awayTeam: {
      name: 'Paris Saint-Germain',
      shortName: 'PSG',
      logo: 'https://images.unsplash.com/photo-1512719991214-e018e4a16352?auto=format&fit=crop&w=120&q=80',
      form: ['D', 'W', 'L', 'W', 'W'],
    },
    status: 'UPCOMING',
    matchTime: '21:00 UTC Today',
    kickoffTimestamp: '2026-07-29T21:00:00Z',
    minuteOrResult: '21:00 UTC',
    venue: 'Allianz Arena',
    cityCountry: 'Munich, Germany',
    referee: 'Szymon Marciniak',
    featuredBroadcaster: 'Paramount+ / TNT Sports',
    isHotMatch: true,
    summary: 'Harry Kane leads Bayern against Dembélé and PSG in a blockbuster Champions League heavyweight leg!',
    tvListings: [
      {
        country: 'United States',
        countryCode: 'US',
        flagEmoji: '🇺🇸',
        channels: [
          { name: 'Paramount+ (Live Stream)', type: 'Streaming App', isOfficialStream: true, directUrl: 'https://www.paramountplus.com/' },
          { name: 'CBS Sports Network', type: 'Pay TV', isOfficialStream: true },
          { name: 'Univision / TUDN', type: 'Cable', isOfficialStream: true },
        ],
      },
      {
        country: 'United Kingdom',
        countryCode: 'GB',
        flagEmoji: '🇬🇧',
        channels: [
          { name: 'TNT Sports 1', type: 'Pay TV', isOfficialStream: true },
          { name: 'Discovery+ App UK', type: 'Streaming App', isOfficialStream: true },
        ],
      },
      {
        country: 'Germany',
        countryCode: 'DE',
        flagEmoji: '🇩🇪',
        channels: [
          { name: 'Amazon Prime Video Germany', type: 'Streaming App', isOfficialStream: true },
          { name: 'DAZN Germany', type: 'Streaming App', isOfficialStream: true },
        ],
      },
      {
        country: 'France',
        countryCode: 'FR',
        flagEmoji: '🇫🇷',
        channels: [
          { name: 'Canal+ Foot', type: 'Pay TV', isOfficialStream: true },
          { name: 'RMC Sport 1', type: 'Pay TV', isOfficialStream: true },
        ],
      },
    ],
  },
  {
    id: 'stv-mia-lafc',
    competition: 'Major League Soccer • Western vs Eastern Showcase',
    competitionCode: 'MLS',
    competitionLogo: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=120&q=80',
    homeTeam: {
      name: 'Inter Miami CF',
      shortName: 'MIA',
      logo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=120&q=80',
      form: ['W', 'W', 'W', 'D', 'W'],
    },
    awayTeam: {
      name: 'LAFC',
      shortName: 'LAFC',
      logo: 'https://images.unsplash.com/photo-1512719991214-e018e4a16352?auto=format&fit=crop&w=120&q=80',
      form: ['W', 'L', 'W', 'W', 'W'],
    },
    status: 'UPCOMING',
    matchTime: '00:30 UTC Tomorrow',
    kickoffTimestamp: '2026-07-30T00:30:00Z',
    minuteOrResult: '00:30 UTC',
    venue: 'Chase Stadium',
    cityCountry: 'Fort Lauderdale, USA',
    referee: 'Ismail Elfath',
    featuredBroadcaster: 'Apple TV MLS Season Pass (Global)',
    isHotMatch: true,
    summary: 'Lionel Messi & Luis Suárez face LAFC in a sold-out MLS marquee broadcast on Apple TV Season Pass.',
    tvListings: [
      {
        country: 'Worldwide (100+ Countries)',
        countryCode: 'WW',
        flagEmoji: '🌐',
        channels: [
          { name: 'Apple TV - MLS Season Pass', type: 'Streaming App', isOfficialStream: true, directUrl: 'https://tv.apple.com/' },
          { name: 'FOX Sports USA', type: 'Cable', isOfficialStream: true },
          { name: 'TSN Canada', type: 'Cable', isOfficialStream: true },
        ],
      },
    ],
  },
  {
    id: 'stv-juv-int',
    competition: 'Serie A • Derby d\'Italia',
    competitionCode: 'SERIEA',
    competitionLogo: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=120&q=80',
    homeTeam: {
      name: 'Juventus',
      shortName: 'JUV',
      logo: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=120&q=80',
      form: ['W', 'D', 'W', 'L', 'W'],
    },
    awayTeam: {
      name: 'Inter Milan',
      shortName: 'INT',
      logo: 'https://images.unsplash.com/photo-1512719991214-e018e4a16352?auto=format&fit=crop&w=120&q=80',
      form: ['W', 'W', 'W', 'W', 'D'],
    },
    status: 'UPCOMING',
    matchTime: '19:45 UTC Tomorrow',
    kickoffTimestamp: '2026-07-30T19:45:00Z',
    minuteOrResult: '19:45 UTC',
    venue: 'Allianz Stadium Turin',
    cityCountry: 'Turin, Italy',
    referee: 'Daniele Orsato',
    featuredBroadcaster: 'Paramount+ / TNT Sports UK / DAZN Italia',
    isHotMatch: false,
    summary: 'Inter travel to Turin in the timeless Derby d\'Italia Serie A showdown.',
    tvListings: [
      {
        country: 'United States',
        countryCode: 'US',
        flagEmoji: '🇺🇸',
        channels: [
          { name: 'Paramount+ USA', type: 'Streaming App', isOfficialStream: true, directUrl: 'https://www.paramountplus.com/' },
          { name: 'CBSSN', type: 'Cable', isOfficialStream: true },
        ],
      },
      {
        country: 'Italy',
        countryCode: 'IT',
        flagEmoji: '🇮🇹',
        channels: [
          { name: 'DAZN Italia', type: 'Streaming App', isOfficialStream: true },
          { name: 'Sky Sport Calcio', type: 'Pay TV', isOfficialStream: true },
        ],
      },
    ],
  },
  {
    id: 'stv-dor-lever',
    competition: 'Bundesliga • Top 4 Clash',
    competitionCode: 'BUNDESLIGA',
    competitionLogo: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=120&q=80',
    homeTeam: {
      name: 'Borussia Dortmund',
      shortName: 'BVB',
      logo: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=120&q=80',
      form: ['W', 'W', 'L', 'W', 'D'],
    },
    awayTeam: {
      name: 'Bayer Leverkusen',
      shortName: 'LEV',
      logo: 'https://images.unsplash.com/photo-1512719991214-e018e4a16352?auto=format&fit=crop&w=120&q=80',
      form: ['W', 'D', 'W', 'W', 'W'],
    },
    status: 'FINISHED',
    matchTime: 'Finished',
    kickoffTimestamp: '2026-07-28T18:30:00Z',
    minuteOrResult: '2 - 2 FT',
    score: { home: 2, away: 2 },
    venue: 'Signal Iduna Park',
    cityCountry: 'Dortmund, Germany',
    featuredBroadcaster: 'ESPN+ / Sky Sport Bundesliga',
    isHotMatch: false,
    summary: 'A dramatic 94th-minute equalizer seals a point in front of the Yellow Wall.',
    tvListings: [
      {
        country: 'United States',
        countryCode: 'US',
        flagEmoji: '🇺🇸',
        channels: [
          { name: 'ESPN+', type: 'Streaming App', isOfficialStream: true },
        ],
      },
    ],
  },
];

export const MOCK_BROADCASTERS: TvBroadcasterProfile[] = [
  {
    id: 'peacock',
    name: 'Peacock Premium',
    country: 'United States',
    flag: '🇺🇸',
    category: 'Streaming Service',
    description: 'Official US home of every Premier League match, featuring live 4K streams, full-match replays, and Goal Zone tactical coverage.',
    popularLeagues: ['Premier League', 'Olympic Football', 'US Women Soccer'],
    officialWebsite: 'https://www.peacocktv.com/sports',
    logo: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=120&q=80',
    activeMatchesCount: 12,
  },
  {
    id: 'paramount',
    name: 'Paramount+',
    country: 'United States',
    flag: '🇺🇸',
    category: 'Streaming Service',
    description: 'Exclusive US streaming rights for UEFA Champions League, Europa League, Serie A, Scottish Premiership, and NWSL.',
    popularLeagues: ['UEFA Champions League', 'Serie A', 'UEFA Europa League', 'NWSL'],
    officialWebsite: 'https://www.paramountplus.com/sports',
    logo: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=120&q=80',
    activeMatchesCount: 18,
  },
  {
    id: 'espnplus',
    name: 'ESPN+',
    country: 'United States',
    flag: '🇺🇸',
    category: 'OTT Platform',
    description: 'Comprehensive US live soccer broadcaster for La Liga, Bundesliga, FA Cup, Carabao Cup, EFL, and Eredivisie.',
    popularLeagues: ['La Liga', 'Bundesliga', 'FA Cup', 'Carabao Cup'],
    officialWebsite: 'https://www.espn.com/espnplus',
    logo: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=120&q=80',
    activeMatchesCount: 25,
  },
  {
    id: 'skysports',
    name: 'Sky Sports',
    country: 'United Kingdom',
    flag: '🇬🇧',
    category: 'Television Network',
    description: 'Premier British sports broadcaster showing 128+ live Premier League matches, EFL, Scottish Premiership, Bundesliga, and WSL.',
    popularLeagues: ['Premier League', 'EFL Championship', 'Bundesliga', 'WSL'],
    officialWebsite: 'https://www.skysports.com/football',
    logo: 'https://images.unsplash.com/photo-1512719991214-e018e4a16352?auto=format&fit=crop&w=120&q=80',
    activeMatchesCount: 15,
  },
  {
    id: 'tntsports',
    name: 'TNT Sports (UK)',
    country: 'United Kingdom',
    flag: '🇬🇧',
    category: 'Television Network',
    description: 'Home of UEFA Champions League, Europa League, Premier League Saturday early kickoffs, Serie A, and Ligue 1 in the UK.',
    popularLeagues: ['UEFA Champions League', 'Premier League', 'Serie A', 'Ligue 1'],
    officialWebsite: 'https://www.tntsports.co.uk/',
    logo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=120&q=80',
    activeMatchesCount: 14,
  },
  {
    id: 'appletv',
    name: 'Apple TV - MLS Season Pass',
    country: 'Worldwide',
    flag: '🌐',
    category: 'Streaming Service',
    description: 'Global exclusive home for every single Major League Soccer (MLS) & Leagues Cup match in 1080p 60fps with zero blackout restrictions.',
    popularLeagues: ['Major League Soccer (MLS)', 'Leagues Cup'],
    officialWebsite: 'https://tv.apple.com/channel/tvs.sbd.7000',
    logo: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=120&q=80',
    activeMatchesCount: 10,
  },
  {
    id: 'fubocanada',
    name: 'FuboTV Canada',
    country: 'Canada',
    flag: '🇨🇦',
    category: 'Streaming Service',
    description: 'Exclusive Canadian streaming destination for all 380 Premier League matches and Serie A fixtures.',
    popularLeagues: ['Premier League', 'Serie A', 'Coppa Italia'],
    officialWebsite: 'https://www.fubo.tv/lp/premierleague/',
    logo: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=120&q=80',
    activeMatchesCount: 11,
  },
  {
    id: 'beinsports',
    name: 'beIN Sports',
    country: 'Middle East & International',
    flag: '🌍',
    category: 'Television Network',
    description: 'Leading global broadcaster across MENA, France, Southeast Asia, and Australia for UCL, Premier League, La Liga, and World Cup.',
    popularLeagues: ['UEFA Champions League', 'Premier League', 'Ligue 1', 'Copa America'],
    officialWebsite: 'https://www.beinsports.com/',
    logo: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=120&q=80',
    activeMatchesCount: 30,
  },
];

export const MOCK_TV_RIGHTS_NEWS: TvRightsNews[] = [
  {
    id: 'news-1',
    title: 'LiveSoccerTV Update: Premier League Global TV Rights Expanded to 2028',
    date: 'July 28, 2026',
    source: 'Live Soccer TV News Desk',
    snippet: 'Universal global broadcast partnerships announced across NBC Sports Peacock (USA), Sky Sports (UK), and FuboTV (Canada) with multi-view camera feeds.',
    category: 'Broadcast Rights',
    imageUrl: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'news-2',
    title: 'Paramount+ and CBS Extend UEFA Champions League Rights Package',
    date: 'July 26, 2026',
    source: 'Live Soccer TV Broadcast Directory',
    snippet: 'CBS Sports Golazo Network and Paramount+ will remain the official destination for all 189 UEFA Champions League matches per season in the USA.',
    category: 'Streaming Deals',
    imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'news-3',
    title: 'Where to Watch El Clásico: Complete Global TV & Live Stream Listings',
    date: 'July 29, 2026',
    source: 'LiveSoccerTV Guide',
    snippet: 'Check full kickoff times and official channels for Real Madrid vs Barcelona across 180 countries including ESPN+, Movistar+, and 360TV.',
    category: 'Match Viewing Guide',
    imageUrl: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=600&q=80',
  },
];
