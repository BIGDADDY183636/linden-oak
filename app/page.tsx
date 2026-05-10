"use client";

import { useEffect, useState } from "react";

// ─────────────────────────────────────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <About />
        <Menu />
        <Visit />
      </main>
      <Footer />
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Nav
// ─────────────────────────────────────────────────────────────────────────────

function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cream/95 shadow-[0_1px_0_0_rgba(17,17,16,0.07)] backdrop-blur-md"
          : ""
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-12">
        <a
          href="#"
          className="font-display text-[15px] tracking-tight text-ink"
        >
          Linden &amp; Oak
        </a>
        <nav className="flex items-center gap-7">
          {[
            { label: "About", href: "#about" },
            { label: "Menu", href: "#menu" },
            { label: "Visit", href: "#visit" },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink/50 transition-colors hover:text-forest"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Hero
// ─────────────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-cream">
      {/* Rotated label — left edge */}
      <div
        className="absolute left-5 top-1/2 select-none"
        style={{
          transform: "translateY(-50%) rotate(-90deg)",
          transformOrigin: "center center",
        }}
      >
        <span className="whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.3em] text-ink/20">
          Est. 2019 — Lincoln Square, Chicago
        </span>
      </div>

      <div className="mx-auto w-full max-w-7xl px-8 py-24 md:px-16">
        <div className="grid items-end gap-10 md:grid-cols-2 md:gap-16">
          {/* Left: display headline */}
          <h1 className="font-display font-[400] leading-[0.88] tracking-[-0.025em] text-ink">
            <span className="block text-[clamp(4.5rem,9vw,8.5rem)]">
              Linden
            </span>
            <span className="block text-[clamp(4.5rem,9vw,8.5rem)]">
              <span className="text-forest">&amp;</span> Oak
            </span>
          </h1>

          {/* Right: meta */}
          <div className="pb-1">
            <div className="mb-7 h-[2px] w-14 bg-forest" />
            <p className="font-display text-[clamp(1.15rem,2vw,1.65rem)] font-[300] italic text-ink/75">
              Slow coffee, good bread.
            </p>
            <p
              className="mt-3 text-[12px] font-medium uppercase tracking-[0.22em] text-ink/35"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              North Side &nbsp;·&nbsp; Chicago
            </p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center opacity-20">
        <div className="h-10 w-px bg-ink" />
        <div className="mt-[-1px] h-2 w-2 rotate-45 border-b border-r border-ink" />
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Ticker
// ─────────────────────────────────────────────────────────────────────────────

const TICKER_ITEMS = [
  "Slow coffee",
  "Good bread",
  "North Side",
  "Open daily",
  "Est. 2019",
  "Onyx Coffee Lab",
  "Western & Leland",
  "Baked each morning",
  "Take your time",
  "Lincoln Square",
];

function Ticker() {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div
      className="overflow-hidden bg-forest py-3 select-none"
      aria-hidden="true"
    >
      <div className="ticker-track flex w-max gap-8 whitespace-nowrap">
        {items.map((item, i) => (
          <span
            key={i}
            className="font-display flex items-center gap-8 text-[14px] font-[300] italic text-forest-light"
          >
            {item}
            <span className="text-[10px] not-italic text-forest-light/35">
              ·
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// About
// ─────────────────────────────────────────────────────────────────────────────

function About() {
  return (
    <section
      id="about"
      className="bg-forest-dark py-24 text-forest-light md:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-16">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Label */}
          <div className="md:col-span-3">
            <p
              className="mb-3 text-[10px] font-medium uppercase tracking-[0.22em] text-forest-light/35"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              About
            </p>
            <div className="h-px w-8 bg-forest-light/25" />
          </div>

          {/* Content */}
          <div className="space-y-10 md:col-span-9">
            <h2 className="font-display font-[400] leading-[1.05] tracking-[-0.015em] text-[clamp(2rem,5vw,3.75rem)]">
              Our corner of
              <br />
              Lincoln Square.
            </h2>

            <div
              className="max-w-lg space-y-5 text-[15px] leading-relaxed text-forest-light/65"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              <p>
                We opened in June 2019, tucked between a used bookshop and a
                dry cleaner on Western Avenue. The name comes from the two trees
                that line this block — the lindens that go white with blossoms
                every summer, the oaks that hold their leaves longer than
                anything else in the neighborhood.
              </p>
              <p>
                We pull espresso on beans from Onyx Coffee Lab in Rogers,
                Arkansas. Everything in the pastry case gets made in-house
                before 6am. The bread takes three days. We think that&apos;s
                the right amount of time.
              </p>
              <p>This is a place to sit. Stay as long as you&apos;d like.</p>
            </div>

            {/* Pull quote */}
            <blockquote className="max-w-lg border-l-2 border-forest-light/20 pl-6 font-display text-[clamp(1.05rem,2.2vw,1.4rem)] font-[300] italic text-forest-light/80">
              &ldquo;The bread takes three days. We think that&apos;s the right
              amount of time.&rdquo;
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Menu
// ─────────────────────────────────────────────────────────────────────────────

const coffeeMenu: { name: string; note?: string; price: string }[] = [
  { name: "Drip", note: "single origin, batch brew", price: "$4" },
  { name: "Espresso", price: "$3.50" },
  { name: "Cortado", price: "$5" },
  { name: "Cappuccino", price: "$5.50" },
  { name: "Latte", price: "$6" },
  { name: "Pour Over", note: "Onyx rotating selection", price: "$7" },
  { name: "Cold Brew", note: "on tap", price: "$5.50" },
  { name: "Matcha Latte", price: "$6.50" },
];

const foodMenu: { name: string; note?: string; price: string }[] = [
  {
    name: "Country Loaf",
    note: "sourdough, plain or buttered",
    price: "$4 / $5",
  },
  { name: "Morning Bun", note: "orange zest, cinnamon sugar", price: "$4.50" },
  { name: "Almond Croissant", note: "twice-baked", price: "$5.50" },
  { name: "Kouign-Amann", note: "caramelized, flaky", price: "$5" },
  {
    name: "Egg Sandwich",
    note: "local egg, gruyère, sourdough",
    price: "$11",
  },
  {
    name: "Avocado Toast",
    note: "seed bread, lemon, flake salt",
    price: "$12",
  },
  { name: "Seasonal Tart", note: "ask us", price: "market" },
];

function MenuItem({
  name,
  note,
  price,
}: {
  name: string;
  note?: string;
  price: string;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-ink/[0.07] py-3">
      <div className="min-w-0">
        <span
          className="text-[15px] font-medium text-ink"
          style={{ fontFamily: "var(--font-dm-sans)" }}
        >
          {name}
        </span>
        {note && (
          <span className="font-display ml-2 text-[13px] font-[300] italic text-ink/40">
            — {note}
          </span>
        )}
      </div>
      <span
        className="shrink-0 tabular-nums text-[13px] text-ink/50"
        style={{ fontFamily: "var(--font-dm-sans)" }}
      >
        {price}
      </span>
    </div>
  );
}

function Menu() {
  return (
    <section id="menu" className="bg-cream py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-16">
        {/* Header */}
        <div className="mb-14 flex flex-wrap items-baseline gap-5">
          <h2 className="font-display font-[400] tracking-[-0.02em] text-ink text-[clamp(2.5rem,7vw,5rem)]">
            Menu
          </h2>
          <p
            className="mb-1 text-[10px] font-medium uppercase tracking-[0.22em] text-ink/30"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            Seasonal · Subject to change
          </p>
        </div>

        {/* Two columns */}
        <div className="grid gap-12 md:grid-cols-2 md:gap-20">
          <div>
            <p
              className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-forest"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              Drinks
            </p>
            {coffeeMenu.map((item) => (
              <MenuItem key={item.name} {...item} />
            ))}
          </div>
          <div>
            <p
              className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-forest"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              Food
            </p>
            {foodMenu.map((item) => (
              <MenuItem key={item.name} {...item} />
            ))}
          </div>
        </div>

        <p
          className="mt-10 text-[12px] italic text-ink/30"
          style={{ fontFamily: "var(--font-dm-sans)" }}
        >
          All baked goods made in-house daily. Menu rotates with the seasons.
        </p>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Visit — fake map
// ─────────────────────────────────────────────────────────────────────────────

function FakeMap() {
  return (
    <div
      className="relative w-full overflow-hidden rounded-[2px]"
      style={{ aspectRatio: "4/3", background: "#c2d3b7" }}
    >
      {/* Tinted gradient base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(160deg, #bdd0b1 0%, #c8dabe 60%, #c0d2b5 100%)",
        }}
      />

      {/* N–S streets */}
      {/* Western Ave — main, wider */}
      <div
        className="absolute inset-y-0"
        style={{ left: "28%", width: "5%", background: "#ede8dd" }}
      />
      {/* Damen-ish */}
      <div
        className="absolute inset-y-0"
        style={{ left: "55%", width: "3.5%", background: "#ede8dd" }}
      />
      {/* Far right street */}
      <div
        className="absolute inset-y-0"
        style={{ left: "76%", width: "3%", background: "#ede8dd" }}
      />

      {/* E–W streets */}
      {/* Wilson */}
      <div
        className="absolute inset-x-0"
        style={{ top: "18%", height: "3%", background: "#ede8dd" }}
      />
      {/* Leland — pin intersection */}
      <div
        className="absolute inset-x-0"
        style={{ top: "42%", height: "3.5%", background: "#ede8dd" }}
      />
      {/* Lawrence */}
      <div
        className="absolute inset-x-0"
        style={{ top: "64%", height: "4.5%", background: "#ede8dd" }}
      />
      {/* Ainslie */}
      <div
        className="absolute inset-x-0"
        style={{ top: "82%", height: "3%", background: "#ede8dd" }}
      />

      {/* Block tone variations */}
      <div
        className="absolute opacity-25"
        style={{
          top: "21%",
          left: "33%",
          width: "21%",
          height: "20%",
          background: "#a8c0a0",
        }}
      />
      <div
        className="absolute opacity-20"
        style={{
          top: "45.5%",
          left: "0",
          width: "27%",
          height: "17%",
          background: "#a8c0a0",
        }}
      />

      {/* Western Ave label */}
      <div
        style={{
          position: "absolute",
          left: "20%",
          top: "50%",
          transform: "rotate(-90deg) translateX(-50%)",
          transformOrigin: "center center",
          whiteSpace: "nowrap",
          fontSize: "7px",
          letterSpacing: "0.06em",
          fontFamily: "var(--font-dm-sans)",
          color: "#2a4a1f",
          opacity: 0.5,
          fontWeight: 600,
          textTransform: "uppercase",
        }}
      >
        N. Western Ave.
      </div>

      {/* Leland label */}
      <div
        style={{
          position: "absolute",
          top: "36.5%",
          left: "3%",
          fontSize: "7px",
          letterSpacing: "0.06em",
          fontFamily: "var(--font-dm-sans)",
          color: "#2a4a1f",
          opacity: 0.45,
          fontWeight: 500,
          textTransform: "uppercase",
        }}
      >
        Leland
      </div>

      {/* Pin — Western & Leland */}
      <div
        className="absolute"
        style={{ left: "calc(30.5% - 8px)", top: "calc(43.75% - 8px)" }}
      >
        <div
          className="pin-pulse absolute rounded-full"
          style={{
            width: "32px",
            height: "32px",
            top: "-8px",
            left: "-8px",
            background: "#2a4a1f",
          }}
        />
        <div
          className="pin-pulse-delayed absolute rounded-full"
          style={{
            width: "32px",
            height: "32px",
            top: "-8px",
            left: "-8px",
            background: "#2a4a1f",
          }}
        />
        <div
          className="relative rounded-full"
          style={{
            width: "16px",
            height: "16px",
            background: "#2a4a1f",
            border: "2.5px solid #fafaf7",
            boxShadow: "0 2px 8px rgba(42,74,31,0.45)",
            zIndex: 10,
          }}
        />
      </div>

      {/* Corner badge */}
      <div
        style={{
          position: "absolute",
          bottom: "12px",
          right: "12px",
          fontSize: "8px",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          fontFamily: "var(--font-dm-sans)",
          color: "#2a4a1f",
          opacity: 0.4,
          fontWeight: 600,
        }}
      >
        Lincoln Sq.
      </div>
    </div>
  );
}

function Visit() {
  return (
    <section id="visit" className="bg-ink py-24 text-forest-light md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-16">
        <div className="grid gap-14 md:grid-cols-12 md:items-start">
          {/* Map */}
          <div className="md:col-span-7">
            <p
              className="mb-5 text-[10px] font-medium uppercase tracking-[0.22em] text-forest-light/35"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              Find us
            </p>
            <FakeMap />
          </div>

          {/* Info */}
          <div className="space-y-9 md:col-span-5 md:pt-8">
            <h2 className="font-display font-[400] tracking-tight text-forest-light text-[clamp(1.75rem,4vw,2.75rem)]">
              Come visit.
            </h2>

            <div>
              <p
                className="mb-2 text-[10px] font-medium uppercase tracking-[0.22em] text-forest-light/30"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                Address
              </p>
              <p
                className="text-[15px] leading-relaxed text-forest-light/75"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                4623 N. Western Ave.
                <br />
                Chicago, IL 60625
                <br />
                <span className="text-[13px] text-forest-light/40">
                  Near the Western Brown Line stop
                </span>
              </p>
            </div>

            <div>
              <p
                className="mb-2 text-[10px] font-medium uppercase tracking-[0.22em] text-forest-light/30"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                Hours
              </p>
              <div
                className="space-y-1.5 text-[15px]"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                <div
                  className="flex justify-between"
                  style={{ maxWidth: 210 }}
                >
                  <span className="text-forest-light/75">Mon – Fri</span>
                  <span className="text-forest-light/45">7am – 5pm</span>
                </div>
                <div
                  className="flex justify-between"
                  style={{ maxWidth: 210 }}
                >
                  <span className="text-forest-light/75">Sat – Sun</span>
                  <span className="text-forest-light/45">7:30am – 4pm</span>
                </div>
              </div>
            </div>

            <div>
              <p
                className="mb-2 text-[10px] font-medium uppercase tracking-[0.22em] text-forest-light/30"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                Contact
              </p>
              <div
                className="space-y-1.5 text-[15px] text-forest-light/60"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                <p>@lindenandoakchicago</p>
                <p>hello@lindenandoak.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Footer
// ─────────────────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="border-t border-forest-light/[0.06] bg-ink py-10">
      <div
        className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center md:px-16"
        style={{ fontFamily: "var(--font-dm-sans)" }}
      >
        <div>
          <p className="font-display text-[15px] text-forest-light/55">
            Linden &amp; Oak
          </p>
          <p className="mt-1 text-[11px] tracking-wide text-forest-light/25">
            Slow coffee, good bread. North Side.
          </p>
        </div>

        <nav className="flex gap-7 text-[11px] font-medium uppercase tracking-[0.14em] text-forest-light/25">
          {["About", "Menu", "Visit"].map((label) => (
            <a
              key={label}
              href={`#${label.toLowerCase()}`}
              className="transition-colors hover:text-forest-light/55"
            >
              {label}
            </a>
          ))}
        </nav>

        <p className="text-[10px] tracking-wide text-forest-light/20">
          © 2025 Linden &amp; Oak &ensp;·&ensp; <span className="italic">Concept build for JBAR Design Studio. Not a real business.</span>
        </p>
      </div>
    </footer>
  );
}
