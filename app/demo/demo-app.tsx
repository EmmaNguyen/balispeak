"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MENU, formatRupiah, type MenuItem } from "./menu";

type Reply = {
  bahasa: string;
  english: string;
  correction: string | null;
  tip: string | null;
};

type Turn =
  | { who: "user"; text: string; lang: "en" | "id" | "mixed" }
  | { who: "ai"; reply: Reply };

const QUICK_PHRASES = [
  { bahasa: "Halo", english: "Hello" },
  { bahasa: "Berapa harganya?", english: "How much?" },
  { bahasa: "Saya mau ini", english: "I want this" },
  { bahasa: "Terima kasih", english: "Thank you" },
  { bahasa: "Tidak pedas", english: "Not spicy" },
];

export function DemoApp() {
  const [turns, setTurns] = useState<Turn[]>([
    {
      who: "ai",
      reply: {
        bahasa: "Selamat datang! Mau pesan apa?",
        english: "Welcome! What would you like to order?",
        correction: null,
        tip: null,
      },
    },
  ]);
  const [tourist, setTourist] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [thinking, setThinking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [supportsSTT, setSupportsSTT] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  const speak = useSpeak();
  const { listening, transcribing, start, stop, supported } = useDictation(
    (text) => {
      if (text.trim()) sendMessage(text);
    },
    (msg) => setError(msg),
  );

  useEffect(() => {
    setSupportsSTT(supported);
  }, [supported]);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [turns, thinking]);

  // Speak the latest AI reply
  const lastSpokenRef = useRef<string>("");
  useEffect(() => {
    const last = turns[turns.length - 1];
    if (last && last.who === "ai" && last.reply.bahasa !== lastSpokenRef.current) {
      lastSpokenRef.current = last.reply.bahasa;
      speak(last.reply.bahasa, tourist ? 0.78 : 0.95);
    }
  }, [turns, tourist, speak]);

  const sendMessage = useCallback(
    async (text: string) => {
      setError(null);
      const next: Turn[] = [
        ...turns,
        { who: "user", text, lang: detectLang(text) },
      ];
      setTurns(next);
      setThinking(true);
      try {
        const messages = next
          .map((t) =>
            t.who === "user"
              ? { role: "user" as const, content: t.text }
              : { role: "assistant" as const, content: t.reply.bahasa },
          )
          .slice(-12);

        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ messages, tourist }),
        });
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          throw new Error(body.message || `HTTP ${res.status}`);
        }
        const reply: Reply = await res.json();
        setTurns((prev) => [...prev, { who: "ai", reply }]);
      } catch (e) {
        const message = e instanceof Error ? e.message : "Request failed";
        setError(message);
      } finally {
        setThinking(false);
      }
    },
    [turns, tourist],
  );

  const orderItem = useCallback(
    (item: MenuItem) => {
      setMenuOpen(false);
      sendMessage(`Saya mau pesan ${item.bahasa.toLowerCase()}.`);
    },
    [sendMessage],
  );

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Header
        tourist={tourist}
        setTourist={setTourist}
        onOpenMenu={() => setMenuOpen(true)}
      />
      {menuOpen && (
        <MenuSheet
          onClose={() => setMenuOpen(false)}
          onOrder={orderItem}
          onSpeak={(t) => speak(t, tourist ? 0.78 : 0.95)}
        />
      )}

      <main className="mx-auto flex max-w-3xl flex-col gap-4 px-4 pb-40 pt-6 md:px-6">
        {!supportsSTT && (
          <Banner tone="warn">
            Your browser doesn’t support audio recording. Use a recent Chrome,
            Safari, or Firefox — or type into the input below.
          </Banner>
        )}
        {error && (
          <Banner tone="error">
            <strong className="font-semibold">Something went wrong.</strong>{" "}
            {error}
            <div className="mt-1 text-xs opacity-80">
              Hint: make sure <code>VALSEA_API_KEY</code> is set in{" "}
              <code>.env.local</code> and the dev server has been restarted.
            </div>
          </Banner>
        )}

        <div
          ref={scrollRef}
          className="h-[58vh] overflow-y-auto rounded-3xl border border-ink/10 bg-sand/40 p-5"
        >
          <div className="space-y-4">
            {turns.map((t, i) => (
              <ChatBubble key={i} turn={t} onReplay={(text) => speak(text, tourist ? 0.78 : 0.95)} />
            ))}
            {thinking && <Typing />}
          </div>
        </div>

        <Composer
          onSend={sendMessage}
          quickPhrases={QUICK_PHRASES}
          listening={listening}
          transcribing={transcribing}
          startListening={start}
          stopListening={stop}
          canDictate={supportsSTT}
          onSpeak={(t) => speak(t, tourist ? 0.78 : 0.95)}
        />
      </main>
    </div>
  );
}

function Header({
  tourist,
  setTourist,
  onOpenMenu,
}: {
  tourist: boolean;
  setTourist: (v: boolean) => void;
  onOpenMenu: () => void;
}) {
  return (
    <header className="sticky top-0 z-10 border-b border-ink/10 bg-cream/85 backdrop-blur">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3 md:px-6">
        <a href="/" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-clay text-cream">
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
              <path d="M12 2c2 4 4 6 8 8-4 2-6 4-8 8-2-4-4-6-8-8 4-2 6-4 8-8z" />
            </svg>
          </span>
          <div className="leading-tight">
            <div className="font-display text-base font-semibold">Warung Ubud</div>
            <div className="text-[11px] uppercase tracking-widest text-ink/50">
              BaliSpeak demo
            </div>
          </div>
        </a>
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenMenu}
            className="flex items-center gap-2 rounded-full border border-ink/20 bg-cream px-3 py-1.5 text-xs font-medium text-ink/80 transition hover:border-clay/50 hover:text-ink"
          >
            <span>📋</span> Menu
          </button>
          <button
            onClick={() => setTourist(!tourist)}
            className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
              tourist
                ? "border-jungle bg-jungle text-cream"
                : "border-ink/20 text-ink/70 hover:border-ink/40"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                tourist ? "bg-gold" : "bg-ink/30"
              }`}
            />
            Tourist mode
          </button>
        </div>
      </div>
    </header>
  );
}

function MenuSheet({
  onClose,
  onOrder,
  onSpeak,
}: {
  onClose: () => void;
  onOrder: (item: MenuItem) => void;
  onSpeak: (text: string) => void;
}) {
  const groups = [
    { key: "main" as const, label: "Mains" },
    { key: "snack" as const, label: "Snacks" },
    { key: "drink" as const, label: "Drinks" },
  ];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center">
      <div
        className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative max-h-[88vh] w-full max-w-2xl overflow-hidden rounded-t-[28px] bg-cream shadow-2xl md:max-h-[80vh] md:rounded-[28px]">
        <div className="flex items-center justify-between border-b border-ink/10 px-6 py-4">
          <div>
            <div className="font-display text-xl font-semibold">Menu hari ini</div>
            <div className="text-xs uppercase tracking-widest text-ink/50">
              Today’s menu · Tap to order
            </div>
          </div>
          <button
            onClick={onClose}
            className="grid h-9 w-9 place-items-center rounded-full border border-ink/15 text-ink/70 hover:border-ink/40"
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        <div className="max-h-[calc(88vh-72px)] overflow-y-auto px-6 py-5 md:max-h-[calc(80vh-72px)]">
          {groups.map((g) => (
            <div key={g.key} className="mb-6 last:mb-0">
              <div className="mb-3 flex items-baseline justify-between">
                <h3 className="font-display text-lg font-semibold tracking-tight">
                  {g.label}
                </h3>
                <span className="text-[10px] uppercase tracking-widest text-ink/40">
                  {MENU.filter((m) => m.category === g.key).length} items
                </span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {MENU.filter((m) => m.category === g.key).map((m) => (
                  <div
                    key={m.id}
                    className="group flex gap-3 rounded-2xl border border-ink/10 bg-sand/40 p-4 transition hover:border-clay/40 hover:bg-cream"
                  >
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-cream text-2xl">
                      {m.emoji}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline justify-between gap-2">
                        <div className="min-w-0">
                          <div className="truncate font-display text-base font-semibold">
                            {m.bahasa}
                          </div>
                          <div className="truncate text-xs text-ink/55">
                            {m.english}
                          </div>
                        </div>
                        <div className="shrink-0 font-display text-sm font-semibold text-clay">
                          {formatRupiah(m.price)}
                        </div>
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs text-ink/60">
                        {m.description}
                      </p>
                      <div className="mt-2 flex gap-2">
                        <button
                          onClick={() => onOrder(m)}
                          className="rounded-full bg-clay px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-cream transition hover:bg-terra"
                        >
                          Order
                        </button>
                        <button
                          onClick={() => onSpeak(m.bahasa)}
                          className="grid h-7 w-7 place-items-center rounded-full bg-cream text-clay ring-1 ring-clay/30 hover:bg-clay hover:text-cream"
                          aria-label="Hear pronunciation"
                          title="Hear it"
                        >
                          <svg
                            viewBox="0 0 24 24"
                            className="h-3 w-3 fill-current"
                          >
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ChatBubble({
  turn,
  onReplay,
}: {
  turn: Turn;
  onReplay: (text: string) => void;
}) {
  if (turn.who === "user") {
    return (
      <div className="flex justify-end">
        <div className="max-w-[80%] rounded-2xl rounded-br-md bg-clay px-4 py-3 text-sm leading-relaxed text-cream">
          {turn.text}
          {turn.lang === "id" && (
            <span className="ml-2 inline-block rounded-full bg-cream/20 px-1.5 py-0.5 text-[10px] uppercase tracking-widest">
              ID
            </span>
          )}
        </div>
      </div>
    );
  }
  const r = turn.reply;
  return (
    <div className="flex justify-start">
      <div className="max-w-[88%] rounded-2xl rounded-bl-md border border-ink/10 bg-cream px-4 py-3 text-sm leading-relaxed">
        <div className="flex items-start justify-between gap-3">
          <div className="font-display text-base font-semibold text-ink">
            {r.bahasa}
          </div>
          <button
            onClick={() => onReplay(r.bahasa)}
            className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-clay/10 text-clay transition hover:bg-clay hover:text-cream"
            aria-label="Replay"
            title="Replay"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        </div>
        <div className="mt-1 text-ink/60">→ {r.english}</div>
        {r.correction && (
          <div className="mt-3 rounded-xl bg-gold/15 px-3 py-2 text-[12px] text-[#7a5a14]">
            <div className="font-semibold uppercase tracking-widest text-[10px] text-[#8a6817]">
              Correction
            </div>
            <div className="mt-0.5 font-display text-sm text-ink">
              {r.correction}
            </div>
          </div>
        )}
        {r.tip && (
          <div className="mt-2 rounded-xl bg-jungle/10 px-3 py-2 text-[12px] text-jungle">
            <span className="font-semibold">💡 Tip:</span> {r.tip}
          </div>
        )}
      </div>
    </div>
  );
}

function Typing() {
  return (
    <div className="flex justify-start">
      <div className="rounded-2xl rounded-bl-md border border-ink/10 bg-cream px-4 py-3 text-sm">
        <span className="inline-flex gap-1">
          <Dot delay={0} />
          <Dot delay={0.15} />
          <Dot delay={0.3} />
        </span>
      </div>
    </div>
  );
}

function Dot({ delay }: { delay: number }) {
  return (
    <span
      className="inline-block h-1.5 w-1.5 rounded-full bg-ink/40"
      style={{ animation: `pulse 1.1s ease-in-out ${delay}s infinite` }}
    >
      <style>{`@keyframes pulse {0%,100%{opacity:0.3;transform:translateY(0)}50%{opacity:1;transform:translateY(-2px)}}`}</style>
    </span>
  );
}

function Banner({
  tone,
  children,
}: {
  tone: "warn" | "error";
  children: React.ReactNode;
}) {
  const styles =
    tone === "warn"
      ? "border-gold/40 bg-gold/10 text-[#7a5a14]"
      : "border-terra/30 bg-terra/10 text-terra";
  return (
    <div className={`rounded-2xl border px-4 py-3 text-sm ${styles}`}>
      {children}
    </div>
  );
}

function Composer({
  onSend,
  quickPhrases,
  listening,
  transcribing,
  startListening,
  stopListening,
  canDictate,
  onSpeak,
}: {
  onSend: (text: string) => void;
  quickPhrases: { bahasa: string; english: string }[];
  listening: boolean;
  transcribing: boolean;
  startListening: () => void;
  stopListening: () => void;
  canDictate: boolean;
  onSpeak: (text: string) => void;
}) {
  const [text, setText] = useState("");

  return (
    <div className="fixed inset-x-0 bottom-0 border-t border-ink/10 bg-cream/95 backdrop-blur">
      <div className="mx-auto max-w-3xl px-4 pb-5 pt-3 md:px-6">
        <div className="mb-3 flex flex-wrap gap-2">
          {quickPhrases.map((p) => (
            <button
              key={p.bahasa}
              onClick={() => onSpeak(p.bahasa)}
              onDoubleClick={() => onSend(p.bahasa)}
              className="group inline-flex items-center gap-2 rounded-full border border-ink/15 bg-cream px-3 py-1.5 text-xs transition hover:border-clay/50"
              title="Click: hear · Double-click: send"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-3 w-3 fill-current text-clay"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
              <span className="font-display font-semibold">{p.bahasa}</span>
              <span className="text-ink/50">{p.english}</span>
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (text.trim()) {
              onSend(text.trim());
              setText("");
            }
          }}
          className="flex items-center gap-3 rounded-full border border-ink/15 bg-cream px-2 py-2 shadow-sm"
        >
          <button
            type="button"
            disabled={!canDictate || transcribing}
            onMouseDown={startListening}
            onMouseUp={stopListening}
            onMouseLeave={() => listening && stopListening()}
            onTouchStart={(e) => {
              e.preventDefault();
              startListening();
            }}
            onTouchEnd={(e) => {
              e.preventDefault();
              stopListening();
            }}
            className={`grid h-11 w-11 shrink-0 place-items-center rounded-full transition disabled:opacity-40 ${
              listening
                ? "bg-terra text-cream shadow-lg shadow-terra/40"
                : transcribing
                  ? "bg-jungle text-cream"
                  : "bg-clay text-cream hover:bg-terra"
            }`}
            aria-label={
              listening
                ? "Listening"
                : transcribing
                  ? "Transcribing"
                  : "Hold to talk"
            }
            title="Hold to talk"
          >
            {transcribing ? (
              <span className="block h-4 w-4 animate-spin rounded-full border-2 border-cream/30 border-t-cream" />
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                <path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z" />
              </svg>
            )}
          </button>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={
              listening
                ? "Listening…"
                : transcribing
                  ? "Transcribing with Valsea…"
                  : "Hold mic to talk, or type"
            }
            className="flex-1 bg-transparent px-2 text-sm outline-none placeholder:text-ink/40"
          />
          <button
            type="submit"
            disabled={!text.trim()}
            className="rounded-full bg-jungle px-4 py-2 text-xs font-semibold uppercase tracking-widest text-cream transition disabled:opacity-30 hover:bg-moss"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────
// Recording → Valsea STT (server route /api/transcribe)
// ──────────────────────────────────────────────

function useDictation(
  onResult: (text: string) => void,
  onError: (msg: string) => void,
) {
  const [listening, setListening] = useState(false);
  const [transcribing, setTranscribing] = useState(false);
  const recRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);

  const supported = useMemo(() => {
    if (typeof window === "undefined") return false;
    return (
      typeof MediaRecorder !== "undefined" &&
      !!navigator.mediaDevices?.getUserMedia
    );
  }, []);

  const start = useCallback(async () => {
    if (!supported || listening || transcribing) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const mime = pickMime();
      const rec = mime
        ? new MediaRecorder(stream, { mimeType: mime })
        : new MediaRecorder(stream);
      chunksRef.current = [];
      rec.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      rec.onstop = async () => {
        streamRef.current?.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
        const type = chunksRef.current[0]?.type || mime || "audio/webm";
        const blob = new Blob(chunksRef.current, { type });
        if (blob.size < 1000) return; // ignore accidental taps
        setTranscribing(true);
        try {
          const fd = new FormData();
          const ext = type.includes("mp4") ? "mp4" : "webm";
          fd.append("file", blob, `audio.${ext}`);
          const res = await fetch("/api/transcribe", {
            method: "POST",
            body: fd,
          });
          const data = (await res.json().catch(() => ({}))) as {
            text?: string;
            message?: string;
            body?: string;
          };
          if (!res.ok) {
            throw new Error(data.message || data.body || `HTTP ${res.status}`);
          }
          if (data.text) onResult(data.text);
        } catch (e) {
          onError(e instanceof Error ? e.message : "Transcription failed");
        } finally {
          setTranscribing(false);
        }
      };
      rec.start();
      recRef.current = rec;
      setListening(true);
    } catch (e) {
      onError(
        e instanceof Error
          ? e.message
          : "Microphone access denied or unavailable",
      );
      setListening(false);
    }
  }, [supported, listening, transcribing, onResult, onError]);

  const stop = useCallback(() => {
    const rec = recRef.current;
    if (rec && rec.state !== "inactive") rec.stop();
    recRef.current = null;
    setListening(false);
  }, []);

  return { listening, transcribing, start, stop, supported };
}

function pickMime(): string | undefined {
  if (typeof MediaRecorder === "undefined") return undefined;
  const candidates = [
    "audio/webm;codecs=opus",
    "audio/webm",
    "audio/mp4",
    "audio/mpeg",
  ];
  return candidates.find((c) => MediaRecorder.isTypeSupported(c));
}

// ──────────────────────────────────────────────
// Browser TTS (SpeechSynthesis) — find an id-ID voice
// ──────────────────────────────────────────────

function useSpeak() {
  const voiceRef = useRef<SpeechSynthesisVoice | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const pick = () => {
      const voices = window.speechSynthesis.getVoices();
      voiceRef.current =
        voices.find((v) => v.lang === "id-ID") ||
        voices.find((v) => v.lang.startsWith("id")) ||
        voices.find((v) => v.lang.startsWith("en")) ||
        voices[0] ||
        null;
    };
    pick();
    window.speechSynthesis.onvoiceschanged = pick;
  }, []);

  return useCallback((text: string, rate = 0.92) => {
    if (typeof window === "undefined") return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    if (voiceRef.current) u.voice = voiceRef.current;
    u.lang = voiceRef.current?.lang || "id-ID";
    u.rate = rate;
    u.pitch = 1;
    window.speechSynthesis.speak(u);
  }, []);
}

function detectLang(text: string): "en" | "id" | "mixed" {
  const idMarkers = /\b(saya|mau|nasi|terima|kasih|halo|berapa|harganya|ini|itu|tidak|pedas|enak|selamat|datang|pesan|goreng|sate|ayam|teh|es|kopi)\b/i;
  const enMarkers = /\b(I|you|the|want|please|how|much|hello|thank|fried|rice|spicy)\b/;
  const id = idMarkers.test(text);
  const en = enMarkers.test(text);
  if (id && en) return "mixed";
  if (id) return "id";
  return "en";
}
