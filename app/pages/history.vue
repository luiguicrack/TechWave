<template>
  <section class="relative min-h-screen text-gray-100 overflow-hidden">

    <!-- BACKGROUND -->
    <div class="absolute inset-0 opacity-20
      bg-[url('https://images.unsplash.com/photo-1518770660439-4636190af475')]
      bg-cover bg-center">
    </div>

    <!-- OVERLAY -->
    <div class="absolute inset-0 bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950"></div>

    <!-- CONTENT -->
    <div class="relative z-10">

      <!-- HERO -->
      <section class="pt-40 pb-32 text-center px-6">
        <h1 class="text-5xl font-extrabold mb-6">
          Nuestra <span class="text-blue-500">Historia</span>
        </h1>
        <p class="max-w-2xl mx-auto text-gray-400 text-lg">
          Un recorrido por nuestra evolución, visión y crecimiento digital.
        </p>
      </section>

      <!-- SECCIONES VISUALES -->
      <section class="max-w-7xl mx-auto px-6 space-y-32">

        <div class="grid md:grid-cols-2 gap-16 items-center">
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
            class="rounded-2xl shadow-2xl hover:scale-105 transition"
          />
          <div>
            <h2 class="text-3xl font-bold mb-4">El inicio</h2>
            <p class="text-gray-400 leading-relaxed">
              TechWave nació como una idea enfocada en crear experiencias digitales
              modernas, accesibles y enfocadas en el usuario.
            </p>
          </div>
        </div>

        <div class="grid md:grid-cols-2 gap-16 items-center">
          <div class="order-2 md:order-1">
            <h2 class="text-3xl font-bold mb-4">Evolución tecnológica</h2>
            <p class="text-gray-400 leading-relaxed">
              Adoptamos tecnologías modernas como Nuxt, Vue y Tailwind
              para ofrecer soluciones escalables y visualmente impactantes.
            </p>
          </div>
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
            class="order-1 md:order-2 rounded-2xl shadow-2xl hover:scale-105 transition"
          />
        </div>

      </section>

      <!-- TIMELINE INTERACTIVA -->
      <section class="mt-48 max-w-6xl mx-auto px-6">
        <h2 class="text-4xl font-bold text-center mb-24">
          Nuestra evolución 🚀
        </h2>

        <div class="relative">

          <div class="absolute left-1/2 top-0 h-full w-1 bg-gray-700 -translate-x-1/2"></div>

          <div
            v-for="(item, i) in timeline"
            :key="i"
            class="relative mb-24 flex items-center"
            :class="i % 2 === 0 ? 'justify-start' : 'justify-end'"
          >

            <span class="absolute left-1/2 w-6 h-6 bg-blue-500 rounded-full
                         -translate-x-1/2 z-10 ring-4 ring-gray-900"></span>

            <div
              class="w-[90%] md:w-[45%] bg-gray-900/90 backdrop-blur-xl p-8
                     rounded-2xl shadow-2xl hover:-translate-y-3 transition"
            >
              <h3 class="text-xl font-semibold mb-2 text-blue-400">
                {{ item.year }}
              </h3>
              <p class="text-gray-300">
                {{ item.text }}
              </p>
            </div>

          </div>
        </div>
      </section>

      <!-- CARRUSEL -->
      <section class="mt-48 pb-32 max-w-7xl mx-auto px-6">
        <h2 class="text-4xl font-bold text-center mb-12">
          Momentos clave 📸
        </h2>

        <div class="relative overflow-hidden rounded-3xl shadow-2xl">

          <div
            class="flex transition-transform duration-700"
            :style="{ transform: `translateX(-${current * 100}%)` }"
          >
            <div
              v-for="(img, i) in images"
              :key="i"
              class="relative w-full flex-shrink-0 h-[450px]"
            >

              <!-- IMAGE -->
              <div
                class="absolute inset-0 opacity-30 bg-cover bg-center"
                :style="{ backgroundImage: `url(${img})` }">
              </div>

              <!-- OVERLAY -->
              <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>

              <!-- TEXT -->
              <div class="relative z-10 h-full flex items-end p-10">
                <h3 class="text-2xl font-bold">
                  TechWave Experience
                </h3>
              </div>

            </div>
          </div>

          <!-- CONTROLS -->
          <button
            @click="prev"
            class="absolute left-6 top-1/2 -translate-y-1/2
                   bg-gray-900/80 p-3 rounded-full hover:bg-blue-600 transition">
            ‹
          </button>

          <button
            @click="next"
            class="absolute right-6 top-1/2 -translate-y-1/2
                   bg-gray-900/80 p-3 rounded-full hover:bg-blue-600 transition">
            ›
          </button>

        </div>
      </section>

    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const timeline = [
  { year: '2022', text: 'Nacimiento de TechWave como proyecto digital.' },
  { year: '2023', text: 'Crecimiento y adopción de tecnologías modernas.' },
  { year: '2024', text: 'Consolidación como plataforma profesional.' },
]

const images = [
  'https://images.unsplash.com/photo-1551434678-e076c223a692',
  'https://images.unsplash.com/photo-1504384308090-c894fdcc538d',
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085',
]


const current = ref(0)

const next = () => {
  current.value = (current.value + 1) % images.length
}

const prev = () => {
  current.value =
    current.value === 0 ? images.length - 1 : current.value - 1
}
</script>
