## Otlob Design Addendum v5 · Flavor Intelligence Prototype

This project is a bespoke Next.js experience that interprets the Otlob 2026 design specification. It brings together warm, street-level flavor, shadcn-like component rigor, and a globally approachable tone. The implementation emphasizes:

- **Mobile-first rhythm** with adaptive spacing (8–12 px safe zones, 48 px+ hit areas)
- **Micro-interactions** powered by fast spring easing (Framer Motion) for instant feedback
- **Icon language** expressing the visual logic through custom SVG glyphs and gradient depth
- **Glass & gradient surfaces** balanced for emotional clarity and high-contrast readability

### Running locally

```bash
yarn install
yarn dev
```

Visit `http://localhost:3000` to explore the experience. The design is fully responsive and optimized for modern mobile devices first.

### Architectural highlights

- **App Router + TypeScript** for modular, production-ready structure
- **Tailwind CSS v4** with inline theme tokens for fast iteration on the visual system
- **Rhythm Button component** encapsulating Otlob's motion, tone, and safe-touch requirements
- **Icon system** defined in `src/components/icon.tsx` with tone-aware capsules
- **Safe container** enforcing consistent gutters and adaptive grid behavior

### Deploying

The project is ready for Vercel:

```bash
yarn build
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-4e3b29a5
```

After deploying, verify the production instance with:

```bash
curl https://agentic-4e3b29a5.vercel.app
```

### License

MIT – reuse and iterate with credit. Taste boldly.
