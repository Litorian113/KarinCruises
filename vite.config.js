import adapter from '@sveltejs/adapter-node';
import { defineConfig } from 'vite';
import { sveltekit } from '@sveltejs/kit/vite';

export default defineConfig({
    plugins: [sveltekit({ adapter: adapter({ out: 'build' }) })],
    preview: { allowedHosts: ["all"] }
});
