# Basket

**Basket** is a Next.js starter for building AI-powered product search experiences with [Channel3](https://trychannel3.com). It demonstrates two search modes—**Quick** (direct text/image search) and **Smart** (AI-assisted multi-query search)—both supporting image uploads alongside text queries. Clone this repo, add your Channel3 API key, and customize it to build your own shopping search application.

## Live Demo

Try the live demo at **[channel3-basket.vercel.app](https://channel3-basket.vercel.app/)**.

### The App

![Homepage](public/homepage.png)

![Search Results](public/results.png)

## Getting Started

### Prerequisites

- Node.js 18+ (recommended: use the latest LTS version)
- pnpm (recommended) or npm

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/your-org/basket.git
cd basket
```

2. **Install dependencies**

```bash
pnpm install
```

3. **Configure environment variables**

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Get your API keys:

| Variable               | Required | Description                                                                    |
| ---------------------- | -------- | ------------------------------------------------------------------------------ |
| `CHANNEL3_API_KEY`     | ✅       | Your Channel3 API key ([get one here](https://trychannel3.com))              |
| `AI_GATEWAY_API_KEY`   | ✅       | Vercel AI Gateway API key ([get started](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai&title=Go+to+AI+Gateway)) |


Then edit `.env.local` and add your Channel3 and AI Gateway API keys:

```
CHANNEL3_API_KEY=your_api_key_here
AI_GATEWAY_API_KEY=your_api_key_here
```

4. **Run the development server**

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app. Try entering a search query, toggling between Quick and Smart modes, and optionally attaching an image to see visual search in action.

## How It Works

- **Pages**: Built with Next.js App Router—landing page at `/`, search results at `/search`, and product details at `/product/[id]`.
- **Channel3 Integration**: Uses `@channel3/sdk` in `lib/search.ts` (product search) and `lib/product.ts` (product details) to fetch data from Channel3.
- **Quick vs Smart Search**:
  - **Quick**: Single direct search query sent to Channel3.
  - **Smart**: AI generates multiple optimized search queries, then searches Channel3 with all of them in parallel and deduplicates results.
- **Image Search**: Both modes support image uploads (via `lib/search-image.ts`), which are stored in sessionStorage and sent to Channel3 alongside text queries.
- **React Query Hooks**: `lib/useSearchQuery.ts` provides hooks (`useQuickSearch`, `useSmartQueries`, `useSmartSearchProducts`) that manage data fetching, caching, and loading states.
- **Server Actions**: Search logic lives in `app/search/actions.ts`, using Next.js server actions for clean client-server communication.
- **Caching**: Leverages Next.js `next/cache` and React Query to cache search results and product details for fast repeat queries.

## Extending This Starter

Here are some ideas for building on top of Basket:

- **Add search filters**: Extend Channel3 search parameters in `lib/search.ts` to filter by category, price range, brand, or custom attributes.
- **Customize the AI prompt**: Modify the smart search prompt and model in `app/search/actions.ts` (`generateSmartQueries`) to better match your domain or use case.
- **Make it domain specific**: Customize the app as a fashion stylist, interior designer, or any anything else.

## Learn More About Channel3

- **Channel3 Website**: [trychannel3.com](https://trychannel3.com)
- **Channel3 API Documentation**: [docs.trychannel3.com](https://docs.trychannel3.com)

Use this repo as a starting point for building your own Channel3-powered shopping applications. Channel3 provides a unified product catalog with AI-ready search capabilities, making it easy to create modern commerce experiences.
