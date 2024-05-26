import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.dcc.osheasales',
  appName: 'Ojb Sales App',
  webDir: 'www',
  
  bundledWebRuntime: false,
  server: {
    androidScheme: 'http',
    cleartext: true,
    allowNavigation: [
      "http://13.234.149.108/ismsapi/*", "http://43.205.100.83/ismsapi/*",
      "http://65.1.214.209/ismsapi/*", "http://localhost:9092/*"
      
    ]
  }
  
};

export default config;
