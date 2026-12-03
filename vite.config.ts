import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
          for (const staticFile of [
            'styles.css',
            'script.js',
            'logo.svg',
            'llms.txt',
            'llms-full.txt',
            'robots.txt',
            'sitemap.xml',
            '_headers',
          ]) {
            const srcFile = path.resolve(__dirname, staticFile);
            const destFile = path.resolve(distDir, staticFile);
            if (fs.existsSync(distDir) && fs.existsSync(srcFile)) {
              fs.copyFileSync(srcFile, destFile);
            }
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          openDematAccount: path.resolve(__dirname, 'open-demat-account/index.html'),
          equityResearchReports: path.resolve(__dirname, 'equity-research-reports/index.html'),
          discountVsFull: path.resolve(__dirname, 'discount-broker-vs-full-service-broker/index.html'),
          dematAccountCharges: path.resolve(__dirname, 'demat-account-charges/index.html'),
          about: path.resolve(__dirname, 'about/index.html'),
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
