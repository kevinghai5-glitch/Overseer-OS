import type { CapacitorConfig } from "@capacitor/cli";

const isProduction = process.env.NODE_ENV === "production";

const config: CapacitorConfig = {
  appId: "ai.overseer.os",
  appName: "Overseer OS",
  webDir: "out",
  server: {
    // Production: points to your deployed Vercel URL
    // Development: points to local Next.js server
    url: isProduction
      ? "https://overseer-os.vercel.app"
      : "http://localhost:3000",
    allowNavigation: ["overseer-os.vercel.app", "localhost:3000"],
    androidScheme: "https",
    cleartext: false,
  },
  ios: {
    contentInset: "always",
    scrollEnabled: true,
    allowsLinkPreview: false,
    handleApplicationNotifications: false,
    preferredContentMode: "mobile",
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      launchAutoHide: true,
      backgroundColor: "#0B0F1A",
      showSpinner: false,
      splashFullScreen: true,
      splashImmersive: true,
    },
    StatusBar: {
      style: "DARK",
      backgroundColor: "#0B0F1A",
    },
    PushNotifications: {
      presentationOptions: ["badge", "sound", "alert"],
    },
    Keyboard: {
      resize: "body",
      style: "DARK",
      resizeOnFullScreen: true,
    },
  },
};

export default config;
