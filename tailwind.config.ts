import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        petrol: "#15333B",
        "petrol-d": "#0E2329",
        bone: "#F3EEE6",
        steel: "#5B7C85",
        amber: "#E08A2B",
        "amber-d": "#C5751B",
        ink: "#182022",
        mist: "#DFE6E4",
      },
      fontFamily: {
        display: ["var(--font-archivo)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      fontSize: {
        eyebrow: ["0.72rem", { lineHeight: "1.4", letterSpacing: "0.24em" }],
      },
      maxWidth: {
        content: "1160px",
      },
      borderRadius: {
        card: "16px",
      },
      boxShadow: {
        soft: "0 6px 22px rgba(21,51,59,0.06)",
        lift: "0 24px 60px -26px rgba(21,51,59,0.30)",
        amber: "0 14px 34px -12px rgba(224,138,43,0.42)",
      },
      keyframes: {
        nodePulse: {
          "0%, 100%": { opacity: "0.35", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.35)" },
        },
      },
      animation: {
        nodePulse: "nodePulse 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
