import { defineConfig, type Plugin, type ResolvedConfig } from 'vite';

const inlineDynamicImportsCompat = (): Plugin => ({
  name: 'inline-dynamic-imports-compat',
  configResolved(config: ResolvedConfig) {
    const output = config.build.rollupOptions.output;
    const outputs = Array.isArray(output) ? output : [output];

    for (const outputOptions of outputs) {
      if (outputOptions && 'inlineDynamicImports' in outputOptions) {
        const rolldownOutputOptions = outputOptions as Record<string, unknown>;

        delete rolldownOutputOptions.inlineDynamicImports;
        rolldownOutputOptions.codeSplitting = false;
      }
    }
  },
});

// https://vitejs.dev/config
export default defineConfig({
  resolve: {
    alias: {
      '@': new URL('./src', import.meta.url).pathname,
    },
  },
  plugins: [inlineDynamicImportsCompat()],
});
