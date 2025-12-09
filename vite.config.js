import { defineConfig } from 'vite'

export default defineConfig({
    base: '/', // Option 1: Main domain (username.github.io)
    build: {
        outDir: 'dist',
        assetsDir: 'assets',
    }
})
