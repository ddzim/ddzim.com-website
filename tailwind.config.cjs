module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0a0b10",
        carbon: "#101218",
        steel: "#131722",
        mist: "#b7c0d1",
        glow: "#7c4dff",
        neon: "#3ef7d5",
        blush: "#f562ff",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "Inter", "sans-serif"],
      },
      boxShadow: {
        neon: "0 0 0 1px rgba(124, 77, 255, 0.4), 0 20px 40px rgba(124, 77, 255, 0.25)",
        glow: "0 0 35px rgba(62, 247, 213, 0.25)",
      },
      backgroundImage: {
        "radial-glow":
          "radial-gradient(circle at 20% 20%, rgba(124, 77, 255, 0.35), transparent 35%), radial-gradient(circle at 80% 10%, rgba(62, 247, 213, 0.25), transparent 40%), radial-gradient(circle at 50% 70%, rgba(245, 98, 255, 0.22), transparent 45%)",
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        shimmer: "shimmer 10s linear infinite",
      },
    },
  },
  plugins: [],
};
