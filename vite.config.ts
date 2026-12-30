import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' — чтобы собранная книга открывалась и на обычном статическом хостинге,
// не только в корне домена.
export default defineConfig({
  plugins: [react()],
  base: './',
});