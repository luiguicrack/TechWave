<template>
  <header class="fixed top-0 left-0 w-full z-50 bg-gray-900/90 backdrop-blur-md shadow-lg">
    <nav class="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center text-white">

      <!-- LOGO -->
      <NuxtLink
        to="/"
        class="text-2xl font-extrabold text-blue-500 hover:scale-105 transition"
      >
        TechWave
      </NuxtLink>

      <!-- DESKTOP MENU -->
      <div class="hidden md:flex items-center gap-10">
        <ul class="flex gap-8 font-medium">
          <li v-for="link in links" :key="link.to">
            <NuxtLink
              :to="link.to"
              class="relative group hover:text-blue-400 transition"
            >
              {{ link.label }}
              <span
                class="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-500 transition-all group-hover:w-full"
              ></span>
            </NuxtLink>
          </li>
        </ul>

        <!-- AUTH BUTTONS -->
        <div class="flex gap-4">
          <NuxtLink
            to="/login"
            class="px-5 py-2 rounded-lg border border-gray-600 hover:border-blue-500 hover:text-blue-400 transition"
          >
            Iniciar sesión
          </NuxtLink>

          <NuxtLink
            to="/register"
            class="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 font-semibold transition"
          >
            Registrarse
          </NuxtLink>
        </div>
      </div>

      <!-- HAMBURGER -->
      <button
        @click="isOpen = !isOpen"
        class="md:hidden focus:outline-none"
      >
        <svg v-if="!isOpen" class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="2"
          viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round"
            d="M4 6h16M4 12h16M4 18h16" />
        </svg>

        <svg v-else class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="2"
          viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round"
            d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </nav>

    <!-- MOBILE MENU -->
    <transition name="slide">
      <section
        v-if="isOpen"
        class="md:hidden bg-gray-900 border-t border-gray-700"
      >
        <ul class="flex flex-col px-6 py-6 gap-4 text-white">
          <li v-for="link in links" :key="link.to">
            <NuxtLink
              :to="link.to"
              class="block py-2 hover:text-blue-400 transition"
              @click="isOpen = false"
            >
              {{ link.label }}
            </NuxtLink>
          </li>

          <!-- AUTH MOBILE -->
          <div class="mt-6 flex flex-col gap-4">
            <NuxtLink
              to="/login"
              class="w-full text-center py-3 rounded-lg border border-gray-600 hover:border-blue-500 transition"
              @click="isOpen = false"
            >
              Iniciar sesión
            </NuxtLink>

            <NuxtLink
              to="/register"
              class="w-full text-center py-3 rounded-lg bg-blue-600 hover:bg-blue-700 font-semibold transition"
              @click="isOpen = false"
            >
              Registrarse
            </NuxtLink>
          </div>
        </ul>
      </section>
    </transition>
  </header>
</template>

<script setup>
import { ref } from 'vue'

const isOpen = ref(false)

const links = [
  { label: 'Inicio', to: '/' },
  { label: 'Nosotros', to: '/about' },
  { label: 'Servicios', to: '/services' },
  { label: 'Historia', to: '/history' },
  { label: 'Contacto', to: '/contact' },
]
</script>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}
.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
