import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import {
  routeSeoMap,
  SITE_IMAGE_ALT,
  SITE_IMAGE_URL,
  SITE_URL,
  type RouteSeoConfig,
} from './src/data/seo';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderSeoHead(seo: RouteSeoConfig): string {
  const title = escapeHtml(seo.title);
  const description = escapeHtml(seo.description);
  const robots = escapeHtml(seo.robots);
  const ogUrl = escapeHtml(seo.canonicalUrl ?? `${SITE_URL}${seo.path}`);
  const imageUrl = escapeHtml(SITE_IMAGE_URL);
  const imageAlt = escapeHtml(SITE_IMAGE_ALT);

  const lines = [
    `<title>${title}</title>`,
    `    <meta name="description" content="${description}" />`,
    `    <meta name="robots" content="${robots}" />`,
  ];

  if (seo.canonicalUrl) {
    lines.push(`    <link rel="canonical" href="${escapeHtml(seo.canonicalUrl)}" />`);
  }

  lines.push(
    `    <meta property="og:type" content="${seo.ogType}" />`,
    `    <meta property="og:site_name" content="Suryansh Gupta" />`,
    `    <meta property="og:locale" content="en_IN" />`,
    `    <meta property="og:title" content="${title}" />`,
    `    <meta property="og:description" content="${description}" />`,
    `    <meta property="og:url" content="${ogUrl}" />`,
    `    <meta property="og:image" content="${imageUrl}" />`,
    `    <meta property="og:image:type" content="image/jpeg" />`,
    `    <meta property="og:image:width" content="460" />`,
    `    <meta property="og:image:height" content="575" />`,
    `    <meta property="og:image:alt" content="${imageAlt}" />`,
    `    <meta name="twitter:card" content="summary" />`,
    `    <meta name="twitter:title" content="${title}" />`,
    `    <meta name="twitter:description" content="${description}" />`,
    `    <meta name="twitter:image" content="${imageUrl}" />`,
    `    <meta name="twitter:image:alt" content="${imageAlt}" />`,
  );

  if (seo.jsonLd) {
    const serialized = JSON.stringify(seo.jsonLd).replace(/</g, '\\u003c');
    lines.push(`    <script id="seo-jsonld" type="application/ld+json">${serialized}</script>`);
  }

  return lines.join('\n');
}

function injectRouteSeo(template: string, seo: RouteSeoConfig, keepMarkers: boolean): string {
  const markerPattern = /<!-- SEO_HEAD_START -->[\s\S]*?<!-- SEO_HEAD_END -->/;
  if (!markerPattern.test(template)) {
    throw new Error('SEO_HEAD markers not found in HTML template');
  }
  const rendered = renderSeoHead(seo);
  const replacement = keepMarkers
    ? `<!-- SEO_HEAD_START -->\n    ${rendered}\n    <!-- SEO_HEAD_END -->`
    : rendered;
  return template.replace(markerPattern, replacement);
}

function seoStaticPagesPlugin(): Plugin {
  return {
    name: 'seo-static-pages',
    transformIndexHtml(html) {
      return injectRouteSeo(html, routeSeoMap.home, true);
    },
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      const indexPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;

      const template = fs.readFileSync(indexPath, 'utf-8');
      for (const seo of Object.values(routeSeoMap)) {
        if (!seo.outputFile) continue;
        const outputPath = path.join(distDir, seo.outputFile);
        const pageHtml = injectRouteSeo(template, seo, false);
        fs.writeFileSync(outputPath, pageHtml, 'utf-8');
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), seoStaticPagesPlugin()],
});
