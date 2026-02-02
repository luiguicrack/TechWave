<template>
  <div class="bg-gray-900 text-gray-100 overflow-hidden">

    <!-- HERO -->
    <section class="relative min-h-screen flex items-center bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800">
      <div class="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1518770660439-4636190af475')] bg-cover bg-center"></div>

      <div class="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        <!-- TEXTO -->
        <div>
          <span class="inline-block mb-4 px-4 py-1 text-sm bg-blue-600/20 text-blue-400 rounded-full">
            Innovación • Tecnología • Seguridad
          </span>

          <h1 class="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            Impulsamos tu
            <span class="text-blue-500">transformación digital</span>
          </h1>

          <p class="text-gray-400 mb-8 text-lg max-w-xl">
            Diseñamos y desarrollamos soluciones tecnológicas modernas,
            seguras y escalables que optimizan procesos y generan impacto real.
          </p>

          <div class="flex gap-4 mb-10">
            <NuxtLink
              to="/services"
              class="px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-xl font-semibold transition"
            >
              Explorar servicios
            </NuxtLink>

            <NuxtLink
              to="/contact"
              class="px-8 py-4 border border-gray-600 hover:border-blue-500 rounded-xl transition"
            >
              Contáctanos
            </NuxtLink>
          </div>

          <!-- STATS -->
          <div class="flex gap-8">
            <div>
              <h3 class="text-3xl font-bold text-blue-500">+50</h3>
              <p class="text-gray-400 text-sm">Proyectos</p>
            </div>
            <div>
              <h3 class="text-3xl font-bold text-blue-500">100%</h3>
              <p class="text-gray-400 text-sm">Compromiso</p>
            </div>
            <div>
              <h3 class="text-3xl font-bold text-blue-500">24/7</h3>
              <p class="text-gray-400 text-sm">Soporte</p>
            </div>
          </div>
        </div>

        <!-- MOCKUP -->
        <div class="hidden md:block relative">
          <img
            src="https://images.unsplash.com/photo-1555949963-aa79dcee981c"
            alt="Dashboard"
            class="rounded-3xl shadow-2xl border border-gray-700"
          />
          <div class="absolute -bottom-6 -right-6 bg-blue-600 text-white px-6 py-3 rounded-xl shadow-lg">
            Tecnología moderna
          </div>
        </div>

      </div>
    </section>

    <!-- SOBRE NOSOTROS (RESUMIDO, NO DUPLICA ABOUT) -->
    <section class="py-24 bg-gray-950">
      <div class="max-w-6xl mx-auto px-6 text-center">
        <h2 class="text-4xl font-bold mb-6">
          Creamos soluciones con
          <span class="text-blue-500">propósito</span>
        </h2>
        <p class="text-gray-400 max-w-3xl mx-auto text-lg">
          Nuestro enfoque combina diseño, tecnología y estrategia
          para ofrecer plataformas digitales eficientes y seguras.
        </p>
      </div>
    </section>

    <!-- PROCESO (TIMELINE VISUAL) -->
    <section class="py-24 bg-gray-900">
      <div class="max-w-6xl mx-auto px-6">
        <h2 class="text-4xl font-bold text-center mb-20">
          Nuestro <span class="text-blue-500">Proceso</span>
        </h2>

        <div class="relative grid md:grid-cols-4 gap-10">
          <div class="absolute top-1/2 left-0 right-0 h-1 bg-gray-700 hidden md:block"></div>

          <div class="relative bg-gray-800 p-8 rounded-2xl text-center hover:-translate-y-2 transition">
            <div class="text-4xl mb-4">🧠</div>
            <h3 class="font-semibold mb-2">Análisis</h3>
            <p class="text-gray-400 text-sm">Identificamos necesidades y objetivos.</p>
          </div>

          <div class="relative bg-gray-800 p-8 rounded-2xl text-center hover:-translate-y-2 transition">
            <div class="text-4xl mb-4">🎨</div>
            <h3 class="font-semibold mb-2">Diseño</h3>
            <p class="text-gray-400 text-sm">UX/UI moderno y funcional.</p>
          </div>

          <div class="relative bg-gray-800 p-8 rounded-2xl text-center hover:-translate-y-2 transition">
            <div class="text-4xl mb-4">⚙️</div>
            <h3 class="font-semibold mb-2">Desarrollo</h3>
            <p class="text-gray-400 text-sm">Código limpio y escalable.</p>
          </div>

          <div class="relative bg-gray-800 p-8 rounded-2xl text-center hover:-translate-y-2 transition">
            <div class="text-4xl mb-4">🚀</div>
            <h3 class="font-semibold mb-2">Lanzamiento</h3>
            <p class="text-gray-400 text-sm">Entrega y soporte continuo.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- SERVICIOS -->
    <section class="py-24 bg-gray-950">
      <div class="max-w-6xl mx-auto px-6 text-center">
        <h2 class="text-4xl font-bold mb-16">
          Servicios <span class="text-blue-500">Destacados</span>
        </h2>

        <div class="grid sm:grid-cols-2 md:grid-cols-3 gap-10">
          <div class="bg-gray-800 p-10 rounded-2xl hover:scale-105 hover:bg-gray-700 transition">
            <h3 class="text-xl font-semibold mb-4 text-blue-400">💻 Desarrollo Web</h3>
            <p class="text-gray-400">
              Aplicaciones modernas, rápidas y responsivas.
            </p>
          </div>

          <div class="bg-gray-800 p-10 rounded-2xl hover:scale-105 hover:bg-gray-700 transition">
            <h3 class="text-xl font-semibold mb-4 text-blue-400">🔐 Seguridad Digital</h3>
            <p class="text-gray-400">
              Protección de datos y buenas prácticas.
            </p>
          </div>

          <div class="bg-gray-800 p-10 rounded-2xl hover:scale-105 hover:bg-gray-700 transition">
            <h3 class="text-xl font-semibold mb-4 text-blue-400">☁️ Cloud & DevOps</h3>
            <p class="text-gray-400">
              Infraestructura escalable y confiable.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA FINAL -->
    <section class="py-24 bg-gradient-to-r from-blue-600 to-blue-700 text-center">
      <h2 class="text-4xl font-bold mb-6">
        Lleva tu idea al siguiente nivel
      </h2>
      <p class="mb-10 text-blue-100 text-lg">
        Estamos listos para ayudarte a construir soluciones digitales.
      </p>

      <NuxtLink
        to="/contact"
        class="px-12 py-4 bg-gray-900 hover:bg-gray-800 rounded-xl font-semibold transition"
      >
        Hablemos
      </NuxtLink>
    </section>

  </div>
</template>
