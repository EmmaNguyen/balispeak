export const runtime = "nodejs";
export const maxDuration = 30;

export async function POST(req: Request) {
  const apiKey = process.env.VALSEA_API_KEY;
  if (!apiKey) {
    return Response.json(
      {
        error: "missing_key",
        message:
          "Set VALSEA_API_KEY in .env.local and restart the dev server.",
      },
      { status: 500 },
    );
  }

  const incoming = await req.formData();
  const file = incoming.get("file");
  if (!(file instanceof Blob)) {
    return Response.json(
      { error: "no_file", message: "No audio uploaded" },
      { status: 400 },
    );
  }

  const filename =
    (file instanceof File && file.name) ||
    (file.type.includes("mp4") ? "audio.mp4" : "audio.webm");

  const upstream = new FormData();
  upstream.append("file", file, filename);
  upstream.append("model", "valsea-transcribe");
  upstream.append("language", "english");
  upstream.append("response_format", "verbose_json");

  const res = await fetch("https://api.valsea.ai/v1/audio/transcriptions", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}` },
    body: upstream,
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    return Response.json(
      {
        error: "valsea_failed",
        status: res.status,
        body: body.slice(0, 500),
      },
      { status: 502 },
    );
  }

  const data = (await res.json()) as { text?: string };
  return Response.json({ text: (data.text ?? "").trim() });
}
