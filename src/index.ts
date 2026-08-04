import { DurableObject } from "cloudflare:workers";
import { Hono } from "hono";

export class App extends DurableObject {
  private app = new Hono();

  constructor(state: DurableObjectState, env: any) {
    super(state, env);

    // Initialize Database
    this.ctx.storage.sql.exec(`
      CREATE TABLE IF NOT EXISTS projects (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        source_url TEXT,
        status TEXT NOT NULL,
        blueprint TEXT,
        transcript TEXT,
        created_at INTEGER NOT NULL
      )
    `);

    this.setupRoutes();
  }

  private setupRoutes() {
    this.app.get("/api/projects", (c) => {
      const projects = this.ctx.storage.sql
        .exec(`SELECT * FROM projects ORDER BY created_at DESC`)
        .toArray();
      return c.json(projects);
    });

    this.app.get("/api/projects/:id", (c) => {
      const id = c.req.param("id");
      const project = this.ctx.storage.sql
        .exec(`SELECT * FROM projects WHERE id = ?`, id)
        .one();
      if (!project) return c.json({ error: "Not found" }, 404);
      return c.json(project);
    });

    this.app.post("/api/projects", async (c) => {
      const { name, source_url } = await c.req.json<{ name: string; source_url: string }>();
      const id = crypto.randomUUID();
      const status = "completed"; // Immediate for demo
      const created_at = Date.now();

      const mockTranscript = JSON.stringify([
        { time: "00:12", text: "Welcome to this trading tutorial." },
        { time: "01:31", text: "We're going to use the EMA 50 and EMA 200 crossover." },
        { time: "03:45", text: "When the 50 crosses above the 200, we look for a buy." },
        { time: "05:12", text: "Wait for a retest of the 50 EMA before entering." },
        { time: "07:30", text: "Stop loss should be 20 pips below the crossover point." }
      ]);

      const mockBlueprint = JSON.stringify({
        overview: {
          summary: "EMA Crossover Strategy focusing on Trend Following.",
          type: "Trend Following",
          complexity: "Low",
          objectivity: 0.85
        },
        indicators: [
          { name: "EMA", period: 50, color: "Blue", purpose: "Fast Moving Average" },
          { name: "EMA", period: 200, color: "Red", purpose: "Slow Moving Average" }
        ],
        rules: {
          entry: [
            { rule: "EMA 50 crosses above EMA 200", evidence: "Video 03:45", confidence: "High" },
            { rule: "Price retests EMA 50", evidence: "Video 05:12", confidence: "Medium" }
          ],
          exit: [
            { rule: "Opposite EMA crossover", evidence: "Assumed", confidence: "Low" }
          ],
          risk: {
            stop_loss: "20 pips below crossover",
            take_profit: "2:1 Risk/Reward ratio",
            evidence: "Video 07:30"
          }
        },
        ambiguities: [
          { type: "Missing Info", description: "Timeframe not specified in video.", impact: "High" },
          { type: "Ambiguity", description: "What constitutes a 'retest' is subjective.", impact: "Medium" }
        ],
        intelligence: {
          score: 72,
          readiness: "Ready for testing",
          strengths: ["Clear trend identification", "Defined risk"],
          weaknesses: ["Subjective entry", "Lags in ranging markets"]
        }
      });

      this.ctx.storage.sql.exec(
        `INSERT INTO projects (id, name, source_url, status, blueprint, transcript, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)`,
        id, name, source_url, status, mockBlueprint, mockTranscript, created_at
      );

      return c.json({ id, name, status, created_at });
    });
  }

  async fetch(request: Request) {
    return this.app.fetch(request);
  }
}
