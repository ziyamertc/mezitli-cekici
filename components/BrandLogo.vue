<template>
  <NuxtLink to="/" class="group inline-flex shrink-0 flex-col leading-none">
    <span class="flex items-center gap-2">
      <span
        class="brand-word font-display font-black uppercase"
        :class="size === 'lg' ? 'text-3xl md:text-4xl' : 'text-[21px] md:text-[23px]'"
      >
        MEZİTLİ ÇEKİCİ
      </span>
      <span class="brand-beacon" aria-hidden="true"></span>
    </span>
    <span
      class="brand-sub mt-1.5 flex items-center gap-2 font-mono font-medium uppercase text-white/60"
      :class="size === 'lg' ? 'text-[10px] tracking-[0.28em]' : 'text-[9px] tracking-[0.24em]'"
    >
      <span class="brand-rail" aria-hidden="true"></span>
      7/24 Oto Kurtarma — Mersin
    </span>
  </NuxtLink>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    size?: 'sm' | 'lg'
  }>(),
  { size: 'sm' }
)
</script>

<style scoped>
.brand-word {
  font-stretch: 112%;
  letter-spacing: 0.015em;
  background-image: linear-gradient(100deg, #ffffff 0%, #ffffff 42%, #ff7a45 50%, #ffffff 58%, #ffffff 100%);
  background-size: 240% 100%;
  background-position: 120% 0;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: brand-sweep 6.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}

.brand-beacon {
  width: 7px;
  height: 7px;
  flex-shrink: 0;
  background: #ff5a1f;
  animation: brand-beacon 1.8s steps(2, start) infinite;
}

.brand-rail {
  width: 24px;
  height: 7px;
  flex-shrink: 0;
  background-image: repeating-linear-gradient(-45deg, #ff7a45 0 3px, transparent 3px 6px);
}

@keyframes brand-sweep {
  0%,
  55% {
    background-position: 120% 0;
  }
  85%,
  100% {
    background-position: -40% 0;
  }
}

@keyframes brand-beacon {
  0%,
  49% {
    opacity: 1;
  }
  50%,
  100% {
    opacity: 0.2;
  }
}

@media (max-width: 359px) {
  .brand-sub {
    display: none;
  }

  .brand-word {
    font-size: 19px;
  }
}
</style>
