<template>
  <footer class="bg-gradient-to-b from-gray-950 to-gray-900 text-gray-300">

    <!-- TOP -->
    <section class="max-w-7xl mx-auto px-6 py-20 grid gap-12 md:grid-cols-4">

      <!-- BRAND -->
      <div>
        <h2 class="text-3xl font-extrabold text-white mb-4">
          Tech<span class="text-blue-500">Wave</span>
        </h2>
        <p class="text-gray-400 leading-relaxed mb-6">
          Creamos soluciones digitales modernas, seguras y escalables para el
          mundo actual.
        </p>

        <!-- SOCIAL -->
        <div class="flex gap-4">
          <a href="#" class="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-blue-600 transition">
            🐦
          </a>
          <a href="#" class="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-blue-600 transition">
            💼
          </a>
          <a href="#" class="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-blue-600 transition">
            📸
          </a>
        </div>
      </div>

      <!-- NAV -->
      <div>
        <h3 class="text-lg font-semibold text-white mb-5">
          Navegación
        </h3>
        <ul class="space-y-3">
          <li><NuxtLink to="/" class="hover:text-white transition">Inicio</NuxtLink></li>
          <li><NuxtLink to="/about" class="hover:text-white transition">Nosotros</NuxtLink></li>
          <li><NuxtLink to="/services" class="hover:text-white transition">Servicios</NuxtLink></li>
          <li><NuxtLink to="/contact" class="hover:text-white transition">Contacto</NuxtLink></li>
        </ul>
      </div>

      <!-- SERVICES -->
      <div>
        <h3 class="text-lg font-semibold text-white mb-5">
          Servicios
        </h3>
        <ul class="space-y-3 text-gray-400">
          <li>Desarrollo Web</li>
          <li>Aplicaciones Modernas</li>
          <li>Seguridad Digital</li>
          <li>Consultoría Tecnológica</li>
        </ul>
      </div>

      <!-- CONTACT / CTA -->
      <div>
        <h3 class="text-lg font-semibold text-white mb-5">
          Contáctanos
        </h3>

        <ul class="space-y-3 text-gray-400 mb-6">
          <li>📧 contacto@techwave.com</li>
          <li>📞 +57 300 000 0000</li>
          <li>📍 Colombia</li>
        </ul>

        <NuxtLink
          to="/contact"
          class="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg
                 font-semibold text-white transition"
        >
          Escríbenos
        </NuxtLink>
      </div>

    </section>

    <!-- BOTTOM -->
    <section class="border-t border-gray-800">
      <div class="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 gap-4">
        <p>
          © 2026 TechWave. Todos los derechos reservados.
        </p>

        <div class="flex gap-6">
          <a href="#" class="hover:text-white transition">Privacidad</a>
          <a href="#" class="hover:text-white transition">Términos</a>
          <a href="#" class="hover:text-white transition">Soporte</a>
        </div>
      </div>
    </section>

  </footer>
</template>
