// Environment configuration
export const config = {
  googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || 'AIzaSyAq8k6EjPdNXIEboQEHHFL-20jgTmKNHIA',
  appName: import.meta.env.VITE_APP_NAME || 'On Notice',
  appVersion: import.meta.env.VITE_APP_VERSION || '1.0.0',
  adminEmail: import.meta.env.VITE_ADMIN_EMAIL || 'admin@onnotice.app',
  isDevelopment: import.meta.env.DEV,
  isProduction: import.meta.env.PROD,
};

// Validate required environment variables in production
if (config.isProduction && !import.meta.env.VITE_GOOGLE_MAPS_API_KEY) {
  console.warn('Warning: VITE_GOOGLE_MAPS_API_KEY not set in production environment');
}