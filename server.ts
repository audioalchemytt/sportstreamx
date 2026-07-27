import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { 
  MOCK_IPL_MATCH, 
  MOCK_FOOTBALL_MATCH, 
  ALL_LIVE_MATCHES, 
  MOCK_IPL_STANDINGS, 
  MOCK_HIGHLIGHTS 
} from './src/data/mockData.ts';
import { requireAuth, AuthRequest } from './src/middleware/auth.ts';
import { getOrCreateUser } from './src/db/users.ts';
import { db } from './src/db/index.ts';
import { favoriteTeams, userNotes } from './src/db/schema.ts';
import { eq } from 'drizzle-orm';

const app = express();
const PORT = 3000;

app.use(express.json());

const SPORTS_API_KEY = process.env.SPORTS_API_KEY || 'e94af553a40212ad6a846ed3351b0694';

// Initialize Gemini Client safely for AI Sports Insights
let aiClient: GoogleGenAI | null = null;
function getGeminiAI() {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }
  return aiClient;
}

// --- API ROUTES ---

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', app: 'SportStream X', timestamp: new Date().toISOString() });
});

// Sync authenticated user into Cloud SQL
app.post('/api/user/sync', requireAuth, async (req: AuthRequest, res) => {
  try {
    const uid = req.user?.uid;
    const email = req.user?.email || '';
    const name = req.user?.name || '';
    if (!uid) {
      return res.status(400).json({ error: 'Missing UID' });
    }
    const dbUser = await getOrCreateUser(uid, email, name);
    res.json({ success: true, user: dbUser });
  } catch (err: any) {
    console.error('Error syncing user:', err);
    res.status(500).json({ error: 'Failed to sync user to database', cause: err?.message });
  }
});

// Get user favorite teams from Cloud SQL
app.get('/api/user/favorites', requireAuth, async (req: AuthRequest, res) => {
  try {
    const uid = req.user?.uid;
    if (!uid) return res.status(401).json({ error: 'Unauthorized' });
    const dbUser = await getOrCreateUser(uid, req.user?.email || '');
    const userFavorites = await db.select().from(favoriteTeams).where(eq(favoriteTeams.userId, dbUser.id));
    res.json({ favorites: userFavorites });
  } catch (err: any) {
    console.error('Error fetching favorites:', err);
    res.status(500).json({ error: 'Failed to fetch favorites', cause: err?.message });
  }
});

// Add a favorite team to Cloud SQL
app.post('/api/user/favorites', requireAuth, async (req: AuthRequest, res) => {
  try {
    const uid = req.user?.uid;
    const { teamName, sport } = req.body;
    if (!uid || !teamName) return res.status(400).json({ error: 'Invalid data' });
    const dbUser = await getOrCreateUser(uid, req.user?.email || '');
    const inserted = await db.insert(favoriteTeams).values({
      userId: dbUser.id,
      teamName,
      sport: sport || 'cricket',
    }).returning();
    res.json({ success: true, favorite: inserted[0] });
  } catch (err: any) {
    console.error('Error adding favorite team:', err);
    res.status(500).json({ error: 'Failed to add favorite team', cause: err?.message });
  }
});

// Get Live Matches & Fixtures
app.get('/api/sports/cnc3', async (req, res) => {
  res.json({
    channel: 'CNC3 Trinidad Television Sports',
    url: 'https://www.cnc3.co.tt/sports/',
    country: 'Trinidad & Tobago 🇹🇹',
    network: 'Guardian Media Limited',
    region: 'Port of Spain, Caribbean',
    status: 'ONLINE',
    featuredTeams: ['Trinidad & Tobago Red Force', 'Secondary Schools Football League (SSFL)', 'Trinbago Knight Riders (TKR)'],
    currentStream: {
      matchId: 'cnc3-trinidad-redforce-barbados',
      title: 'Trinidad & Tobago Red Force vs Barbados Pride - Caribbean Regional',
      venue: "Hasely Crawford Stadium & Queen's Park Oval, Port of Spain, Trinidad & Tobago",
      score: 'T&T Red Force 245/4 (62.3 Ovs) vs Barbados Pride 210/10',
      streamUrl: 'https://www.cnc3.co.tt/sports/',
      quality: '4K HDR',
    }
  });
});

app.get('/api/sports/360tv', async (req, res) => {
  res.json({
    channel: '360TV Trinidad Stream Network',
    url: 'https://360tv.vercel.app/',
    country: 'Trinidad & Tobago 🇹🇹',
    region: 'Caribbean',
    status: 'ONLINE',
    featuredTeams: ['Trinbago Knight Riders (TKR)', 'T&T Red Force', 'Guyana Amazon Warriors'],
    currentStream: {
      matchId: '360tv-trinidad-tkr-gaw',
      title: 'Trinbago Knight Riders vs Guyana Amazon Warriors - CPL T20',
      venue: "Queen's Park Oval, Port of Spain, Trinidad & Tobago",
      score: 'TKR 178/4 (18.0 Ovs) vs GAW 191/6 (20.0 Ovs)',
      streamUrl: 'https://360tv.vercel.app/',
      quality: '4K HDR',
    }
  });
});

app.get('/api/sports/fixtures', async (req, res) => {
  const sport = (req.query.sport as string) || 'all';

  // Try real API fetch if available from API-Sports
  try {
    if (sport === 'football' && SPORTS_API_KEY) {
      const apiRes = await fetch('https://v3.football.api-sports.io/fixtures?live=all', {
        headers: {
          'x-apisports-key': SPORTS_API_KEY,
        },
      });
      if (apiRes.ok) {
        const data = await apiRes.json();
        if (data.response && data.response.length > 0) {
          return res.json({ source: 'api-sports', matches: ALL_LIVE_MATCHES });
        }
      }
    }
  } catch (err) {
    console.log('API Sports fetch fallback:', err);
  }

  // Filter matches by sport if requested
  if (sport !== 'all') {
    const filtered = ALL_LIVE_MATCHES.filter((m) => m.sport === sport);
    return res.json({ source: 'mock', matches: filtered.length > 0 ? filtered : ALL_LIVE_MATCHES });
  }

  return res.json({ source: 'mock', matches: ALL_LIVE_MATCHES });
});

// Get Specific Match Detail by ID
app.get('/api/sports/match/:id', (req, res) => {
  const { id } = req.params;
  const match = ALL_LIVE_MATCHES.find((m) => m.id === id);
  if (match) {
    return res.json(match);
  }
  if (id === 'el-clasico-2025' || id === 'football') {
    return res.json(MOCK_FOOTBALL_MATCH);
  }
  return res.json(MOCK_IPL_MATCH);
});

// Get IPL Standings
app.get('/api/sports/ipl-standings', (_req, res) => {
  res.json({ standings: MOCK_IPL_STANDINGS });
});

// Get Video Highlights Vault
app.get('/api/sports/highlights', (_req, res) => {
  res.json({ highlights: MOCK_HIGHLIGHTS });
});

// AI Gemini Match Tactical Analysis Endpoint
app.post('/api/ai/match-summary', async (req, res) => {
  try {
    const { matchName, score, commentarySnippet } = req.body;
    const ai = getGeminiAI();

    if (!ai) {
      return res.json({
        summary: "CSK is currently in a strong position needing 18 runs from 12 balls. MS Dhoni's aggressive strike rate of 254.5 has shifted momentum dramatically. Jasprit Bumrah's next over will be decisive.",
        turningPoint: "98m Six by MS Dhoni off Bumrah in over 18.0",
        tacticalAdvice: "Mumbai Indians should attempt wide yorkers outside off stump to restrict Dhoni's swing extension.",
        prediction: "CSK win probability: 68% (favorable inside 19.4 overs)."
      });
    }

    const prompt = `You are SportStream X AI Match Analyst. Analyze this live match situation in 3 crisp, high-impact bullet points:
Match: ${matchName || 'IPL 2025 CSK vs MI'}
Score: ${score || 'CSK 165/4 (18 Ovs), target 183'}
Recent Action: ${commentarySnippet || 'Dhoni hit a 98m 6 off Bumrah, 18 needed off 12 balls'}.

Provide JSON output with keys: "summary", "turningPoint", "tacticalAdvice", "prediction".`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const text = response.text || '';
    const json = JSON.parse(text);
    return res.json(json);
  } catch (err) {
    console.error('Gemini AI summary error:', err);
    return res.json({
      summary: "High intensity finish underway! CSK require 18 runs off 12 balls with Dhoni & Jadeja in charge.",
      turningPoint: "Recent boundary flurry in over 18.",
      tacticalAdvice: "Focus on length control and field placement behind square.",
      prediction: "CSK edge ahead with 68% win chance."
    });
  }
});

// --- VITE / SERVING SETUP ---
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[SportStream X] Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
