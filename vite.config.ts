import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(() => ({
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
  plugins: [react()],
  // ImportMeta env exposure is automatic for vars prefixed with VITE_
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    }
  }
}));
