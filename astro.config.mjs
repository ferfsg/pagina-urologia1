import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import keystatic from '@keystatic/astro';

// El editor solo se activa en tu computadora (npm run dev) o cuando hay un repositorio de GitHub configurado.
const editor = process.argv.includes('dev') || Boolean(process.env.PUBLIC_KEYSTATIC_GITHUB_REPO);

export default defineConfig({
  adapter: editor ? vercel() : undefined,
  integrations: editor ? [react(), markdoc(), keystatic()] : [],
});
