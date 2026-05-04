import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BaliSpeak — Practice real Bahasa before you land",
  description:
    "Talk to an AI waiter in Bali. Order in Bahasa, get instant corrections, and arrive ready to speak.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <style>{`
          :root {
            --font-sans: 'Inter', ui-sans-serif, system-ui, sans-serif;
            --font-display: 'Fraunces', ui-serif, Georgia, serif;
          }
          body { font-family: var(--font-sans); }
        `}</style>
      </head>
      <body>{children}</body>
    </html>
  );
}
