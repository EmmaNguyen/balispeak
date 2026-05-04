"use client";

import { useEffect, useState } from "react";

type Turn = {
  who: "me" | "ai";
  english?: string;
  bahasa?: string;
  hint?: string;
  correction?: string;
};

const script: Turn[] = [
  { who: "ai", bahasa: "Selamat datang! Mau pesan apa?", hint: "Welcome! What would you like to order?" },
  { who: "me", english: "I want fried rice." },
  {
    who: "ai",
    bahasa: "Saya mau pesan nasi goreng.",
    hint: "I would like to order fried rice.",
    correction: "Try saying it back like this →",
  },
  { who: "me", english: "How much?" },
  { who: "ai", bahasa: "Tiga puluh ribu rupiah.", hint: "Thirty thousand rupiah." },
];

export function ConversationDemo() {
  const [shown, setShown] = useState(1);
  const [listening, setListening] = useState(false);

  useEffect(() => {
    if (shown >= script.length) return;
    const t = setTimeout(() => setShown((n) => n + 1), 1500);
    return () => clearTimeout(t);
  }, [shown]);

  return (
    <div className="relative">
      <div className="absolute -inset-3 rounded-[36px] bg-gradient-to-br from-clay/30 via-gold/20 to-jungle/20 blur-2xl" />
      <div className="relative overflow-hidden rounded-[32px] border border-ink/10 bg-cream shadow-2xl shadow-clay/15">
        <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-jungle text-cream">
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                <path d="M12 2a5 5 0 0 0-5 5v3a5 5 0 0 0 10 0V7a5 5 0 0 0-5-5zm-7 9a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2a5 5 0 0 1-10 0H5z" />
              </svg>
            </div>
            <div>
              <div className="text-sm font-semibold">Warung Ubud</div>
              <div className="text-xs text-ink/50">Friendly waiter · online</div>
            </div>
          </div>
          <span className="rounded-full bg-jungle/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-jungle">
            Live
          </span>
        </div>

        <div className="space-y-4 px-5 py-6">
          {script.slice(0, shown).map((turn, i) => (
            <ChatTurn key={i} turn={turn} />
          ))}
        </div>

        <div className="flex items-center gap-3 border-t border-ink/10 bg-sand/50 px-5 py-4">
          <button
            onClick={() => setListening((v) => !v)}
            className={`grid h-12 w-12 place-items-center rounded-full transition ${
              listening
                ? "bg-terra text-cream shadow-lg shadow-terra/30"
                : "bg-clay text-cream hover:bg-terra"
            }`}
            aria-label="Hold to talk"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
              <path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z" />
            </svg>
          </button>
          <div className="flex-1">
            <div className="text-sm font-medium">
              {listening ? "Listening…" : "Hold to talk"}
            </div>
            <div className="text-xs text-ink/50">
              {listening ? "Say it in English or Bahasa" : "Tap the mic and order something"}
            </div>
          </div>
          {listening && <Waveform />}
        </div>
      </div>
    </div>
  );
}

function ChatTurn({ turn }: { turn: Turn }) {
  const me = turn.who === "me";
  return (
    <div className={`flex ${me ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
          me
            ? "rounded-br-md bg-clay text-cream"
            : "rounded-bl-md border border-ink/10 bg-sand/60 text-ink"
        }`}
      >
        {turn.bahasa && (
          <div className="font-display text-base font-semibold">
            {turn.bahasa}
          </div>
        )}
        {turn.english && <div>{turn.english}</div>}
        {turn.hint && (
          <div className={`mt-1 text-xs ${me ? "text-cream/80" : "text-ink/55"}`}>
            → {turn.hint}
          </div>
        )}
        {turn.correction && (
          <div className="mt-2 rounded-lg bg-gold/15 px-2.5 py-1.5 text-xs font-medium text-[#8a6817]">
            {turn.correction}
          </div>
        )}
      </div>
    </div>
  );
}

function Waveform() {
  return (
    <div className="flex items-end gap-1">
      {[6, 14, 10, 18, 8, 12, 6].map((h, i) => (
        <span
          key={i}
          className="w-1 rounded-full bg-terra"
          style={{
            height: `${h}px`,
            animation: `wave 900ms ease-in-out ${i * 80}ms infinite alternate`,
          }}
        />
      ))}
      <style>{`@keyframes wave {from{transform:scaleY(0.4)}to{transform:scaleY(1.2)}}`}</style>
    </div>
  );
}
