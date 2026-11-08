/// <reference types="vitest/config" />
import legacy from '@vitejs/plugin-legacy';
import react from '@vitejs/plugin-react';
import browserslistToEsbuild from 'browserslist-to-esbuild';
import { defineConfig } from 'vite';
import { imagetools } from 'vite-imagetools';
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer';
import svgr from 'vite-plugin-svgr';

// https://vite.dev/config/
export default defineConfig({
	resolve: {
		tsconfigPaths: true,
	},
	build: {
		target: browserslistToEsbuild(),
		rolldownOptions: {
			output: {
				minify: {
					compress: { dropConsole: true },
				},
				manualChunks: (id) => {
					if (id.includes('node_modules')) {
						return 'vendor';
					}
				},
			},
		},
	},
	plugins: [
		react(),
		imagetools(),
		ViteImageOptimizer({
			test: /\.(jpe?g|png|gif|tiff)$/i,
			png: {
				quality: 80,
			},
			jpeg: {
				quality: 80,
			},
			jpg: {
				quality: 80,
			},
		}),
		svgr(),
		legacy({
			renderLegacyChunks: false,
			modernPolyfills: true,
			modernTargets: [
				'chrome >= 92',
				'firefox >= 90',
				'opera >= 78',
				'edge >= 92',
				'safari >= 15',
			],
		}),
	],
	test: {
		environment: 'jsdom',
		globals: true,
		setupFiles: ['./src/test/setup.ts'],
	},
});
