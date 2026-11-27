/// <reference types="node" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { keycloakify } from 'keycloakify/vite-plugin';
import { fileURLToPath, URL } from 'node:url';

// Brand values are read from Keycloak's environment at runtime (no rebuild per customer).
export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  plugins: [
    react(),
    tailwindcss(),
    keycloakify({
      themeName: 'kit',
      accountThemeImplementation: 'none',
      environmentVariables: [
        { name: 'BRAND_NAME', default: '' },
        { name: 'BRAND_COLOR', default: '#2563eb' },
        { name: 'BRAND_TAGLINE', default: '' },
        { name: 'BRAND_LOGO_URL', default: '' },
        { name: 'BRAND_NOTICE', default: '' },
      ],
      keycloakVersionTargets: { '22-to-25': 'keycloak-kit-theme-kc22-25.jar', 'all-other-versions': 'keycloak-kit-theme.jar' },
    }),
  ],
});
