// vite.config.js
import { defineConfig } from 'vite'
import vituum from 'vituum'
import pug from '@vituum/vite-plugin-pug'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
    plugins: [
        tailwindcss(),
        vituum(),
        pug({
            reload: true,
            root: './src/pages',
            globals: {
                siteName: ''
            }
        })
    ]
})