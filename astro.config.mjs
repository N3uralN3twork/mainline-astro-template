// @ts-check
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import starlight from '@astrojs/starlight';
import starlightThemeGalaxy from 'starlight-theme-galaxy'

// https://astro.build/config
export default defineConfig({
  site: "https://neuralnetwork1107.com",
  integrations: [starlight({
      title: "My Wonderful Portfolio",
      description: "A showcase of my projects and skills.",
      tableOfContents: true,
      expressiveCode: true,
      plugins: [starlightThemeGalaxy()]
    }),
    mdx(), sitemap(), react()
  ],
  output: "static",
  markdown: {
    syntaxHighlight: "prism",
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
