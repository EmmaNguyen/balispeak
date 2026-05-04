import { ConversationDemo } from "./components/conversation-demo";
import { MicButton } from "./components/mic-button";

export default function Page() {
  return (
    <main className="min-h-screen bg-cream text-ink">
      <Nav />
      <Hero />
      <HowItWorks />
      <Features />
      <TouristMode />
      <Phrases />
      <Faq />
      <Cta />
      <Footer />
    </main>
  );
}

function Nav() {
  return (
    <header className="relative z-20">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <a href="#" className="flex items-center gap-2">
          <Logo />
          <span className="font-display text-xl font-semibold tracking-tight">
            BaliSpeak
          </span>
        </a>
        <nav className="hidden items-center gap-8 text-sm text-ink/70 md:flex">
          <a href="#how" className="hover:text-ink">How it works</a>
          <a href="#features" className="hover:text-ink">Features</a>
          <a href="#tourist" className="hover:text-ink">Tourist mode</a>
          <a href="#faq" className="hover:text-ink">FAQ</a>
        </nav>
        <a
          href="/demo"
          className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-cream transition hover:bg-terra"
        >
          Try the demo
        </a>
      </div>
    </header>
  );
}

function Logo() {
  return (
    <span className="grid h-8 w-8 place-items-center rounded-full bg-clay text-cream">
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
        <path d="M12 2c2 4 4 6 8 8-4 2-6 4-8 8-2-4-4-6-8-8 4-2 6-4 8-8z" />
      </svg>
    </span>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <BackgroundShapes />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-6 pb-24 pt-12 md:grid-cols-[1.1fr_1fr] md:pt-20">
        <div className="flex flex-col justify-center">
          <span className="mb-6 inline-flex w-max items-center gap-2 rounded-full border border-clay/30 bg-cream/80 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-clay">
            <span className="h-1.5 w-1.5 rounded-full bg-clay" />
            Hackathon MVP
          </span>
          <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-ink md:text-7xl">
            Order in Bahasa{" "}
            <span className="italic text-clay">before</span>{" "}
            you land in Bali.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink/70 md:text-xl">
            Skip flashcards. Tap the mic, talk to an AI waiter in Ubud, and get
            instant corrections — so the first thing you say at warung isn’t
            “uh… English?”
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="/demo"
              className="group inline-flex items-center gap-2 rounded-full bg-terra px-6 py-3 text-base font-medium text-cream shadow-lg shadow-terra/20 transition hover:bg-clay"
            >
              <span className="grid h-6 w-6 place-items-center rounded-full bg-cream/20">
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
                  <path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z" />
                </svg>
              </span>
              Try the live demo
            </a>
            <a
              href="#how"
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3 text-base font-medium text-ink transition hover:border-ink/40"
            >
              See how it works →
            </a>
          </div>
          <div className="mt-10 flex items-center gap-6 text-sm text-ink/60">
            <Stat label="Avg. session" value="3 min" />
            <span className="h-6 w-px bg-ink/15" />
            <Stat label="Phrases mastered" value="12" />
            <span className="h-6 w-px bg-ink/15" />
            <Stat label="Words shipped" value="lots" />
          </div>
        </div>

        <div className="relative">
          <ConversationDemo />
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-display text-2xl font-semibold text-ink">{value}</div>
      <div className="text-xs uppercase tracking-widest text-ink/50">{label}</div>
    </div>
  );
}

function BackgroundShapes() {
  return (
    <>
      <div className="pointer-events-none absolute -right-32 -top-40 h-[520px] w-[520px] rounded-full bg-gradient-to-br from-clay/30 via-gold/20 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute -left-24 top-40 h-[420px] w-[420px] rounded-full bg-gradient-to-br from-jungle/25 to-transparent blur-3xl" />
      <div className="grain absolute inset-0 opacity-50" aria-hidden />
    </>
  );
}

function HowItWorks() {
  const steps = [
    {
      n: "01",
      title: "Tap the mic",
      body: "Press the big button. Say it in English, broken Bahasa, or anything in between.",
    },
    {
      n: "02",
      title: "Hear it back in Bahasa",
      body: "Our AI waiter replies out loud — slow enough to follow, real enough to learn from.",
    },
    {
      n: "03",
      title: "See your correction",
      body: "Read what you should have said, then say it again. The improvement is instant.",
    },
  ];
  return (
    <section id="how" className="relative border-t border-ink/10 bg-sand/60 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="One loop. That’s it."
          title="The whole product is one beautiful conversation."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div
              key={s.n}
              className="group rounded-3xl border border-ink/10 bg-cream p-8 transition hover:-translate-y-1 hover:border-clay/40 hover:shadow-xl hover:shadow-clay/10"
            >
              <div className="font-display text-sm font-semibold tracking-widest text-clay">
                {s.n}
              </div>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">
                {s.title}
              </h3>
              <p className="mt-3 text-ink/70">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionHeader({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="max-w-3xl">
      <span className="text-xs font-medium uppercase tracking-[0.22em] text-clay">
        {eyebrow}
      </span>
      <h2 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
        {title}
      </h2>
    </div>
  );
}

function Features() {
  return (
    <section id="features" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Three things, done well"
          title="A travel companion, not another Duolingo clone."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          <FeatureCard
            tag="Voice"
            title="Real conversation, not flashcards"
            body="VALL-E-quality speech and instant LLM replies. The mic is the hero — we got out of its way."
            accent="clay"
          />
          <FeatureCard
            tag="Scenario"
            title="One scene. The Bali warung."
            body="Order from a real menu — nasi goreng, sate ayam, babi guling, kelapa muda — from a friendly Ubud waiter."
            accent="jungle"
          />
          <FeatureCard
            tag="Phrases"
            title="Five buttons that save your trip"
            body="Tap-to-play audio for the moments you’ll actually need: hello, how much, this one, thank you."
            accent="gold"
          />
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  tag,
  title,
  body,
  accent,
}: {
  tag: string;
  title: string;
  body: string;
  accent: "clay" | "jungle" | "gold";
}) {
  const accents = {
    clay: "bg-clay/10 text-clay",
    jungle: "bg-jungle/10 text-jungle",
    gold: "bg-gold/15 text-[#8a6817]",
  } as const;
  return (
    <article className="relative overflow-hidden rounded-3xl border border-ink/10 bg-cream p-8">
      <span
        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest ${accents[accent]}`}
      >
        {tag}
      </span>
      <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight">
        {title}
      </h3>
      <p className="mt-3 text-ink/70">{body}</p>
    </article>
  );
}

function TouristMode() {
  return (
    <section id="tourist" className="relative overflow-hidden bg-jungle py-24 text-cream">
      <div className="absolute inset-0 opacity-40">
        <div className="absolute -left-20 top-10 h-[300px] w-[300px] rounded-full bg-moss blur-3xl" />
        <div className="absolute -right-10 bottom-0 h-[260px] w-[260px] rounded-full bg-gold/40 blur-3xl" />
      </div>
      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2 md:items-center">
        <div>
          <span className="text-xs font-medium uppercase tracking-[0.22em] text-gold">
            Tourist mode
          </span>
          <h2 className="mt-3 font-display text-4xl font-semibold leading-tight md:text-5xl">
            Slower speech.{" "}
            <span className="italic text-gold">Cultural tips.</span>
          </h2>
          <p className="mt-5 max-w-lg text-cream/80">
            Toggle Tourist Mode and the waiter slows down, repeats the key
            phrase, and drops a small cultural tip — like why it’s polite to
            eat with your right hand. Useful before your first nasi goreng.
          </p>
          <ul className="mt-8 space-y-3 text-cream/85">
            {[
              "Spoken at half-speed by default",
              "Auto-romanized text so you can read along",
              "One bite-sized tip per reply",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <div className="absolute -inset-2 rounded-[36px] bg-gold/20 blur-2xl" />
          <div className="relative overflow-hidden rounded-[32px] border border-cream/15 bg-cream/5 p-6 backdrop-blur">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-widest text-cream/60">
                Tourist mode · ON
              </span>
              <span className="rounded-full bg-gold px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-jungle">
                Slow
              </span>
            </div>
            <div className="mt-6 space-y-4">
              <Bubble side="them" tone="dark">
                <strong className="text-gold">Selamat datang!</strong>{" "}
                Welcome. What would you like?
              </Bubble>
              <Bubble side="me" tone="dark">I want fried rice.</Bubble>
              <Bubble side="them" tone="dark">
                <span className="block text-cream">
                  <strong>Sa-ya ma-u na-si go-reng.</strong>
                </span>
                <span className="mt-1 block text-cream/70">
                  → I would like fried rice.
                </span>
                <span className="mt-3 block rounded-xl bg-gold/15 p-3 text-sm text-gold">
                  💡 Tip: in Bali, “mau” means “want” — friendly and casual.
                </span>
              </Bubble>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Phrases() {
  const phrases = [
    { id: "hello", bahasa: "Halo", english: "Hello" },
    { id: "howmuch", bahasa: "Berapa harganya?", english: "How much?" },
    { id: "this", bahasa: "Saya mau ini", english: "I want this" },
    { id: "thanks", bahasa: "Terima kasih", english: "Thank you" },
    { id: "spicy", bahasa: "Tidak pedas", english: "Not spicy" },
  ];
  return (
    <section className="relative border-t border-ink/10 bg-sand/60 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Quick phrases"
          title="The five sentences that get you through the day."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {phrases.map((p) => (
            <button
              key={p.id}
              className="group flex flex-col items-start rounded-2xl border border-ink/10 bg-cream p-5 text-left transition hover:-translate-y-0.5 hover:border-clay/40 hover:shadow-lg hover:shadow-clay/10"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-clay/10 text-clay transition group-hover:bg-clay group-hover:text-cream">
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              <span className="mt-4 font-display text-xl font-semibold">
                {p.bahasa}
              </span>
              <span className="text-sm text-ink/60">{p.english}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const items = [
    {
      q: "Is this another flashcard app?",
      a: "No. We don’t do streaks, XP, or vocabulary drills. You speak, the AI replies, you learn from the correction. That’s the whole product.",
    },
    {
      q: "Why only one scenario?",
      a: "Because depth beats breadth at a hackathon — and on your trip. One flawless restaurant conversation > ten broken ones.",
    },
    {
      q: "Do I need an account?",
      a: "Nope. Open the demo, tap the mic, start talking. No login, no payment, no onboarding.",
    },
    {
      q: "What languages?",
      a: "Bahasa Indonesia today. Other Southeast-Asian languages are next if people actually use this.",
    },
  ];
  return (
    <section id="faq" className="py-24">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeader eyebrow="FAQ" title="Honest answers." />
        <div className="mt-10 divide-y divide-ink/10 rounded-3xl border border-ink/10 bg-cream">
          {items.map((it) => (
            <details key={it.q} className="group p-6 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer items-center justify-between gap-6 text-left">
                <span className="font-display text-lg font-semibold tracking-tight">
                  {it.q}
                </span>
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-ink/15 text-ink/60 transition group-open:rotate-45">
                  <svg viewBox="0 0 24 24" className="h-3 w-3 fill-current">
                    <path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z" />
                  </svg>
                </span>
              </summary>
              <p className="mt-3 text-ink/70">{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section id="try" className="relative overflow-hidden py-24">
      <div className="mx-auto max-w-5xl rounded-[40px] border border-ink/10 bg-gradient-to-br from-clay via-terra to-jungle px-8 py-16 text-cream md:px-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-center">
          <div>
            <h2 className="font-display text-4xl font-semibold leading-tight md:text-5xl">
              Practice the conversation{" "}
              <span className="italic text-gold">before</span> you’re standing
              in line.
            </h2>
            <p className="mt-4 max-w-xl text-cream/80">
              Tap the mic. Order something. Be the tourist who says “terima
              kasih” and means it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/demo"
                className="inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3 text-base font-medium text-ink transition hover:bg-gold hover:text-jungle"
              >
                Start speaking →
              </a>
              <a
                href="#how"
                className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-6 py-3 text-base font-medium text-cream transition hover:border-cream"
              >
                Watch the demo
              </a>
            </div>
          </div>
          <div className="grid place-items-center">
            <MicButton />
          </div>
        </div>
      </div>
    </section>
  );
}

function Bubble({
  children,
  side,
  tone = "light",
}: {
  children: React.ReactNode;
  side: "me" | "them";
  tone?: "light" | "dark";
}) {
  const me = side === "me";
  const lightStyles = me
    ? "bg-clay text-cream rounded-br-md"
    : "bg-cream border border-ink/10 text-ink rounded-bl-md";
  const darkStyles = me
    ? "bg-cream text-ink rounded-br-md"
    : "bg-cream/10 border border-cream/15 text-cream rounded-bl-md";
  return (
    <div className={`flex ${me ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
          tone === "dark" ? darkStyles : lightStyles
        }`}
      >
        {children}
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-cream py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 text-sm text-ink/60 md:flex-row md:items-center">
        <div className="flex items-center gap-2">
          <Logo />
          <span>BaliSpeak — built for the hackathon, designed for the warung.</span>
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-ink">Twitter</a>
          <a href="#" className="hover:text-ink">GitHub</a>
          <a href="#" className="hover:text-ink">Pitch deck</a>
        </div>
      </div>
    </footer>
  );
}
