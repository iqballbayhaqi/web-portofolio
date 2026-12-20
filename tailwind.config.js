/** @type {import('tailwindcss').Config} */
const data = require("./data.json");

// The cards build class names from data.json colours at render time
// (`bg-${project.color}`), which Tailwind's scanner cannot see. The old site got
// away with it because the Tailwind CDN compiled classes in the browser; here
// every class those templates can produce is listed up front, from the same
// data.json, so adding a project with a new colour still works.
const tint = (c) => c.replace("-500", "-400");

const colorClasses = (c) => {
  const t = tint(c);
  return [
    `bg-${c}`, `bg-${c}/10`, `bg-${c}/20`,
    `from-${c}/20`, `via-${c}/10`,
    `ring-${c}/20`,
    `border-${c}/20`, `border-${c}/30`,
    `hover:border-${c}/30`, `hover:bg-${c}`,
    `group-hover:bg-${c}/20`,
    `text-${t}`, `hover:text-${t}`, `group-hover:text-${t}`,
  ];
};

const hexClasses = (hex) => [`hover:border-[${hex}]/50`, `group-hover:text-[${hex}]`];

const colors = new Set(
  [...(data.portfolio || []), ...(data.experience || []), ...(data.education || [])]
    .map((item) => item.color)
    .filter(Boolean),
);

const safelist = [
  ...[...colors].flatMap(colorClasses),
  ...(data.hirePlatforms || []).map((p) => p.color).filter(Boolean).flatMap(hexClasses),
];

module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  safelist,
  theme: {
    extend: {
      colors: {
        // Theme tokens live in app/globals.css (:root and [data-theme="light"]).
        dark: "rgb(var(--surface-rgb) / <alpha-value>)",
        "dark-light": "rgb(var(--surface-raised-rgb) / <alpha-value>)",
        accent: "rgb(var(--accent-rgb) / <alpha-value>)",
        "accent-dim": "var(--accent-dim)",
        "text-primary": "var(--ink)",
        "text-secondary": "rgb(var(--muted-rgb) / <alpha-value>)",
      },
      fontFamily: {
        display: ["Clash Display", "sans-serif"],
        body: ["Satoshi", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
