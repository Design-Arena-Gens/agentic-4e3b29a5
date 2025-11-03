"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { SafeContainer } from "@/components/layout/safe-container";
import { RhythmButton } from "@/components/rhythm-button";
import { Icon, type IconName } from "@/components/icon";
import { cn } from "@/lib/utils";

const collections = [
  {
    name: "Heatwaves of Cairo",
    description: "Flame-forward grills with tangy palm citrus and smoked dates.",
    chefs: ["Maysa El Sayed", "Tarek Doss"],
    icon: "flame" as IconName,
    tone: "primary" as const,
    accent: "bg-gradient-to-br from-amber-500/90 to-rose-500/70",
  },
  {
    name: "Neon Noodle Atlas",
    description: "Night-market ramen, laksa mists, and robot-assisted plating.",
    chefs: ["Jin Park", "Asha Devi"],
    icon: "globe" as IconName,
    tone: "contrast" as const,
    accent: "bg-gradient-to-br from-sky-500/90 to-indigo-500/70",
  },
  {
    name: "Verdant Street Bloom",
    description: "Plant-fired tacos, yuzu miso drizzle, sourdough chochos.",
    chefs: ["Lina Gutierrez", "Omar Khaled"],
    icon: "leaf" as IconName,
    tone: "secondary" as const,
    accent: "bg-gradient-to-br from-emerald-500/90 to-teal-500/60",
  },
];

const behaviorBeats = [
  {
    title: "Adaptive Rhythm",
    description:
      "Layout breathes every 8px, compressing for mobile, expanding for focus states, maintaining lyric spacing.",
    icon: "pulse" as IconName,
  },
  {
    title: "Instant receipts",
    description:
      "Every micro-interaction answers back within 80ms; motion arcs close the loop with fast-spring ease.",
    icon: "spark" as IconName,
  },
  {
    title: "Glanceable depth",
    description:
      "Tiered glass surfaces float on low-latency shadow planes – clarity first, flair second.",
    icon: "burst" as IconName,
  },
];

const liveMoments = [
  {
    time: "19:05",
    label: "Chef Ping just caramelized tamarind sugar",
    location: "Bangkok · Soi 17",
    energy: "High heat",
  },
  {
    time: "19:07",
    label: "Drone dispatch picked up spice flight",
    location: "Cairo · Garden City",
    energy: "Transit",
  },
  {
    time: "19:12",
    label: "Guest table triggered aroma halo",
    location: "Dubai · Future Wharf",
    energy: "Service",
  },
];

const flowCards = [
  {
    name: "Neighborhood scout",
    details:
      "Round-the-clock scouts track 482 micro-kitchens, syncing heat maps and queue vibes in real time.",
    icon: "compass" as IconName,
    tag: "Discovery engine",
  },
  {
    name: "Taste signature",
    details:
      "Flavor DNA blends char, brightness, and comfort. Each menu pulse calibrates to your last five cravings.",
    icon: "burst" as IconName,
    tag: "Personal wave",
  },
  {
    name: "Service choreography",
    details:
      "Soft haptics, hover states, and callouts keep every tap precise. Hit zones stay 52px+, even at speed.",
    icon: "wave" as IconName,
    tag: "Experience craft",
  },
];

const navLinks = ["Experience", "Collections", "Intelligence", "Live"];

export default function Home() {
  return (
    <div className="relative overflow-hidden pb-20">
      <header className="relative z-10 border-b border-white/5 bg-background/40 backdrop-blur-xl">
        <SafeContainer className="flex flex-col gap-5 py-5 md:flex-row md:items-center md:justify-between">
          <Link
            href="#"
            className="flex items-center gap-3 text-pretty text-lg font-semibold tracking-tight text-white"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 via-amber-300 to-rose-400 text-slate-900 shadow-[0_10px_30px_rgba(255,153,0,0.3)]">
              O
            </span>
            Otlob 2026
          </Link>
          <nav className="flex items-center gap-2 text-sm font-medium text-white/80">
            {navLinks.map((item) => (
              <Link
                key={item}
                href={`#${item.toLowerCase()}`}
                className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
              >
                {item}
              </Link>
            ))}
            <RhythmButton
              label="Request beta"
              sublabel="June cohort"
              variant="secondary"
              className="ml-2 hidden md:flex"
            />
          </nav>
        </SafeContainer>
      </header>

      <main className="relative z-10 space-y-28">
        <section
          id="experience"
          className="pt-14 sm:pt-20 md:pt-24 lg:pt-28 xl:pt-32"
        >
          <SafeContainer className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-end">
            <div className="space-y-8">
              <motion.span
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.3em] text-white/70"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                Flavor Intelligence
              </motion.span>
              <motion.h1
                className="text-pretty text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
              >
                Modern warmth meets street flavor rhythm. Precision flows through
                every gesture.
              </motion.h1>
              <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                The Otlob 2026 system balances polished hospitality with kinetic,
                international energy. Built mobile-first, every surface carries
                clarity, while adaptive cues keep the experience emotionally alive.
              </p>
              <div className="flex flex-wrap gap-3">
                <RhythmButton
                  label="View prototype"
                  sublabel="Mobile-first"
                  icon={<span>↗</span>}
                />
                <RhythmButton
                  label="Component spec"
                  sublabel="v5 Final"
                  variant="ghost"
                />
              </div>
              <div className="flex flex-wrap gap-5 text-sm text-white/80">
                <div className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4">
                  <p className="font-semibold text-white">48px+</p>
                  <p className="text-xs uppercase tracking-wide text-white/60">
                    Hit targets
                  </p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4">
                  <p className="font-semibold text-white">Fast-spring</p>
                  <p className="text-xs uppercase tracking-wide text-white/60">
                    Motion curve
                  </p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4">
                  <p className="font-semibold text-white">12px</p>
                  <p className="text-xs uppercase tracking-wide text-white/60">
                    Safe zones
                  </p>
                </div>
              </div>
            </div>
            <motion.div
              className="relative grid gap-5 rounded-3xl border border-white/10 bg-white/10 p-6 shadow-[0_30px_80px_-40px_rgba(240,135,60,0.6)]"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/15 via-white/5 to-transparent" />
              <div className="relative flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.4em] text-white/60">
                  Live table mood
                </span>
                <span className="text-xs font-semibold text-white/80">
                  Sync 4.3s ago
                </span>
              </div>
              <div className="relative flex items-end justify-between gap-2 pt-6">
                {[56, 72, 45, 80, 63, 92, 68].map((value, index) => (
                  <motion.span
                    key={index}
                    initial={{ height: 12 }}
                    animate={{ height: `${value}%` }}
                    transition={{
                      delay: 0.2 + index * 0.05,
                      duration: 0.6,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="flex w-6 items-end justify-center rounded-full bg-gradient-to-t from-rose-500/80 via-orange-400/80 to-amber-300/90"
                  />
                ))}
              </div>
              <div className="relative rounded-2xl border border-white/10 bg-slate-950/50 p-5">
                <p className="text-sm font-medium text-white">
                  “Guests reacted to the tamarind-steamed bao with 95% delight
                  resonance.”
                </p>
                <p className="mt-2 text-xs uppercase tracking-wide text-white/60">
                  Emotion layer · Live feed
                </p>
              </div>
            </motion.div>
          </SafeContainer>
        </section>

        <section id="collections">
          <SafeContainer className="space-y-14">
            <div className="flex flex-col gap-3">
              <span className="text-xs uppercase tracking-[0.35em] text-white/60">
                Signature Collections
              </span>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                Curated sets blend global kitchens with street-level emotion.
              </h2>
              <p className="max-w-2xl text-base leading-relaxed text-muted">
                Each collection follows the Otlob color logic: vibrant focus,
                muted support, deliberate light. Microcards pulse with ambient
                breathing gradients to echo the kitchens they represent.
              </p>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {collections.map((collection) => (
                <CollectionCard key={collection.name} {...collection} />
              ))}
            </div>
          </SafeContainer>
        </section>

        <section id="intelligence">
          <SafeContainer className="space-y-12">
            <div className="flex flex-col gap-3">
              <span className="text-xs uppercase tracking-[0.35em] text-white/60">
                Behavior Principles
              </span>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                Clarity, emotion, and speed orchestrate every component.
              </h2>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {behaviorBeats.map((beat) => (
                <motion.article
                  key={beat.title}
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 320, damping: 20 }}
                  className="group flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_24px_60px_-40px_rgba(250,204,21,0.65)]"
                >
                  <Icon name={beat.icon} className="h-11 w-11" tone="accent" />
                  <h3 className="text-lg font-semibold text-white">
                    {beat.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted group-hover:text-white/80">
                    {beat.description}
                  </p>
                </motion.article>
              ))}
            </div>
          </SafeContainer>
        </section>

        <section id="live">
          <SafeContainer className="grid gap-10 lg:grid-cols-[420px_minmax(0,1fr)]">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <Icon name="spark" tone="primary" />
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-white/60">
                    Live feed
                  </p>
                  <h2 className="text-2xl font-semibold text-white">
                    Rhythm monitor
                  </h2>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-muted">
                The Live Rhythm dashboard streams emotional clarity to the ops
                team. Cards slide in with spring feedback, reinforcing the “tap →
                response” contract. Every item references color logic for status,
                so no guesswork stays in the flow.
              </p>
              <div className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6">
                <p className="text-xs uppercase tracking-[0.25em] text-white/70">
                  Micro-interaction logic
                </p>
                <ul className="space-y-3 text-sm text-muted">
                  <li>• Motions peak under 320ms, always counter-animating.</li>
                  <li>• Shadow depth tiers: 12dp focus, 6dp hover, 0dp rest.</li>
                  <li>• Voice & tone stay human, global, and modern.</li>
                  <li>• Safe zones: 12px rim, 24px interior breathing room.</li>
                </ul>
              </div>
            </div>
            <div className="space-y-5">
              {liveMoments.map((moment, index) => (
                <motion.div
                  key={moment.time}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{
                    delay: index * 0.1,
                    duration: 0.45,
                    ease: [0.23, 1, 0.32, 1],
                  }}
                  className={cn(
                    "relative overflow-hidden rounded-[32px] border border-white/8 bg-gradient-to-br p-6 text-white shadow-[0_32px_80px_-48px_rgba(59,130,246,0.65)]",
                    index === 0 && "from-amber-500/25 via-orange-500/15 to-transparent",
                    index === 1 && "from-emerald-500/20 via-cyan-500/15 to-transparent",
                    index === 2 && "from-rose-500/25 via-purple-500/15 to-transparent",
                  )}
                >
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.35em] text-white/70">
                    <span>{moment.time}</span>
                    <span>{moment.energy}</span>
                  </div>
                  <p className="mt-4 text-lg font-semibold">{moment.label}</p>
                  <p className="mt-2 text-sm text-white/70">{moment.location}</p>
                </motion.div>
              ))}
            </div>
          </SafeContainer>
        </section>

        <section>
          <SafeContainer className="space-y-8">
            <div className="flex items-center gap-3">
              <Icon name="wave" tone="accent" />
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/60">
                  Orchestrated touchpoints
                </p>
                <h2 className="text-2xl font-semibold text-white">
                  Flow architecture
                </h2>
              </div>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {flowCards.map((card) => (
                <motion.article
                  key={card.name}
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 340, damping: 20 }}
                  className="group flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.06] p-6"
                >
                  <div className="flex items-center gap-4">
                    <Icon name={card.icon} tone="contrast" />
                    <div>
                      <span className="text-xs uppercase tracking-[0.25em] text-white/60">
                        {card.tag}
                      </span>
                      <h3 className="mt-1 text-lg font-semibold text-white">
                        {card.name}
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-muted group-hover:text-white/85">
                    {card.details}
                  </p>
                </motion.article>
              ))}
            </div>
          </SafeContainer>
        </section>

        <section>
          <SafeContainer className="rounded-[32px] border border-white/10 bg-white/5 p-8 md:p-12">
            <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div className="max-w-xl space-y-4">
                <span className="text-xs uppercase tracking-[0.35em] text-white/60">
                  Visual logic
                </span>
                <h2 className="text-3xl font-semibold text-white">
                  Icon language anchors primary actions, wayfinding, and delight.
                </h2>
                <p className="text-sm leading-relaxed text-muted">
                  Icon tiles leverage depth, gradient tonality, and rounded 24px
                  frames. Each glyph stays soft yet purposeful: minimal anchors
                  with just enough personality to echo the kitchens we represent.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {(["flame", "spark", "globe", "compass", "wave", "leaf", "burst", "pulse"] as IconName[]).map(
                  (icon) => (
                    <motion.div
                      key={icon}
                      whileHover={{ scale: 1.05, rotate: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 18,
                      }}
                      className="flex flex-col items-center gap-3 rounded-3xl border border-white/10 bg-slate-950/60 p-4 text-center text-xs uppercase tracking-[0.2em] text-white/70"
                    >
                      <Icon name={icon} />
                      {icon}
                    </motion.div>
                  ),
                )}
              </div>
            </div>
          </SafeContainer>
        </section>
      </main>

      <footer className="relative z-10 mt-24 border-t border-white/5 bg-background/50 py-10">
        <SafeContainer className="flex flex-col gap-6 text-sm text-white/70 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-base font-semibold text-white">Otlob 2026</p>
            <p className="text-sm text-white/60">
              Mobile-first, global, and human. Crafted with emotional clarity.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              href="#experience"
              className="rounded-full border border-white/10 px-4 py-2 hover:bg-white/10"
            >
              Experience
            </Link>
            <Link
              href="#collections"
              className="rounded-full border border-white/10 px-4 py-2 hover:bg-white/10"
            >
              Collections
            </Link>
            <Link
              href="#intelligence"
              className="rounded-full border border-white/10 px-4 py-2 hover:bg-white/10"
            >
              Intelligence
            </Link>
            <Link
              href="#live"
              className="rounded-full border border-white/10 px-4 py-2 hover:bg-white/10"
            >
              Live feed
            </Link>
          </div>
          <p className="text-xs uppercase tracking-[0.35em] text-white/40">
            Flavor · Rhythm · Clarity
          </p>
        </SafeContainer>
      </footer>
    </div>
  );
}

interface CollectionCardProps {
  name: string;
  description: string;
  chefs: string[];
  icon: IconName;
  tone: "primary" | "secondary" | "accent" | "contrast";
  accent: string;
}

function CollectionCard({
  name,
  description,
  chefs,
  icon,
  tone,
  accent,
}: CollectionCardProps) {
  return (
    <motion.article
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      className={cn(
        "group relative overflow-hidden rounded-[32px] border border-white/10 p-6 shadow-[0_32px_90px_-60px_rgba(249,115,22,0.65)]",
        "bg-gradient-to-br from-slate-950/75 via-slate-950/40 to-slate-950/20",
      )}
    >
      <div
        className={cn(
          "absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100",
          accent,
        )}
      />
      <div className="relative flex flex-col gap-5">
        <Icon name={icon} tone={tone} className="h-12 w-12" />
        <div>
          <h3 className="text-xl font-semibold text-white">{name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-white/70">
            {description}
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-white/50">
          <span className="rounded-full border border-white/10 px-3 py-1">
            Featured Chefs
          </span>
          <span>{chefs.join(" · ")}</span>
        </div>
        <div className="mt-6 flex items-center justify-between text-xs text-white/70">
          <span>Tap to view rhythm spec</span>
          <span className="rounded-full border border-white/20 px-3 py-1">
            12° tilt
          </span>
        </div>
      </div>
    </motion.article>
  );
}
