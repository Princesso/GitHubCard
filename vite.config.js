import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  oxc: {
    jsx: 'automatic',
  },
  test: {
    environment: 'jsdom',
    globals: true,
  },
});
