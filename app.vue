<template>
  <div class="flex min-h-screen flex-col bg-paper text-slate-800">
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[200] focus:bg-amber-500 focus:px-4 focus:py-2.5 focus:font-mono focus:text-xs focus:font-semibold focus:uppercase focus:tracking-wider focus:text-slate-950"
    >
      İçeriğe geç
    </a>

    <AppHeader />

    <main id="main" class="flex-1 pb-24 md:pb-0">
      <NuxtPage />
    </main>

    <AppFooter />
    <WhatsAppFloat />
    <MobileCallBar />
  </div>
</template>
