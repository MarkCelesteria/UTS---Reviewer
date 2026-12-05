import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI, Type } from '@google/genai';

const app = express();
app.use(express.json({ limit: '1mb' }));

const PORT = Number(process.env.PORT) || 3000;

interface CatalogCandidate {
  id: string;
  title: string;
  subtitle: string;
  snippet: string;
}

app.post('/api/search/semantic', async (req, res) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    res.status(503).json({
      error:
        'GEMINI_API_KEY is not configured in Settings > Secrets. Standard word and phrase search remains active.'
    });
    return;
  }

  const query = typeof req.body?.query === 'string' ? req.body.query.trim() : '';
  const candidates: CatalogCandidate[] = Array.isArray(req.body?.candidates)
    ? req.body.candidates
    : [];

  if (!query) {
    res.status(400).json({ error: 'Search query cannot be empty.' });
    return;
  }
  if (candidates.length === 0) {
    res.json({ matches: [] });
    return;
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });

    const compactCatalog = candidates.slice(0, 120).map((c) => ({
      id: c.id,
      title: c.title,
      subtitle: c.subtitle,
      snippet: c.snippet.slice(0, 220)
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: [
        `Student search query: "${query}"`,
        `Course catalog JSON:\n${JSON.stringify(compactCatalog)}`
      ].join('\n\n'),
      config: {
        systemInstruction:
          'You are a concise study-guide search assistant for the college course "Understanding the Self" (Modules 2.4 Political Self, 2.5 Digital Self, 3.1 Learning & Memory, 3.2 Setting Goals, 3.3.1 Emotions, 3.3.2 EI & Regulation, 3.3.3 Stress Management). Return up to 8 catalog IDs whose concepts are semantically similar or relevant to the student query (including everyday phrasing, synonyms, or symptoms), ordered best first, with a short 1-sentence reason for each.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            matches: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  reason: { type: Type.STRING }
                },
                required: ['id', 'reason']
              }
            }
          },
          required: ['matches']
        }
      }
    });

    const raw = (response.text ?? '{"matches":[]}').trim();
    const parsed = JSON.parse(raw) as { matches?: { id: string; reason: string }[] };
    res.json({ matches: Array.isArray(parsed.matches) ? parsed.matches : [] });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'AI similarity search failed.';
    res.status(502).json({ error: message });
  }
});


async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  } else {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SelfCraft server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
