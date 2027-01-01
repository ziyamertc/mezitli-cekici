<template>
  <a
    :href="whatsappUrl('Merhaba, yolda kaldım. Konumum: ')"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="WhatsApp'tan Yaz"
    class="group fixed bottom-6 right-6 z-40 hidden items-center gap-2.5 bg-[#0E7A3C] px-4 py-3.5 text-white transition-colors hover:bg-slate-950 md:flex"
  >
    <AppIcon name="whatsapp" size="h-5 w-5" />
    <span class="font-mono text-[12px] font-semibold uppercase tracking-[0.12em]">
      WhatsApp'tan Yaz
    </span>
  </a>
</template>

<script setup lang="ts">
import { whatsappUrl } from '~/utils/site'
</script>
