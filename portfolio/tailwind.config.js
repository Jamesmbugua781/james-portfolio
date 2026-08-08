/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0A0B0A",
        surface: "#131513",
        elevated: "#1B1E1B",
        border: "#262A26",
        ink: "#EDEEE9",
        muted: "#9A9E96",
        amber: {
          DEFAULT: "#C98F4A",
          soft: "#E0AD73"
        },
        sage: {
          DEFAULT: "#7C9885",
          soft: "#9DB8A5"
        }
      },
      fontFamily: {
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
        sans: ["Inter", "system-ui", "sans-serif"]
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" }
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      },
      animation: {
        blink: "blink 1s step-end infinite",
        fadeUp: "fadeUp 0.7s ease-out forwards"
      }
    }
  },
  plugins: []
};
