import tailwindcss from '@tailwindcss/vite';
import wails from '@wailsio/runtime/plugins/vite';
import { defineConfig } from 'vite';
import solid from 'vite-plugin-solid';

export default defineConfig({
	plugins: [solid(), tailwindcss(), wails('./bindings')],
	resolve: {
		tsconfigPaths: true
	},
	optimizeDeps: {
		include: ['lucide-solid']
	}
});
