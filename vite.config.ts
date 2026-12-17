import react from '@vitejs/plugin-react'
import dts from 'vite-plugin-dts'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    react(),
    dts({
      entryRoot: 'src',
      outDirs: 'dist',
      include: ['src/index.ts', 'src/components'],
      exclude: ['**/*.stories.tsx', '**/*.test.tsx'],
      insertTypesEntry: true,
      tsconfigPath: './tsconfig.app.json',
    }),
  ],
  css: {
    modules: {
      generateScopedName: 'ow-[name]_[local]__[hash:base64:5]',
    },
  },
  publicDir: false,
  build: {
    lib: {
      entry: 'src/index.ts',
      name: 'OneWaveUI',
      formats: ['es', 'cjs'],
      fileName: (format) => `one-wave-ui.${format}.js`,
      cssFileName: 'one-wave-ui',
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
    },
    sourcemap: true,
    emptyOutDir: true,
  },
})
