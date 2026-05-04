"use client";

import { useState } from "react";

export function MicButton() {
  const [active, setActive] = useState(false);
  return (
    <button
      onClick={() => setActive((v) => !v)}
      className="group relative grid h-40 w-40 place-items-center rounded-full bg-cream text-jungle shadow-2xl shadow-black/20 transition hover:scale-[1.03]"
      aria-label="Tap to talk"
    >
      <span
        className={`absolute inset-0 rounded-full ${
          active ? "animate-ping bg-gold/40" : ""
        }`}
      />
      <span
        className={`absolute -inset-3 rounded-full border-2 ${
          active ? "border-gold" : "border-cream/30"
        }`}
      />
      <svg viewBox="0 0 24 24" className="h-12 w-12 fill-current">
        <path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z" />
      </svg>
      <span className="absolute -bottom-8 text-sm font-medium uppercase tracking-widest text-cream/80">
        {active ? "Listening…" : "Tap to talk"}
      </span>
    </button>
  );
}
