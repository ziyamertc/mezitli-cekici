<template>
  <section class="relative bg-slate-950 py-16 text-white md:py-24">
    <div class="container-x">
      <div class="grid gap-6 md:grid-cols-12 md:items-end">
        <div class="md:col-span-7">
          <span class="eyebrow text-amber-400">
            <span class="h-px w-8 bg-amber-500" aria-hidden="true"></span>
            Nasıl Çalışır?
          </span>
          <h2 class="display mt-4 text-[32px] text-white sm:text-4xl md:text-5xl">
            4 adımda <span class="text-amber-400">hizmet süreci</span>
          </h2>
        </div>
        <p class="text-base leading-relaxed text-white/70 md:col-span-5">
          Hizmet süreci, talebinizi iletmenizle başlar; aracınızın belirlediğiniz noktaya güvenle teslimiyle
          tamamlanır.
        </p>
      </div>

      <ol class="mt-12 grid border-t border-white/15 sm:grid-cols-2 lg:grid-cols-4">
        <li
          v-for="(step, index) in steps"
          :key="step.title"
          class="border-b border-white/15 py-7 sm:pr-6 lg:border-b-0 lg:border-r lg:pl-6 lg:first:pl-0 lg:last:border-r-0"
          :class="index % 2 === 1 ? 'sm:border-l sm:border-white/15 sm:pl-6 lg:border-l-0' : ''"
        >
          <span class="num text-xl leading-none text-amber-400">
            0{{ index + 1 }}
          </span>
          <h3 class="mt-5 font-display text-2xl font-black uppercase leading-none text-white">
            {{ step.title }}
          </h3>
          <p class="mt-3 text-sm leading-relaxed text-white/65">{{ step.desc }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup lang="ts">
import { steps } from '~/utils/site'
</script>
