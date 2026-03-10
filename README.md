# Qwen File

Secure file sharing with zero-knowledge encryption.

## About

Qwen File is an end-to-end encrypted file sharing platform. Files are encrypted on your device before upload using AES-256-GCM encryption. Our servers only handle encrypted data that we cannot decrypt.

## Tech Stack

- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- Lucide React Icons

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3001](http://localhost:3001)

## Project Structure

```
app/
├── page.tsx              # Home
├── features/page.tsx     # Features
├── use-cases/page.tsx    # Use Cases
├── sdk/page.tsx          # SDK Documentation
├── layout.tsx            # Root layout
└── globals.css           # Global styles

components/
├── QwenLogo.tsx          # Logo component
└── bento/                # Dashboard cards
    ├── TopographicCard.tsx
    ├── ContributionGraph.tsx
    ├── StatsCard.tsx
    ├── GitHubCard.tsx
    ├── TechStackCard.tsx
    └── SocialCard.tsx

public/
├── favicon.ico
├── icon.svg
└── apple-touch-icon.png
```

## Deployment

### Vercel

```bash
npm i -g vercel
vercel
```

Or connect your GitHub repository to Vercel dashboard.

## License

MIT
