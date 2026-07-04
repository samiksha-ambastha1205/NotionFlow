/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        // Brush-style display face for a calligraphic, hand-lettered feel
        display: ["'Yuji Syuku'", "serif"],
        // Rounded, warm body face — friendly rather than corporate
        body: ["'Zen Maru Gothic'", "sans-serif"],
      },
      colors: {
        canvas: {
          light: "#F5EFDF",
          dark: "#161A13",
        },
        surface: {
          light: "#FFFDF6",
          dark: "#1F251A",
        },
        border: {
          light: "#E2D8BC",
          dark: "#333C29",
        },
        ink: {
          light: "#2C2A20",
          dark: "#EEE8D6",
        },
        muted: {
          light: "#867E64",
          dark: "#A6A187",
        },
        accent: {
          DEFAULT: "#4F7A5B",
          soft: "#E6EEE0",
          dark: "#8FBB98",
        },
        torii: {
          DEFAULT: "#BE5138",
          soft: "#F5E1D8",
        },
        star: "#D8A93B",
        success: "#5E8C61",
        danger: "#B84A3E",
      },
      borderRadius: {
        xl: "16px",
        "2xl": "26px",
        "3xl": "40px",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(44, 42, 32, 0.05), 0 4px 14px rgba(44, 42, 32, 0.07)",
        floating: "0 10px 30px rgba(44, 42, 32, 0.14)",
        paper: "inset 0 0 0 1px rgba(44,42,32,0.04), 0 6px 20px rgba(44,42,32,0.08)",
      },
      keyframes: {
        fadeIn: { "0%": { opacity: 0, transform: "translateY(4px)" }, "100%": { opacity: 1, transform: "translateY(0)" } },
        shimmer: { "0%": { backgroundPosition: "-500px 0" }, "100%": { backgroundPosition: "500px 0" } },
        drift: { "0%": { transform: "translateX(-6%)" }, "100%": { transform: "translateX(6%)" } },
        blink: { "0%, 92%, 100%": { transform: "scaleY(1)" }, "96%": { transform: "scaleY(0.08)" } },
        sway: { "0%, 100%": { transform: "rotate(-1.5deg)" }, "50%": { transform: "rotate(1.5deg)" } },
      },
      animation: {
        fadeIn: "fadeIn 0.3s ease-out",
        shimmer: "shimmer 1.6s linear infinite",
        driftSlow: "drift 26s ease-in-out infinite alternate",
        driftSlower: "drift 40s ease-in-out infinite alternate",
        blink: "blink 5.5s ease-in-out infinite",
        sway: "sway 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
