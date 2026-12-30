import {defineConfig} from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({site:'https://tuofuxcl.com',trailingSlash:'always',integrations:[sitemap()]});
