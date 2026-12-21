<script setup>
import { ArrowRight, LockKeyhole, ShieldCheck, Star, Truck } from 'lucide-vue-next'
import { FREE_SHIPPING_THRESHOLDS } from '~/lib/shipping'
import { reviews } from '~/data/reviews'

definePageMeta({ layout: 'default' })
useHead({ titleTemplate: '%s' })
useSeoMeta({
  title: 'Maison JLA · Boutique de bijoux fantaisie en acier inoxydable',
  description: 'Colliers, bracelets, bagues et boucles d’oreilles Maison JLA. Des bijoux fantaisie à choisir pour soi ou à offrir, livrés en France métropolitaine.',
  ogTitle: 'Bijoux fantaisie à porter au quotidien',
  ogDescription: 'Colliers, bracelets, bagues, boucles d’oreilles et parures Maison JLA. Des bijoux fantaisie à choisir pour soi ou à offrir.'
})
const { listProducts } = useStoreProducts()
const { data: products, pending, error } = await useAsyncData('product-catalog', listProducts)
if (error.value && import.meta.server) setResponseStatus(503, 'Service Unavailable')
const googleReviewUrl = useRuntimeConfig().public.googleReviewUrl
const money = value => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(value)
const categories = computed(() => [
  { slug: 'colliers', name: 'Colliers', note: 'Tout près du cœur' },
  { slug: 'boucles', name: 'Boucles d’oreilles', note: 'Une touche d’éclat' },
  { slug: 'bracelets', name: 'Bracelets', note: 'Au fil des gestes' },
  { slug: 'bagues', name: 'Bagues', note: 'Le détail qui change tout' },
  ...(products.value?.some(product => product.categorySlug === 'parures')
    ? [{ slug: 'parures', name: 'Parures', note: 'Les bijoux assortis' }] : []),
].map(category => ({ ...category, image: products.value?.find(product => product.categorySlug === category.slug)?.image })))
const available = computed(() => (products.value || []).filter(product => product.stock > 0))
const selection = computed(() => {
  const distinct = categories.value.map(category => available.value.find(product => product.categorySlug === category.slug)).filter(Boolean)
  return [...distinct, ...available.value.filter(product => !distinct.includes(product))].slice(0, 4)
})
// Triptyque : boucles, collier au centre, bague ; repli sur la sélection si une catégorie manque.
const triptych = computed(() => {
  const pick = ['boucles', 'colliers', 'bagues'].map(slug => available.value.find(product => product.categorySlug === slug))
  const rest = selection.value.filter(product => !pick.includes(product))
  return pick.map(product => product || rest.shift()).filter(Boolean)
})
const promises = [
  { icon: ShieldCheck, title: 'Acier inoxydable', text: 'Des bijoux faits pour tous les jours' },
  { icon: LockKeyhole, title: 'Paiement sécurisé', text: 'Avec Mollie, confirmation par e-mail' },
  { icon: Truck, title: 'Livraison offerte', text: `Dès ${FREE_SHIPPING_THRESHOLDS.pickup} € en point relais, ${FREE_SHIPPING_THRESHOLDS.home} € à domicile` }
]
</script>

<template>
  <div>
    <p v-if="error" role="alert"
      class="border-b border-ligne bg-soie px-5 py-4 text-center text-sm text-sourdine">Notre catalogue est
      temporairement indisponible. Réessayez dans quelques instants ou écrivez-nous à contact@maisonjla.fr.</p>

    <section class="bg-gradient-to-b from-halo to-white">
      <div class="mx-auto grid max-w-7xl gap-8 px-5 pb-12 pt-10 sm:px-10 lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-16 lg:py-[72px]">
        <div class="text-center lg:text-left">
          <p class="text-sm text-champagne-ink">Bijoux fantaisie en acier inoxydable doré et argenté</p>
          <h1 class="mt-2.5 font-serif text-[38px] font-medium leading-[1.1] tracking-[-.02em] lg:text-[60px]">L’éclat délicat de vos <span class="text-champagne-ink">envies</span></h1>
          <p class="mx-auto mt-3.5 max-w-[38ch] text-base text-brun-2 lg:mx-0">Colliers fins, boucles lumineuses et bagues solaires, à garder pour soi ou à offrir</p>
          <div class="mt-6 flex flex-wrap items-center justify-center gap-5 lg:justify-start">
            <NuxtLink to="/collections/tous-les-bijoux"
              class="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-champagne-ink bg-white px-6 text-sm font-medium transition-colors duration-150 ease-douce hover:border-brun hover:bg-brun hover:text-white">
              Explorer la collection <ArrowRight class="h-4 w-4" /></NuxtLink>
            <NuxtLink to="/collections/parures" class="border-b border-current pb-0.5 text-sm text-champagne-ink">Découvrir les parures</NuxtLink>
          </div>
        </div>
        <div v-if="triptych.length" class="grid grid-cols-[1fr_1.3fr_1fr] items-end gap-2.5 lg:gap-6">
          <NuxtLink v-for="(product, index) in triptych" :key="product.id" :to="`/produits/${product.slug}`" class="group relative block">
            <div class="relative">
              <div class="relative overflow-hidden rounded-t-full rounded-b-sm shadow-[0_8px_24px_rgba(59,43,40,.06)]"
                :class="index === 1 ? 'aspect-[3/4.4]' : 'aspect-[3/4.2]'">
                <NuxtImg :src="product.image" format="webp" :alt="product.name" width="520" height="740"
                  :sizes="index === 1 ? '40vw lg:300px' : '30vw lg:230px'" densities="1x 2x" :fetchpriority="index === 1 ? 'high' : undefined"
                  class="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-douce motion-safe:group-hover:scale-[1.03]" />
              </div>
              <span aria-hidden="true" class="pointer-events-none absolute -inset-1.5 rounded-t-full rounded-b-md border border-champagne" />
            </div>
            <p class="mt-3.5 text-center text-xs tabular-nums text-brun-2">
              <span class="mb-0.5 line-clamp-2 font-serif text-[13px] leading-tight text-brun sm:text-[15px] lg:text-[17px]">{{ product.name }}</span>{{ money(product.price) }}
            </p>
          </NuxtLink>
        </div>
      </div>
    </section>

    <section class="border-b border-ligne">
      <div class="mx-auto max-w-7xl px-5 py-12 sm:px-10 lg:py-14">
        <p class="text-sm text-champagne-ink">Parcourir par envie</p>
        <h2 class="mb-5 mt-1.5 font-serif text-3xl lg:text-[40px]">Nos univers</h2>
        <div class="grid grid-cols-2 gap-2.5 lg:gap-3" :class="categories.length === 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'">
          <NuxtLink v-for="category in categories" :key="category.slug" :to="`/collections/${category.slug}`"
            class="flex min-w-0 items-center gap-3 rounded-[14px] border border-ligne bg-halo p-2 transition-colors duration-150 ease-douce hover:border-champagne lg:py-2.5 lg:pl-2.5 lg:pr-3.5">
            <span class="h-[52px] w-[52px] shrink-0 overflow-hidden rounded-[10px] bg-white lg:h-[60px] lg:w-[60px]">
              <NuxtImg v-if="category.image" :src="category.image" format="webp" alt="" width="120" height="120" densities="1x 2x" loading="lazy" class="h-full w-full object-cover" />
            </span>
            <span class="min-w-0 flex-1">
              <span class="block truncate font-serif text-[17px] leading-tight">{{ category.name }}</span>
              <span class="hidden truncate text-xs text-sourdine lg:block">{{ category.note }}</span>
            </span>
            <ArrowRight class="hidden h-4 w-4 shrink-0 text-champagne-ink lg:block" />
          </NuxtLink>
        </div>
      </div>
    </section>

    <section class="bg-gradient-to-b from-white to-halo">
      <div class="mx-auto max-w-7xl px-5 py-14 sm:px-10 md:py-[88px]">
        <div class="mb-7 text-center">
          <p class="text-sm text-champagne-ink">La sélection Maison JLA</p>
          <h2 class="mt-1.5 font-serif text-[34px] leading-tight md:text-5xl">À porter, à aimer</h2>
        </div>
        <p v-if="pending" role="status" class="py-10 text-center text-sm">Nos bijoux arrivent…</p>
        <p v-else-if="error" role="alert" class="py-10 text-center text-sm">La sélection est momentanément indisponible.</p>
        <div v-else-if="selection.length" class="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
          <ProductCard v-for="product in selection" :key="product.id" :product="product" />
        </div>
        <p v-else class="py-10 text-center text-sm">La prochaine sélection se prépare. Retrouvez toutes les pièces dans la boutique.</p>
        <div class="mt-8 text-center">
          <NuxtLink to="/collections/tous-les-bijoux" class="border-b border-current pb-0.5 text-sm text-champagne-ink">Voir tous les bijoux</NuxtLink>
        </div>
        <div class="mt-8 grid rounded-[14px] border border-ligne bg-white md:grid-cols-3">
          <div v-for="(item, index) in promises" :key="item.title" class="flex items-start gap-3 px-5 py-[18px]"
            :class="index ? 'border-t border-ligne md:border-l md:border-t-0' : ''">
            <component :is="item.icon" class="mt-0.5 h-[18px] w-[18px] shrink-0 text-champagne-ink" :stroke-width="1.5" />
            <p><span class="block font-serif text-[17px] leading-snug">{{ item.title }}</span><span class="text-[13px] text-brun-2">{{ item.text }}</span></p>
          </div>
        </div>
      </div>
    </section>

    <section aria-labelledby="reviews-title">
      <div class="mx-auto max-w-7xl px-5 py-14 sm:px-10 md:py-[88px]">
        <div class="mb-7 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p class="flex items-center gap-2 text-sm text-champagne-ink">
              <span class="flex text-champagne" aria-hidden="true"><Star v-for="n in 5" :key="n" class="h-4 w-4 fill-current" :stroke-width="0" /></span>
              5/5 sur Google
            </p>
            <h2 id="reviews-title" class="mt-1.5 font-serif text-[34px] leading-tight md:text-5xl">Vos avis</h2>
          </div>
          <a v-if="googleReviewUrl" :href="googleReviewUrl" target="_blank" rel="noopener noreferrer"
            class="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-champagne-ink bg-white px-6 text-sm font-medium transition-colors duration-150 ease-douce hover:border-brun hover:bg-brun hover:text-white">
            Laisser un avis <ArrowRight class="h-4 w-4" /></a>
        </div>
        <!-- Défilement horizontal natif : un avis par carte, accroché au bord. -->
        <ul class="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-10 sm:px-10 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-0">
          <li v-for="review in reviews" :key="review.author"
            class="flex w-[80%] shrink-0 snap-start flex-col rounded-[20px] border border-ligne bg-white p-5 sm:w-[45%] lg:w-auto">
            <span class="flex text-champagne" role="img" aria-label="5 étoiles sur 5"><Star v-for="n in 5" :key="n" class="h-3.5 w-3.5 fill-current" :stroke-width="0" /></span>
            <blockquote class="mt-3 flex-1 text-[15px] leading-relaxed text-brun">{{ review.text }}</blockquote>
            <p class="mt-4 text-[13px] text-sourdine"><span class="font-medium text-brun">{{ review.author }}</span> · {{ review.month }}</p>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>
