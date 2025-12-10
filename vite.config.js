// vite.config.js
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => {
    // 1. Check if the current environment is 'production' (which 'npm run build' and 'npm run deploy' use)
    const isProduction = mode === 'production';
    
    // 2. Set the base path conditionally
    // '/' for local dev, '/my_portfolio/' for production build
    const base = isProduction ? '/my_portfolio/' : '/';

    // ... rest of your code ...
    return {
        // Use the conditional base path
        base, 
        
        plugins: [react(), tailwindcss()],
        
        server: {
            // ... rest of your server config
        },
    };
});