import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  server: {
    // El navegador guarda los datos por dirección. Con otro puerto, mis postulaciones no aparecerían.
    port: 5181,
    strictPort: true,
  },
});
