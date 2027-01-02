<template>
  <section class="relative bg-slate-950 text-white">
    <div class="container-x py-12 md:py-16 lg:py-20">
      <nav
        aria-label="Sayfa yolu"
        class="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-white/60"
      >
        <NuxtLink to="/" class="transition-colors hover:text-amber-400">Ana Sayfa</NuxtLink>
        <template v-if="parentName && parentPath">
          <span class="text-amber-500" aria-hidden="true">/</span>
          <NuxtLink :to="parentPath" class="transition-colors hover:text-amber-400">
            {{ parentName }}
          </NuxtLink>
        </template>
        <span class="text-amber-500" aria-hidden="true">/</span>
        <span class="text-amber-400">{{ current }}</span>
      </nav>

      <span class="eyebrow mt-8 text-amber-400">
        <span class="h-px w-8 bg-amber-500" aria-hidden="true"></span>
        {{ eyebrow }}
      </span>

      <h1 class="display mt-4 max-w-4xl text-[28px] text-white min-[360px]:text-[34px] sm:text-5xl md:text-6xl lg:text-7xl">
        <slot />
      </h1>

      <p v-if="description" class="mt-5 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
        {{ description }}
      </p>

      <slot name="actions" />
    </div>
    <div class="hazard h-1" aria-hidden="true"></div>
  </section>
</template>

<script setup lang="ts">
import { site } from '~/utils/site'

const props = withDefaults(
  defineProps<{
    eyebrow: string
    current: string
    description?: string
    parentName?: string
    parentPath?: string
    path?: string
  }>(),
  { description: '', parentName: '', parentPath: '', path: '' }
)

if (props.path) {
  const items = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Ana Sayfa',
      item: `${site.domain}/`
    }
  ]

  if (props.parentName && props.parentPath) {
    items.push({
      '@type': 'ListItem',
      position: items.length + 1,
      name: props.parentName,
      item: `${site.domain}${props.parentPath}`
    })
  }

  items.push({
    '@type': 'ListItem',
    position: items.length + 1,
    name: props.current,
    item: `${site.domain}${props.path}`
  })

  useHead({
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: items
        })
      }
    ]
  })
}
</script>
