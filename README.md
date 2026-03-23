# ☕ Caffiend - Real-Time Caffeine Tracker

Track exactly how much caffeine is currently active in your system so you don't ruin your sleep. Instead of just a list of what you drank, Caffiend acts as a real-time monitor for your body.

## Features

### 1. Log Your Drinks
Quickly log from 20 of the most common coffee drinks with accurate caffeine amounts:
- Espresso, Double Espresso, Drip Coffee, Americano, Cappuccino, Latte, Flat White, Macchiato, Cortado, Mocha, Cold Brew, Iced Coffee, Nitro Cold Brew, Frappuccino, Ristretto, Lungo, Cafe au Lait, Red Eye, Turkish Coffee, Pour Over

**Custom Time**: Optionally log drinks at a different time if you forgot to log earlier (same day only).

### 2. Real-Time Caffeine Graph
Watch your caffeine levels update instantly with a personalized chart showing:
- **Absorption Phase** (0-45 min): Steep upward spike as caffeine enters your bloodstream
- **Metabolism Phase** (45+ hours): Smooth downward slope as your body processes the caffeine
- **Sleep Threshold**: Red line showing your safe sleep level
- **Sleep Time Prediction**: Exact timestamp for when you'll be ready to sleep

### 3. Personalize Your Biometrics
Customize based on your body:
- **Body Weight**: Enter your weight (affects future calculations)
- **Metabolizer Speed**: Choose if you're a slow, normal, or fast metabolizer (affects half-life: 6hr, 5hr, or 4hr)
- **Sleep Threshold**: Adjust your comfort level (default 50mg)

The app maintains all data locally using localStorage, so your tracking history persists across sessions.

---

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
