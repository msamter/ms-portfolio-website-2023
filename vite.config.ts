import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

interface StaticRouteMeta {
  route: string;
  title: string;
  description: string;
}

const STATIC_ROUTES: StaticRouteMeta[] = [
  {
    route: 'work',
    title: 'Work — Micah Samter | UX Portfolio',
    description:
      'Selected UX research, mobile app, and website redesign case studies by Micah Samter.',
  },
  {
    route: 'about',
    title: 'About — Micah Samter | UX Portfolio',
    description:
      'About Micah Samter, UX Generalist in Atlanta, Georgia focused on user research, accessibility, and user-centered design.',
  },
  {
    route: 'contact',
    title: 'Contact — Micah Samter | UX Portfolio',
    description:
      'Get in touch with Micah Samter to discuss UX research, product design, and accessibility projects.',
  },
  {
    route: 'casestudy1',
    title: 'WellRead Case Study — Micah Samter | UX Portfolio',
    description:
      'WellRead mobile app UX case study by Micah Samter — user research, wireframes, prototype iterations, and interactive Figma demo.',
  },
  {
    route: 'casestudy2',
    title: 'Backpack Buddies Case Study — Micah Samter | UX Portfolio',
    description:
      'Backpack Buddies non-profit website UI redesign case study by Micah Samter — accessibility research, branding, and Figma prototype.',
  },
  {
    route: 'casestudy3',
    title: 'Department of Energy Case Study — Micah Samter | UX Portfolio',
    description:
      'Department of Energy (Energy.gov) website UI redesign case study by Micah Samter focused on user experience and accessibility.',
  },
];

function escapeAttr(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function withRouteMeta(baseHtml: string, meta: StaticRouteMeta): string {
  const safeTitle = escapeHtml(meta.title);
  const safeTitleAttr = escapeAttr(meta.title);
  const safeDescAttr = escapeAttr(meta.description);

  return baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta name="description" content="[^"]*">/,
      `<meta name="description" content="${safeDescAttr}">`
    )
    .replace(
      /<meta property="og:title" content="[^"]*">/,
      `<meta property="og:title" content="${safeTitleAttr}">`
    )
    .replace(
      /<meta property="og:description" content="[^"]*">/,
      `<meta property="og:description" content="${safeDescAttr}">`
    );
}

function spaStaticRoutesPlugin(): Plugin {
  let outDir = 'dist';

  return {
    name: 'spa-static-routes',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const indexPath = path.join(outDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;

      const baseHtml = fs.readFileSync(indexPath, 'utf8');

      // GitHub Pages and generic static host SPA fallback
      fs.writeFileSync(path.join(outDir, '404.html'), baseHtml, 'utf8');

      // Generate real HTML entry points for every clean route and legacy .html route
      for (const routeMeta of STATIC_ROUTES) {
        const html = withRouteMeta(baseHtml, routeMeta);
        const routeDir = path.join(outDir, routeMeta.route);
        fs.mkdirSync(routeDir, { recursive: true });
        fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf8');
        fs.writeFileSync(
          path.join(outDir, `${routeMeta.route}.html`),
          html,
          'utf8'
        );
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), spaStaticRoutesPlugin()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    hmr: false,
  },
  preview: {
    host: '0.0.0.0',
    port: 3000,
  },
});
