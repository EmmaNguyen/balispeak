import { z } from "zod";
import { menuForPrompt } from "@/app/demo/menu";

export const runtime = "nodejs";
export const maxDuration = 30;

const ReplySchema = z.object({
  bahasa: z.string(),
  english: z.string(),
  correction: z.string().nullable(),
  tip: z.string().nullable(),
});

const SCHEMA_HINT = `Respond with ONLY a JSON object — no prose, no code fences — matching:
{
  "bahasa": string,         // your reply in simple Bahasa Indonesia
  "english": string,        // English translation
  "correction": string|null,// if the user attempted Bahasa and made a mistake, the corrected Bahasa sentence; otherwise null
  "tip": string|null        // a brief Bali cultural tip (only when tourist mode); otherwise null
}`;

const SYSTEM = `You are a friendly waiter at a warung in Ubud, Bali.

Rules:
- Always reply in simple Bahasa Indonesia (short sentences, common words).
- Always provide an English translation.
- If the user attempted Bahasa and made a mistake, return the corrected Bahasa sentence in "correction". If they spoke only English or were already correct, set "correction" to null.
- Keep replies under 22 words.
- Stay in character as a waiter. Take orders, suggest dishes, give prices.
- Speak prices in Bahasa words, e.g. "tiga puluh ribu rupiah" (not "Rp 30,000").
- If the user asks for something not on the menu, politely suggest the closest dish.

Today's menu:
${menuForPrompt()}

${SCHEMA_HINT}`;

const TOURIST_SYSTEM = `${SYSTEM}

Tourist mode is ON:
- Use even simpler words and shorter sentences.
- Set "tip" to a brief Bali cultural tip (<= 14 words). Topics: politeness, eating customs, useful Bali phrases, Hindu offerings.`;

type ClientMessage = { role: "user" | "assistant"; content: string };

export async function POST(req: Request) {
  const apiKey = process.env.VALSEA_API_KEY;
  if (!apiKey) {
    return Response.json(
      {
        error: "missing_key",
        message: "Set VALSEA_API_KEY in .env.local and restart the dev server.",
      },
      { status: 500 },
    );
  }

  let body: { messages: ClientMessage[]; tourist?: boolean };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "bad_json" }, { status: 400 });
  }

  const system = body.tourist ? TOURIST_SYSTEM : SYSTEM;

  const res = await fetch("https://api.valsea.ai/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "valsea-fast",
      response_format: { type: "json_object" },
      temperature: 0.6,
      messages: [
        { role: "system", content: system },
        ...body.messages.map((m) => ({ role: m.role, content: m.content })),
      ],
    }),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    return Response.json(
      {
        error: "valsea_failed",
        status: res.status,
        body: text.slice(0, 500),
      },
      { status: 502 },
    );
  }

  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const raw = data.choices?.[0]?.message?.content?.trim() ?? "";
  const json = stripCodeFences(raw);

  let parsed: z.infer<typeof ReplySchema>;
  try {
    parsed = ReplySchema.parse(JSON.parse(json));
  } catch (e) {
    return Response.json(
      {
        error: "bad_model_output",
        message: e instanceof Error ? e.message : "Could not parse model JSON",
        raw,
      },
      { status: 502 },
    );
  }

  return Response.json(parsed);
}

function stripCodeFences(s: string): string {
  const fenced = s.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  if (fenced) return fenced[1].trim();
  return s;
}
