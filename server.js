import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function createGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.post("/api/questions/generate", async (req, res) => {
    const body = req.body ?? {};
    const stage = typeof body.stage === "string" ? body.stage.trim() : "";
    const classOrCourse =
      typeof body.classOrCourse === "string" ? body.classOrCourse.trim() : "";
    const stream = typeof body.stream === "string" ? body.stream.trim() : "";
    const focusTopic =
      typeof body.focusTopic === "string" ? body.focusTopic.trim().slice(0, 120) : "";
    const count = Math.min(Math.max(Number(body.count) || 12, 6), 18);

    if (!stage || !classOrCourse) {
      res.status(400).json({
        error: "Please select an education stage and class or course.",
      });
      return;
    }

    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          "Gemini API key is not configured. Check Settings > Secrets to set GEMINI_API_KEY, or play immediately with the built-in Lore Bank.",
      });
      return;
    }

    const levelDescription = stream
      ? `${stage} — ${classOrCourse} (${stream} Stream)`
      : `${stage} — ${classOrCourse}`;

    const topicInstruction = focusTopic
      ? `Focus heavily on this chapter or topic: "${focusTopic}".`
      : "Cover a balanced mix of core subjects from this syllabus.";

    const systemInstruction = `You are an expert curriculum designer for "Labyrinth of Lore", a 3D ancient city treasure hunt and educational quiz adventure.
Generate exactly ${count} multiple-choice questions tailored precisely to: ${levelDescription}.
${topicInstruction}
Rules:
1. Match vocabulary, mathematical rigor, and reading length to the student's level (simple and clear for Classes 1-4; crisp NCERT/CBSE/ICSE core for Classes 5-10; rigorous stream concepts for Classes 11-12; authentic university/professional concepts for UG/Competitive).
2. Every question MUST have exactly 3 concise answer choices and exactly 1 unambiguously correct answer.
3. Keep question prompts under 135 characters and each option under 42 characters so students can read them quickly at treasure shrines.
4. Distribute difficultyTier evenly across 1 (Recall), 2 (Application), and 3 (Analytical).
5. Provide a sharp 1-line explanation (under 110 characters) for the Revision Chest review screen.`;

    try {
      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: `Generate ${count} fresh 3-option quiz questions for ${levelDescription}${focusTopic ? ` focusing on ${focusTopic}` : ""}.`,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                prompt: {
                  type: Type.STRING,
                  description: "Concise quiz question under 135 characters.",
                },
                options: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Exactly 3 short answer choices.",
                },
                correctIndex: {
                  type: Type.INTEGER,
                  description: "Zero-based index (0, 1, or 2) of the correct option.",
                },
                difficultyTier: {
                  type: Type.INTEGER,
                  description: "1 for Recall, 2 for Application, 3 for Speed.",
                },
                subject: {
                  type: Type.STRING,
                  description: "Short subject label such as Math, Physics, Accountancy, or DSA.",
                },
                explanation: {
                  type: Type.STRING,
                  description: "One-line explanation of why the correct answer is right.",
                },
              },
              required: [
                "prompt",
                "options",
                "correctIndex",
                "difficultyTier",
                "subject",
                "explanation",
              ],
            },
          },
        },
      });

      const rawText = (response.text ?? "[]").trim();
      const parsed = JSON.parse(rawText);

      if (!Array.isArray(parsed)) {
        throw new Error("Unexpected response format from AI model.");
      }

      const timestamp = Date.now();
      const sanitized = [];

      for (let i = 0; i < parsed.length; i++) {
        const item = parsed[i];
        if (
          typeof item.prompt !== "string" ||
          !Array.isArray(item.options) ||
          item.options.length < 3
        ) {
          continue;
        }
        const opt0 = String(item.options[0]).trim();
        const opt1 = String(item.options[1]).trim();
        const opt2 = String(item.options[2]).trim();
        if (!opt0 || !opt1 || !opt2) continue;

        const rawIdx = Number(item.correctIndex);
        const correctIndex = rawIdx === 1 ? 1 : rawIdx === 2 ? 2 : 0;

        const rawTier = Number(item.difficultyTier);
        const difficultyTier = rawTier === 2 ? 2 : rawTier === 3 ? 3 : 1;

        sanitized.push({
          id: `ai-${timestamp}-${i}`,
          prompt: item.prompt.trim(),
          options: [opt0, opt1, opt2],
          correctIndex,
          difficultyTier,
          subject:
            typeof item.subject === "string" && item.subject.trim()
              ? item.subject.trim()
              : focusTopic || classOrCourse,
          explanation:
            typeof item.explanation === "string" && item.explanation.trim()
              ? item.explanation.trim()
              : `Correct answer: ${[opt0, opt1, opt2][correctIndex]}.`,
        });
      }

      if (sanitized.length === 0) {
        res.status(502).json({
          error: "Could not parse generated questions. Please try again.",
        });
        return;
      }

      res.json({ questions: sanitized });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to generate AI questions.";
      const status =
        message.includes("403") || message.includes("API_KEY_INVALID")
          ? 403
          : message.includes("429") || message.includes("RESOURCE_EXHAUSTED")
            ? 429
            : 500;
      res.status(status).json({ error: message });
    }
  });

  const distDir = path.resolve(__dirname, "dist");
  const hasBuiltDist = fs.existsSync(path.resolve(distDir, "index.html"));
  const serveProductionBuild =
    process.env.NODE_ENV === "production" ||
    (Boolean(process.env.RENDER) && hasBuiltDist);

  if (!serveProductionBuild) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.resolve(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Labyrinth of Lore server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
