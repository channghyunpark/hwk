import { defineConfig } from 'vite'

export default defineConfig({
    base: '/chp/', // Updated to match repository name 'chp'
    build: {
        outDir: 'dist',
        assetsDir: 'assets',
    }
})
