# BaliSpeak

Order in Bahasa before you land in Bali. A voice-first language learning app that helps you practice restaurant conversations with an AI waiter.

## 🎯 Project Overview

BaliSpeak is a hackathon MVP that focuses on one specific scenario: ordering food at a Balinese warung (local eatery). Instead of flashcards and gamification, we offer real-time voice conversations with instant corrections.

### Key Features
- **Voice-first interaction**: Tap the mic and speak naturally
- **AI waiter persona**: Practice with a friendly Ubud restaurant staff member
- **Instant corrections**: See what you should have said and try again
- **Tourist mode**: Slower speech with cultural tips
- **Quick phrases**: 5 essential sentences for daily use

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd balispeak-landing

# Install dependencies
npm install

# Copy environment variables
cp .env.local.example .env.local

# Run the development server
npm run dev
```

### Environment Setup
Create a `.env.local` file with your API keys:
```
VALSEA_API_KEY=your_valsea_api_key_here
```

**API Services:**
- **Valsea API**: Handles both AI chat completions and speech-to-text transcription
  - Chat: `https://api.valsea.ai/v1/chat/completions` (model: valsea-fast)
  - Transcribe: `https://api.valsea.ai/v1/audio/transcriptions` (model: valsea-transcribe)
  - Get your API key at https://api.valsea.ai

## 💻 Usage

1. **Start the app**: Run `npm run dev` and open `http://localhost:3000`
2. **Try the demo**: Click "Try the live demo" to start speaking
3. **Practice conversation**: Tap the microphone and order food in Bahasa
4. **Get corrections**: The AI waiter will correct and guide you
5. **Use tourist mode**: Toggle for slower speech and cultural tips

## 🛠 Technology Stack

- **Framework**: Next.js 15 with React 19
- **Styling**: TailwindCSS with custom design system
- **AI**: Valsea API for chat completions and speech-to-text
- **Language**: TypeScript
- **Deployment**: Vercel-ready

## 📁 Project Structure

```
├── app/
│   ├── api/                # API routes
│   │   ├── chat/          # Chat completion endpoint
│   │   └── transcribe/    # Speech-to-text endpoint
│   ├── components/        # React components
│   │   ├── conversation-demo.tsx
│   │   └── mic-button.tsx
│   ├── demo/              # Demo application
│   │   ├── demo-app.tsx
│   │   ├── menu.ts
│   │   └── page.tsx
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx          # Main landing page
├── public/               # Static assets
├── .env.local.example    # Environment variables template
├── .gitignore           # Git ignore rules
├── package.json         # Dependencies and scripts
├── tailwind.config.ts   # Tailwind configuration
├── tsconfig.json       # TypeScript configuration
└── next.config.ts      # Next.js configuration
```

## 🎨 Design System

The app uses a custom color palette inspired by Bali:
- **Clay**: Terracotta orange (#D4A574)
- **Jungle**: Deep green (#2D5016) 
- **Gold**: Warm yellow (#F4E4C1)
- **Terra**: Earth red (#8B4513)
- **Sand**: Light beige (#F5F2ED)
- **Cream**: Off-white (#FEFDFB)

## 🤝 Contributing

This is a hackathon project. Contributions welcome for:
- Additional language scenarios
- Voice improvements
- Cultural content expansion
- Mobile responsiveness

### Development Workflow
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - feel free to use this project for your own language learning needs.

## 🔗 Links

- **Live Demo**: [Demo URL]
- **GitHub**: [Repository URL]
- **Pitch Deck**: [Deck URL]

---

*BaliSpeak — built for the hackathon, designed for the warung.*
