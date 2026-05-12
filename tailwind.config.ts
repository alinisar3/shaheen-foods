import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brandOrange: "#ea580c", 
        brandNavy: "#020617", // Very dark navy for maximum visibility
        brandYellow: "#f59e0b",
      },
      boxShadow: {
        '3d': '0 20px 50px rgba(0, 0, 0, 0.1)',
      }
    },
  },
  plugins: [],
};
export default config;