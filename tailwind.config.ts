// Tailwind v4: theme configuration lives in app/globals.css via @theme {}
// This file is kept for IDE tooling compatibility only.
import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
}

export default config
