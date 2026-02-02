// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  srcDir: 'app/', // Esto asegura que busque todo dentro de la carpeta /app
  modules: ['@nuxtjs/tailwindcss'],
  
  // ¡ESTA ES LA PIEZA QUE FALTA!
  css: ['~/assets/css/tailwind.css'],
})