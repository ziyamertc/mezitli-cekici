<template>
  <div
    class="fixed inset-x-0 bottom-0 z-40 border-t border-slate-950/15 bg-paper px-3 pt-2.5 md:hidden"
    style="padding-bottom: calc(0.625rem + env(safe-area-inset-bottom))"
  >
    <div class="flex items-center gap-2">
      <a :href="`tel:${site.phone}`" class="btn btn-primary flex-1 px-5 py-3.5 text-sm">
        <AppIcon name="phone" size="h-5 w-5" />
        HEMEN ARA
      </a>
      <a
        :href="whatsappUrl('Merhaba, yolda kaldım. Konumum: ')"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp üzerinden yazın"
        class="flex h-[46px] w-[46px] shrink-0 items-center justify-center bg-[#0E7A3C] text-white transition-colors hover:bg-slate-950"
      >
        <AppIcon name="whatsapp" size="h-6 w-6" />
      </a>
    </div>
  </div>
</template>

<script setup lang="ts">
import { site, whatsappUrl } from '~/utils/site'
</script>
