import { fileURLToPath, URL } from 'node:url';

import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import vueDevTools from 'vite-plugin-vue-devtools';

import AutoImport from 'unplugin-auto-import/vite';
import Components from 'unplugin-vue-components/vite';
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers';

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());

  return {
    plugins: [
      vue(),
      vueDevTools()
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
      extensions: ['.js', '.json', '.vue', '.ts'],
    },
    server: {
      host: '0.0.0.0',
      port: 5184,
      hmr: {
        host: 'localhost',
        port: 5184,
      },
      proxy: {
        '^/api': {
          target: 'https://calls-dev-153-1-beta.codnetwork.vip',
          changeOrigin: true,
          secure: false,
          rewrite: (path) => path.replace(/^\/api\//, '/api/v2/product-manager/'),
        }
      },
    },
    optimizeDeps: {},
    assetsInclude: ['**/*.xlsx']
  };
});
