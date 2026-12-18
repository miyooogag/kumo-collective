import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: { extend: { fontFamily: { cute: ["'Baloo 2'", "system-ui", "sans-serif"] } } },
  plugins: [],
} satisfies Config;
