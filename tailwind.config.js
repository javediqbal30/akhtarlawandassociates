/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // Brand palette taken from the ALA logo: deep navy + royal blue,
      // with a restrained gold accent. Token names are kept from the first
      // design so every component picks up the new palette automatically.
      colors: {
        ink: "#040B1F", // deepest navy, dark section base
        forest: {
          DEFAULT: "#0A2A78", // logo navy
          light: "#1F46B0", // royal blue
          dark: "#061B52",
        },
        lime: {
          DEFAULT: "#D4AF37", // gold accent
          soft: "#F1DFA0",
        },
        azure: {
          DEFAULT: "#3D8BFD", // bright companion to the logo navy
          light: "#8CC8FF",
          dark: "#1F5FD1",
        },
        paper: "#F6F7FB",
        sage: "#A9B6D3",
        stone: "#5B6680",
      },
      fontFamily: {
        display: ["'Inter Tight'", "sans-serif"],
        body: ["'Inter Tight'", "sans-serif"],
      },
      backgroundImage: {
        "navy-gradient":
          "linear-gradient(160deg, #040B1F 0%, #081E5C 55%, #0A2A78 100%)",
        "royal-gradient": "linear-gradient(135deg, #0A2A78 0%, #1F46B0 100%)",
        "gold-gradient":
          "linear-gradient(135deg, #F3DC8E 0%, #D4AF37 50%, #B38A1F 100%)",
        "ledger-lines":
          "repeating-linear-gradient(to bottom, transparent, transparent 39px, rgba(169,182,211,0.35) 40px)",
        noise:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        gold: "0 10px 30px -10px rgba(212, 175, 55, 0.55)",
        navy: "0 20px 45px -20px rgba(10, 42, 120, 0.45)",
      },
      keyframes: {
        stamp: {
          "0%": { transform: "scale(2.2) rotate(-18deg)", opacity: "0" },
          "60%": { transform: "scale(0.94) rotate(-8deg)", opacity: "1" },
          "80%": { transform: "scale(1.04) rotate(-10deg)" },
          "100%": { transform: "scale(1) rotate(-8deg)", opacity: "1" },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        shine: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        stamp: "stamp 0.7s cubic-bezier(.2,.8,.2,1) forwards",
        float: "float 6s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};
