import path from 'path';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      define: {
        'process.env.API_KEY': JSON.stringify('AIzaSyBETuX51_r2QUigi43UBarKhWou9gO9K18'),
        'process.env.GEMINI_API_KEY': JSON.stringify('AIzaSyBETuX51_r2QUigi43UBarKhWou9gO9K18')
      },
      server: {
        allowedHosts: ['dentsync.in']
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
