import { defineConfig } from 'vite'

export default defineConfig({
    base: '/', // Reverted for Vercel (serves from root)
    build: {
        outDir: 'dist',
        assetsDir: 'assets',
        rollupOptions: {
            input: {
                main: 'index.html',
                project: 'project/index.html',
            },
        },
    }
})
