<template>
  <section
  class="min-h-screen flex items-center justify-center
         pt-28 px-4
         bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950
         text-gray-100"
>

    <div class="w-full max-w-md bg-gray-900/80 backdrop-blur-xl rounded-2xl shadow-2xl p-8">

      <!-- HEADER -->
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold mb-2">
          Crear cuenta 🚀
        </h1>
        <p class="text-gray-400">
          Únete y empieza tu experiencia digital
        </p>
      </div>

      <!-- FORM -->
      <form class="space-y-6">

        <div>
          <label class="block text-sm mb-2 text-gray-300">
            Nombre completo
          </label>
          <input
            type="text"
            placeholder="Tu nombre"
            class="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700
                   focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
        </div>

        <div>
          <label class="block text-sm mb-2 text-gray-300">
            Correo electrónico
          </label>
          <input
            type="email"
            placeholder="correo@ejemplo.com"
            class="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700
                   focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
        </div>

        <div>
          <label class="block text-sm mb-2 text-gray-300">
            Contraseña
          </label>
          <input
            type="password"
            placeholder="Mínimo 8 caracteres"
            class="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700
                   focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
        </div>

        <button
          class="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700
                 font-semibold transition transform hover:scale-[1.02]"
        >
          Crear cuenta
        </button>
      </form>

      <!-- FOOTER -->
      <p class="text-center text-gray-400 mt-8 text-sm">
        ¿Ya tienes cuenta?
        <NuxtLink to="/login" class="text-blue-400 hover:underline">
          Inicia sesión
        </NuxtLink>
      </p>

    </div>
  </section>
</template>
