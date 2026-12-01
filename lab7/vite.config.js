import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  devtools: {
    apply: 'serve',
  },
  plugins: [react()],
  base: '/frontend-labs/lab7/dist/',
});
