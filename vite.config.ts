import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.svg', '.avif']);

function readPublicImages(subDir: string): string[] {
  const targetDir = path.resolve(__dirname, 'public', subDir);
  if (!fs.existsSync(targetDir)) return [];
  return fs
    .readdirSync(targetDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase()))
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b));
}

function publicMediaManifestPlugin(): Plugin {
  const virtualModuleId = 'virtual:abhyudaya-media';
  const resolvedVirtualModuleId = `\0${virtualModuleId}`;

  return {
    name: 'abhyudaya-public-media-manifest',
    resolveId(id) {
      if (id === virtualModuleId) return resolvedVirtualModuleId;
    },
    load(id) {
      if (id !== resolvedVirtualModuleId) return;
      const speakerFiles = readPublicImages('speakers');
      const sponsorFiles = readPublicImages('sponsors');
      const eventFiles = readPublicImages('events');
      return [
        `export const speakerFiles = ${JSON.stringify(speakerFiles)};`,
        `export const sponsorFiles = ${JSON.stringify(sponsorFiles)};`,
        `export const eventFiles = ${JSON.stringify(eventFiles)};`,
      ].join('\n');
    },
    closeBundle() {
      const distSwPath = path.resolve(__dirname, 'dist', 'sw.js');
      if (!fs.existsSync(distSwPath)) return;
      const version = `abhyudaya-2027-${Date.now()}`;
      const content = fs.readFileSync(distSwPath, 'utf8');
      fs.writeFileSync(
        distSwPath,
        content.replace(/__ABHYUDAYA_CACHE_VERSION__/g, version),
        'utf8'
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), publicMediaManifestPlugin()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:6000',
        changeOrigin: true,
      },
    },
  },
});
