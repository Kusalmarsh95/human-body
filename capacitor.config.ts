import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.anatomyar.school',
  appName: 'AnatomyAR 3D',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
  plugins: {
    Preferences: {
      group: 'AnatomyARPreferences',
    },
  },
};

export default config;
