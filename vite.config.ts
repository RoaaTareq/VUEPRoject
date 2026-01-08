import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'  // <-- import Vue plugin
import path from 'path'

export default defineConfig({
  plugins: [vue()],  // <-- add the plugin here
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  }
})
