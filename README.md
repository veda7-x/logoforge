# LOGOFORGE — AI-Powered Vector Logo Maker

A modern Next.js (App Router) + TypeScript + Tailwind CSS web application for creating, customizing, previewing, saving, and exporting scalable SVG and PNG logos.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Configuration

- Central brand config (`LOGOFORGE` name, tagline, storage keys): `src/config/brand.ts`
- AI API integration endpoint: `src/app/api/generate/route.ts` and `src/lib/logo-generator.ts`
  - Add `LOGO_AI_API_KEY` in `.env.local` to connect a live generative model. Without an API key, `/api/generate` transparently runs in Demo Mode using curated SVG compositions.
