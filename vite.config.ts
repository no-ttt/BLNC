import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  base: '/BLNC/',
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  build: {
    rollupOptions: {
      input: {
        home: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'pages/about/index.html'),
        healthColumn: resolve(__dirname, 'pages/health-column/index.html'),
        nutritionCenter: resolve(__dirname, 'pages/nutrition-center/index.html'),
        productDetail: resolve(__dirname, 'pages/product/index.html'),
        purchase: resolve(__dirname, 'pages/purchase/index.html'),
        reviews: resolve(__dirname, 'pages/reviews/index.html'),
        contact: resolve(__dirname, 'pages/contact/index.html'),
      },
    }
  }
});
