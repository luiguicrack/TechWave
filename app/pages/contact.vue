<template>
  <section class="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-100 py-24">
    <div class="max-w-6xl mx-auto px-6">

      <!-- TÍTULO -->
      <div class="text-center mb-16">
        <h1 class="text-4xl md:text-5xl font-extrabold mb-4">
          Contácta<span class="text-blue-500">nos</span>
        </h1>
        <p class="text-gray-400 max-w-2xl mx-auto">
          ¿Tienes preguntas o deseas más información? Escríbenos y te responderemos lo antes posible.
        </p>
      </div>

      <!-- CONTENIDO -->
      <div class="grid md:grid-cols-2 gap-12">

        <!-- INFO -->
        <div class="space-y-8">
          <div class="bg-gray-800 p-6 rounded-xl shadow-lg">
            <h3 class="text-xl font-semibold mb-2 text-blue-400">📍 Ubicación</h3>
            <p class="text-gray-300">Colombia</p>
          </div>

          <div class="bg-gray-800 p-6 rounded-xl shadow-lg">
            <h3 class="text-xl font-semibold mb-2 text-blue-400">📧 Email</h3>
            <p class="text-gray-300">contacto@techwave.com</p>
          </div>

          <div class="bg-gray-800 p-6 rounded-xl shadow-lg">
            <h3 class="text-xl font-semibold mb-2 text-blue-400">📞 Teléfono</h3>
            <p class="text-gray-300">+57 300 000 0000</p>
          </div>

          <div class="bg-gray-800 p-6 rounded-xl shadow-lg">
            <h3 class="text-xl font-semibold mb-2 text-blue-400">⏰ Horario</h3>
            <p class="text-gray-300">Lunes a Viernes · 8:00 AM – 6:00 PM</p>
          </div>
        </div>

        <!-- FORMULARIO -->
        <form class="bg-gray-800 p-8 rounded-xl shadow-xl space-y-6">
          <div>
            <label class="block text-sm text-gray-400 mb-2">Nombre</label>
            <input
              type="text"
              placeholder="Tu nombre"
              class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label class="block text-sm text-gray-400 mb-2">Correo electrónico</label>
            <input
              type="email"
              placeholder="tu@email.com"
              class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label class="block text-sm text-gray-400 mb-2">Mensaje</label>
            <textarea
              rows="4"
              placeholder="Escribe tu mensaje..."
              class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            ></textarea>
          </div>

          <button
            type="submit"
            class="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold transition transform hover:scale-[1.02]"
          >
            Enviar mensaje
          </button>
        </form>

      </div>
    </div>
  </section>
</template>
