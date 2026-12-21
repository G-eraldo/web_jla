<script setup>
const props = defineProps({ product: { type: Object, required: true } })
const money = value => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(value)
// Strapi n'a pas de champ finition : on la lit dans le nom (« Doré », « Argentée »…).
const finish = computed(() => {
  const name = String(props.product.name || '').toLowerCase()
  if (name.includes('argent')) return { label: 'Argenté', dot: 'bg-[#c9c9cc]' }
  if (name.includes('doré') || name.includes('dore')) return { label: 'Doré', dot: 'bg-[#d6b07a]' }
  return null
})
</script>

<template>
  <NuxtLink :to="`/produits/${product.slug}`"
    class="group block min-w-0 rounded-[20px] border border-ligne bg-white p-2 transition-[border-color,box-shadow] duration-200 ease-douce hover:border-champagne hover:shadow-[0_8px_24px_rgba(59,43,40,.07)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne-ink">
    <div class="relative overflow-hidden rounded-[14px]">
      <NuxtImg :src="product.image" format="webp" :alt="product.name" loading="lazy" decoding="async" width="640" height="640" sizes="50vw md:33vw lg:25vw xl:300px" densities="1x 2x"
        class="aspect-square w-full object-cover transition-transform duration-500 ease-douce motion-safe:group-hover:scale-[1.03]"
        :class="{ 'opacity-65': product.stock < 1 }" />
      <span v-if="product.stock < 1"
        class="absolute left-2 top-2 rounded-full bg-white/95 px-3 py-1.5 text-[11px] text-sourdine">Épuisé</span>
    </div>
    <div class="px-2 pb-1 pt-3">
      <p v-if="finish" class="flex items-center gap-1.5 text-xs text-sourdine">
        <span aria-hidden="true" class="h-2 w-2 rounded-full" :class="finish.dot" />{{ finish.label }}
      </p>
      <h3 class="mt-1 font-serif text-base leading-snug text-brun sm:text-[17px]">{{ product.name }}</h3>
      <div class="mt-2.5 flex items-center justify-between gap-2">
        <span class="truncate text-xs text-sourdine sm:text-[13px]">{{ product.category }}</span>
        <span class="shrink-0 rounded-full bg-halo px-2.5 py-1 text-xs font-medium tabular-nums text-champagne-ink sm:text-[13px]">{{ money(product.price) }}</span>
      </div>
    </div>
  </NuxtLink>
</template>
