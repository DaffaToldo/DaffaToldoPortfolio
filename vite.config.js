import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function adminStaticRewrite() {
  const rewrite = (req, _res, next) => {
    if (req.url === '/admin' || req.url === '/admin/') {
      req.url = '/admin/index.html';
    }
    next();
  };
  return {
    name: 'admin-static-rewrite',
    configureServer(server) {
      server.middlewares.use(rewrite);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite);
    },
  };
}

export default defineConfig({
  plugins: [react(), adminStaticRewrite()],
});
