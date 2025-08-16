import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.ionic.starter',
  appName: 'appasistencias-ionic',
  webDir: 'dist',
  server: {
    allowNavigation: ['puce.estudioika.com'] // permite que el WebView acceda a tu API
  }
};


export default config;
