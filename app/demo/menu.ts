export type MenuItem = {
  id: string;
  bahasa: string;
  english: string;
  description: string;
  price: number; // rupiah
  emoji: string;
  category: "main" | "snack" | "drink";
};

export const MENU: MenuItem[] = [
  {
    id: "nasi-goreng",
    bahasa: "Nasi Goreng",
    english: "Fried rice",
    description: "Wok-fried rice with kecap manis, egg, and shallots.",
    price: 30000,
    emoji: "🍛",
    category: "main",
  },
  {
    id: "mie-goreng",
    bahasa: "Mie Goreng",
    english: "Fried noodles",
    description: "Sweet-savoury noodles with chicken and sambal.",
    price: 32000,
    emoji: "🍜",
    category: "main",
  },
  {
    id: "nasi-campur",
    bahasa: "Nasi Campur Bali",
    english: "Balinese mixed rice",
    description: "Rice plate with sate lilit, lawar, peanuts, and sambal.",
    price: 55000,
    emoji: "🍱",
    category: "main",
  },
  {
    id: "babi-guling",
    bahasa: "Babi Guling",
    english: "Balinese suckling pig",
    description: "Crispy spit-roasted pork with rice — Bali’s signature dish.",
    price: 75000,
    emoji: "🐖",
    category: "main",
  },
  {
    id: "ayam-betutu",
    bahasa: "Ayam Betutu",
    english: "Slow-roasted spiced chicken",
    description: "Chicken slow-cooked in banana leaf with Balinese spice paste.",
    price: 65000,
    emoji: "🍗",
    category: "main",
  },
  {
    id: "sate-ayam",
    bahasa: "Sate Ayam",
    english: "Chicken satay",
    description: "Skewers grilled over coconut shells with peanut sauce.",
    price: 40000,
    emoji: "🍢",
    category: "main",
  },
  {
    id: "gado-gado",
    bahasa: "Gado-Gado",
    english: "Vegetable salad",
    description: "Steamed vegetables, tofu, and egg in peanut dressing.",
    price: 35000,
    emoji: "🥗",
    category: "main",
  },
  {
    id: "rendang",
    bahasa: "Rendang Sapi",
    english: "Slow-cooked beef",
    description: "Beef simmered for hours in coconut milk and chilli.",
    price: 70000,
    emoji: "🥘",
    category: "main",
  },
  {
    id: "soto-ayam",
    bahasa: "Soto Ayam",
    english: "Chicken soup",
    description: "Turmeric chicken broth with rice cake and herbs.",
    price: 35000,
    emoji: "🍲",
    category: "main",
  },
  {
    id: "bakso",
    bahasa: "Bakso",
    english: "Meatball soup",
    description: "Beef meatballs in clear broth with noodles.",
    price: 28000,
    emoji: "🥣",
    category: "main",
  },
  {
    id: "pisang-goreng",
    bahasa: "Pisang Goreng",
    english: "Fried banana",
    description: "Crisp battered bananas with palm-sugar syrup.",
    price: 20000,
    emoji: "🍌",
    category: "snack",
  },
  {
    id: "martabak",
    bahasa: "Martabak Manis",
    english: "Sweet stuffed pancake",
    description: "Thick pancake with chocolate, peanut, and condensed milk.",
    price: 45000,
    emoji: "🥞",
    category: "snack",
  },
  {
    id: "es-teh",
    bahasa: "Es Teh Manis",
    english: "Iced sweet tea",
    description: "Cold jasmine tea with palm sugar.",
    price: 10000,
    emoji: "🧊",
    category: "drink",
  },
  {
    id: "es-jeruk",
    bahasa: "Es Jeruk",
    english: "Iced orange",
    description: "Fresh-squeezed Bali orange over ice.",
    price: 15000,
    emoji: "🍊",
    category: "drink",
  },
  {
    id: "kopi-bali",
    bahasa: "Kopi Bali",
    english: "Bali coffee",
    description: "Strong unfiltered coffee with palm sugar.",
    price: 18000,
    emoji: "☕",
    category: "drink",
  },
  {
    id: "kelapa-muda",
    bahasa: "Kelapa Muda",
    english: "Young coconut",
    description: "Whole young coconut, served chilled with a straw.",
    price: 25000,
    emoji: "🥥",
    category: "drink",
  },
  {
    id: "bintang",
    bahasa: "Bir Bintang",
    english: "Bintang beer",
    description: "Indonesia’s famous lager, ice-cold.",
    price: 35000,
    emoji: "🍺",
    category: "drink",
  },
];

export function formatRupiah(n: number): string {
  return `Rp ${n.toLocaleString("id-ID")}`;
}

export function menuForPrompt(): string {
  const groups: Record<MenuItem["category"], string> = {
    main: "Mains",
    snack: "Snacks",
    drink: "Drinks",
  };
  const lines: string[] = [];
  for (const cat of ["main", "snack", "drink"] as const) {
    lines.push(`# ${groups[cat]}`);
    for (const m of MENU.filter((x) => x.category === cat)) {
      lines.push(
        `- ${m.bahasa} (${m.english}) — ${formatRupiah(m.price)}: ${m.description}`,
      );
    }
  }
  return lines.join("\n");
}
