# DianEro - Premium Apparel Store

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/DimalkaS4/dianero-premium-apparel-store)

A high-end, visually stunning e-commerce web application for the clothing brand **DianEro**, specializing in premium t-shirts for men and women. Built with Cloudflare Workers and Durable Objects for serverless scalability, featuring a modern luxury aesthetic, responsive design, and seamless shopping experience.

## Features

- **Immersive Storefront**: Full-screen hero banner on Home page with trending collections and brand storytelling.
- **Product Catalog**: Dedicated Men's and Women's pages with filtering (Size, Price, Color) and sorting.
- **Product Details**: Image galleries, size selectors, quantity pickers, and sticky add-to-cart actions.
- **Shopping Cart**: Persistent cart with Zustand state management, synced to backend for multi-device support.
- **Checkout Flow**: Multi-step process (Shipping → Payment → Review) with simulated secure payments.
- **Static Pages**: Size Guide with tables and Contact form with validation.
- **Modern Luxury UI**: High-contrast typography, smooth animations, hover effects, and mobile-first responsiveness.
- **Backend Persistence**: Products and orders stored in Durable Objects via indexed entities.

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, Lucide React, React Router, Zustand, React Hook Form, Zod, Sonner (toasts).
- **Backend**: Hono (routing), Cloudflare Workers, Durable Objects (via core-utils library).
- **Data & Utils**: TanStack Query, Recharts, UUID, Immer.
- **Dev Tools**: Vite, Bun, ESLint, Wrangler.
- **Deployment**: Cloudflare Pages + Workers (SPA assets + API).

## Quick Start

1. **Clone & Install**:
   ```bash
   git clone <your-repo-url>
   cd dianero-ecommerce
   bun install
   ```

2. **Development Server**:
   ```bash
   bun run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) (or your configured port).

3. **Build for Production**:
   ```bash
   bun run build
   ```

## Development

### Commands
| Command | Description |
|---------|-------------|
| `bun run dev` | Start dev server with hot reload |
| `bun run build` | Build for production |
| `bun run preview` | Preview production build locally |
| `bun run lint` | Run ESLint |
| `bun run cf-typegen` | Generate Cloudflare types |
| `wrangler types` | Alternative typegen via Wrangler |

### Folder Structure
```
├── src/              # React frontend
│   ├── pages/        # Route components (HomePage.tsx is entry)
│   ├── components/ui # shadcn/ui primitives
│   └── lib/          # Utilities (api-client.ts)
├── worker/           # Hono API routes + entities
├── shared/           # Shared types + mock data
└── vite.config.ts    # Vite + Cloudflare plugin
```

### Key Patterns
- **Routing**: `createBrowserRouter` in `src/main.tsx`. Add routes there.
- **API Calls**: Use `src/lib/api-client.ts` for `/api/*` endpoints.
- **State**: Zustand for cart/products; TanStack Query for data fetching.
- **Backend Entities**: Extend `IndexedEntity` in `worker/entities.ts`; add routes in `worker/user-routes.ts`.
- **UI**: Import shadcn components from `@/components/ui/*`. Use `cn()` utility for Tailwind.

**Do not modify**: `wrangler.jsonc`, `worker/core-utils.ts`, `worker/index.ts`.

### Customizing
- **Replace HomePage**: Edit `src/pages/HomePage.tsx`.
- **Add Routes**: Update `src/main.tsx` router.
- **Backend Routes**: Add to `worker/user-routes.ts` using `IndexedEntity` helpers.
- **Seed Data**: Update `shared/mock-data.ts` and entity `seedData`.

## Deployment

Deploy to Cloudflare Pages + Workers:

1. **Login**:
   ```bash
   bunx wrangler login
   ```

2. **Deploy**:
   ```bash
   bun run deploy  # Builds + wrangler deploy
   ```
   Or manually:
   ```bash
   bun run build
   wrangler deploy
   ```

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/DimalkaS4/dianero-premium-apparel-store)

Access your live site at `<project-id>.workers.dev`.

### Production Notes
- Assets served as SPA via Wrangler Pages integration.
- API routes: `/api/*` handled by Worker.
- Durable Objects persist data globally (single DO via library).

## Architecture

```
Frontend (Vite/React) → API Calls → Worker (Hono)
                                    ↓
                            Durable Objects (Entities)
```

- **Client**: React Router + Zustand cart.
- **Server**: Hono routes call `IndexedEntity` methods (create/list/etc.).
- **Storage**: Global Durable Object with indexed entities for products/orders.

## Contributing

1. Fork & PR.
2. Use Bun for consistency.
3. Follow Tailwind/shadcn conventions.
4. Test responsiveness & dark mode.

## License

MIT. See [LICENSE](LICENSE) for details.