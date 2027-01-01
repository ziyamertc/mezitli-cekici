<template>
  <div class="border-t border-slate-950/15">
    <div v-for="(item, index) in items" :key="item.q" class="border-b border-slate-950/15">
      <h3>
        <button
          :id="`sss-baslik-${index}`"
          type="button"
          class="flex w-full items-start justify-between gap-6 py-5 text-left md:py-6"
          :aria-expanded="openIndex === index"
          :aria-controls="`sss-icerik-${index}`"
          @click="toggle(index)"
        >
          <span
            class="flex items-baseline gap-4 text-base font-semibold transition-colors md:text-lg"
            :class="openIndex === index ? 'text-amber-700' : 'text-slate-950'"
          >
            <span class="num text-base leading-none text-slate-500" aria-hidden="true">
              0{{ index + 1 }}
            </span>
            {{ item.q }}
          </span>
          <AppIcon
            name="chevronDown"
            size="mt-1 h-5 w-5 shrink-0 transition-transform duration-200"
            :class="openIndex === index ? 'rotate-180 text-amber-700' : 'text-slate-500'"
          />
        </button>
      </h3>

      <div
        :id="`sss-icerik-${index}`"
        role="region"
        :aria-labelledby="`sss-baslik-${index}`"
        class="grid transition-all duration-200 ease-out"
        :class="openIndex === index ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"
      >
        <div class="overflow-hidden">
          <p class="pb-6 pl-0 text-sm leading-relaxed text-slate-600 md:pl-9 md:text-base">
            {{ item.a }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Faq } from '~/utils/site'

defineProps<{
  items: Faq[]
}>()

const openIndex = ref<number | null>(0)

const toggle = (index: number) => {
  openIndex.value = openIndex.value === index ? null : index
}
</script>
