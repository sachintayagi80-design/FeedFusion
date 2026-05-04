import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: 'class', // Add this line exactly
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  // ... rest of config
};
export default config;