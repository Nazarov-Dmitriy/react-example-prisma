import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import autoprefixer from 'autoprefixer'
import { defineConfig, loadEnv } from 'vite'
import { parsePublicEnv } from './src/lib/parsePublicEnv'

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), '')
    const publicEnv = parsePublicEnv(env)

    return {
        plugins: [react(), tailwindcss()],
        server: {
            port: +env.PORT,
        },
        css: {
            postcss: {
                plugins: [autoprefixer({})],
            },
        },
        define: {
            'process.env': publicEnv,
        },
        preview: {
            port: +env.PORT,
        },
        resolve: {
            alias: {
                '.prisma/client/index-browser': '../node_modules/.prisma/client/index-browser.js',
            },
        },
    }
})
