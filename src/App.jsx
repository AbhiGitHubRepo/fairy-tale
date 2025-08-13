import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./index.css";

const tabs = [
  { key: "cinderella", label: "Cinderella" },
  { key: "snowwhite", label: "Snow White" },
  { key: "about", label: "About" },
];

const fadeVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

export default function App() {
  const [active, setActive] = useState("cinderella");

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-indigo-50 to-white text-slate-800">
      <header className="sticky top-0 z-10 backdrop-blur bg-white/70 border-b border-slate-200">
        <div className="mx-auto max-w-5xl px-4 py-5 flex items-center justify-between">
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Fairy Tales Library</h1>
          <span className="text-sm md:text-base text-slate-500">Classic Stories · Single-Page App</span>
        </div>
        <nav className="mx-auto max-w-5xl px-2 pb-3">
          <div className="flex gap-2 rounded-2xl bg-slate-100 p-1">
            {tabs.map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setActive(t.key)}
                aria-selected={active === t.key}
                className={`relative w-full md:w-auto select-none rounded-2xl px-4 py-2 text-sm font-semibold transition ${
                  active === t.key
                    ? "bg-white shadow text-slate-900"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {active === t.key && (
                  <motion.span
                    layoutId="underline"
                    className="absolute inset-0 rounded-2xl"
                    style={{ boxShadow: "inset 0 0 0 2px rgba(99,102,241,0.25)" }}
                  />
                )}
                <span className="relative">{t.label}</span>
              </button>
            ))}
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8">
        <AnimatePresence mode="wait">
          {active === "cinderella" && (
            <motion.section
              key="cinderella"
              variants={fadeVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.25 }}
              className="grid gap-6 md:grid-cols-5"
            >
              <article className="md:col-span-3 space-y-4">
                <StoryHeader
                  title="Cinderella"
                  tagline="Kindness, courage, and a dash of magic."
                  imgSrc="images/cinderella.jpg"
                  imgAlt="Vintage illustration of Cinderella at the ball"
                />
                <Card title="Synopsis">
                  <p>
                    Cinderella lives with her stepmother and stepsisters who treat her cruelly. With the help of a Fairy Godmother, she attends a royal ball, but must leave before midnight. The Prince seeks the mysterious guest using a glass slipper; it fits Cinderella, revealing her true self and leading to a just, happy ending.
                  </p>
                </Card>
              </article>
            </motion.section>
          )}

          {active === "snowwhite" && (
            <motion.section
              key="snowwhite"
              variants={fadeVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.25 }}
              className="grid gap-6 md:grid-cols-5"
            >
              <article className="md:col-span-3 space-y-4">
                <StoryHeader
                  title="Snow White"
                  tagline="Jealousy, friendship, and the power of truth."
                  imgSrc="images/snow-white.webp"
                  imgAlt="Vintage illustration of Snow White with dwarfs"
                />
                <Card title="Synopsis">
                  <p>
                    A queen’s jealousy drives Snow White into the forest, where she finds refuge with seven dwarfs. The queen’s disguises and a poisoned apple nearly end Snow White’s life, but love and loyalty break the spell and justice prevails.
                  </p>
                </Card>
              </article>
            </motion.section>
          )}

          {active === "about" && (
            <motion.section
              key="about"
              variants={fadeVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.25 }}
              className="grid gap-6 md:grid-cols-3"
            >
              <Card title="About This SPA">
                <p>
                  This is a tiny Single-Page Application that presents two classic fairy tales with a clean, modern tab interface. It’s built with React, TailwindCSS, and Framer Motion.
                </p>
              </Card>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      <footer className="mx-auto max-w-5xl px-4 pb-10 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Fairy Tales Library • Built with React
      </footer>
    </div>
  );
}

function StoryHeader({ title, tagline, imgSrc, imgAlt }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow">
      <div className="grid md:grid-cols-2 gap-0">
        <div className="p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold">{title}</h2>
          <p className="mt-2 text-slate-600">{tagline}</p>
        </div>
        <div className="relative">
          <img
            src={imgSrc}
            alt={imgAlt}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}

function Card({ title, children }) {
  return (
    <section className="rounded-2xl bg-white p-5 md:p-6 shadow">
      <h3 className="text-lg md:text-xl font-semibold mb-2">{title}</h3>
      <div className="prose prose-slate max-w-none">{children}</div>
    </section>
  );
}
