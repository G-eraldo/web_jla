<script setup>
import { Snowflake } from 'lucide-vue-next'
import { fetchAllStrapiPages } from '~/lib/strapi-pagination'
import { collectionPage, collectionSeo, COLLECTION_SEO, paginatedDescription } from '~/lib/seo'

definePageMeta({ layout: 'default', alias: '/collections/selection/:slug', key: route => route.path })
const route = useRoute()
const router = useRouter()
const config = useRuntimeConfig()
const labels = Object.fromEntries(Object.entries(COLLECTION_SEO).map(([slug, item]) => [slug, item.title]))
const slug = route.params.slug
const thematic = route.path.startsWith('/collections/selection/')
let theme
let members
if (thematic) {
  const { data, error } = await useJewelryCollections()
  if (error.value) throw createError({ statusCode: 503, message: 'Collections temporairement indisponibles' })
  theme = data.value.find(item => item.slug === slug)
  if (!theme) throw createError({ statusCode: 404, message: 'Collection introuvable' })
  const { find } = useStrapi()
  const { data: items, error: itemsError } = await useAsyncData(`collection-products-${slug}`, () =>
    fetchAllStrapiPages(pagination => find(`jewelry-collections/${encodeURIComponent(slug)}/products`, { pagination }))
  )
  if (itemsError.value) throw createError({ statusCode: 503, message: 'Bijoux temporairement indisponibles' })
  members = new Set(items.value.map(item => item.slug))
}
const seo = theme ? { title: theme.name, description: theme.description || `Découvrez les bijoux de la sélection « ${theme.name} » de Maison JLA.` } : collectionSeo(slug)
if (!seo) throw createError({ statusCode: 404, message: 'Collection introuvable' })
const title = seo.title
const winter = theme?.slug === 'collection-hivernale'
const winterPhoto = 'https://images.maisonjla.fr/IMG_2836_879f6ea3a6.JPG'
const cmsBanner = theme?.banner?.url
  ? new URL(theme.banner.url, config.public.strapiUrl).href
  : null
const banner = winter && (!cmsBanner || cmsBanner === winterPhoto) ? '/collection-hivernale.webp' : cmsBanner
const { listProducts } = useStoreProducts()
const { data: products, pending, error, refresh } = await useAsyncData('product-catalog', listProducts)
if (error.value && import.meta.server) setResponseStatus(503, 'Service Unavailable')
const queryText = value => typeof value === 'string' ? value : ''
function updateFilters(changes) {
  const query = { ...route.query, ...changes }
  delete query.page
  return router.replace({ path: route.path, query })
}
const search = computed({
  get: () => queryText(route.query.q),
  set: value => updateFilters({ q: value || undefined })
})
const sort = computed({
  get: () => ['price-asc', 'price-desc', 'name'].includes(route.query.sort) ? route.query.sort : 'selection',
  set: value => updateFilters({ sort: value === 'selection' ? undefined : value })
})
const availableOnly = computed({
  get: () => route.query.stock === '1',
  set: value => updateFilters({ stock: value ? '1' : undefined })
})
const requestedPage = computed(() => collectionPage(route.query.page))
const pageSize = 12
const normalize = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const filteredProducts = computed(() => {
  const query = normalize(search.value.trim())
  const result = (products.value || []).filter(product =>
    (thematic ? members.has(product.slug) : slug === 'tous-les-bijoux' || product.categorySlug === slug)
    && (!availableOnly.value || product.stock > 0)
    && (!query || normalize(`${product.name} ${product.category}`).includes(query))
  )
  if (sort.value === 'price-asc') result.sort((a, b) => a.price - b.price)
  if (sort.value === 'price-desc') result.sort((a, b) => b.price - a.price)
  if (sort.value === 'name') result.sort((a, b) => a.name.localeCompare(b.name, 'fr'))
  return result
})
const pageCount = computed(() => Math.max(1, Math.ceil(filteredProducts.value.length / pageSize)))
const page = computed(() => Math.min(requestedPage.value || 1, pageCount.value))
const visibleProducts = computed(() => filteredProducts.value.slice((page.value - 1) * pageSize, page.value * pageSize))
if (!requestedPage.value || (!error.value && !pending.value && requestedPage.value > pageCount.value)) {
  throw createError({ statusCode: 404, message: 'Page de collection introuvable' })
}
function pageLocation(nextPage) {
  const query = { ...route.query }
  if (nextPage === 1) delete query.page
  else query.page = String(nextPage)
  return { path: route.path, query, hash: '#catalogue-results' }
}
function resetFilters() { return updateFilters({ q: undefined, sort: undefined, stock: undefined }) }
const filtered = computed(() => Boolean(search.value || availableOnly.value || sort.value !== 'selection'))
const pageTitle = computed(() => `${title}${page.value > 1 ? ` — Page ${page.value}` : ''}`)
const canonical = computed(() => {
  const url = new URL(route.path, config.public.siteUrl)
  if (page.value > 1) url.searchParams.set('page', String(page.value))
  if (search.value) url.searchParams.set('q', search.value)
  if (sort.value !== 'selection') url.searchParams.set('sort', sort.value)
  if (availableOnly.value) url.searchParams.set('stock', '1')
  return url.href
})
useHead(() => ({ link: [{ rel: 'canonical', href: canonical.value }] }))
useSeoMeta({
  title: () => pageTitle.value,
  description: () => paginatedDescription(seo.description, page.value),
  ogTitle: () => pageTitle.value,
  ogDescription: () => paginatedDescription(seo.description, page.value),
  ogUrl: () => canonical.value,
  robots: () => filtered.value ? 'noindex, follow' : 'index, follow'
})
useSchemaOrg([
  defineItemList({
    name: () => pageTitle.value,
    itemListElement: () => visibleProducts.value.map((product, index) => ({
      '@type': 'ListItem',
      position: (page.value - 1) * pageSize + index + 1,
      name: product.name,
      url: `/produits/${product.slug}`
    }))
  })
])
</script>

<template>
  <div>
    <template v-if="theme">
      <nav aria-label="Fil d’Ariane" class="mx-auto flex max-w-7xl gap-2 px-5 py-3 text-xs text-sourdine sm:px-8">
        <NuxtLink to="/">Accueil</NuxtLink><span aria-hidden="true">›</span> Collections <span aria-hidden="true">›</span><span aria-current="page">{{ title }}</span>
      </nav>
      <section class="relative isolate flex items-center justify-end overflow-hidden bg-brun-2 text-white"
        :class="winter ? 'winter-banner' : 'min-h-56 px-6 py-12 sm:min-h-80 sm:px-[12%]'">
        <NuxtImg v-if="banner" :src="banner" format="webp" width="1200" alt="" fetchpriority="high"
          class="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div aria-hidden="true" class="absolute inset-0 -z-10 bg-gradient-to-l to-transparent"
          :class="winter ? 'from-black/45 via-black/10' : 'from-black/65'" />
        <div :class="{ 'winter-caption': winter }">
          <h1 class="font-serif" :class="winter ? 'winter-title' : 'max-w-[14ch] text-right text-4xl leading-tight sm:text-6xl'">{{ title }}</h1>
          <div v-if="winter" aria-hidden="true" class="mt-3 flex items-center justify-center gap-2 sm:mt-4">
            <span class="h-px w-12 bg-white/85 sm:w-16" />
            <Snowflake class="h-5 w-5 sm:h-6 sm:w-6" :stroke-width="1.25" />
          </div>
        </div>
      </section>
      <p v-if="theme.description" class="mx-auto max-w-2xl px-5 pt-6 text-center text-sm leading-7">{{ theme.description }}</p>
    </template>
    <section v-else class="bg-gradient-to-b from-halo to-white px-5 py-12 text-center sm:px-8 sm:py-16">
      <p class="text-sm text-champagne-ink">La collection Maison JLA</p>
      <h1 class="mt-4 font-serif text-4xl text-brun sm:text-6xl">{{ title }}</h1>
      <p class="mx-auto mt-5 max-w-lg text-sm leading-7 text-sourdine">{{ seo.intro }}</p>
    </section>
    <section class="mx-auto max-w-7xl px-5 pb-16 pt-7 sm:px-8 sm:pb-24">
      <nav v-if="!theme" aria-label="Catégories de bijoux" class="flex flex-wrap justify-center gap-2 border-b border-ligne pb-7">
        <NuxtLink v-for="(label, slug) in labels" :key="slug" :to="`/collections/${slug}`" :aria-current="route.params.slug === slug ? 'page' : undefined" class="rounded-full border px-4 py-2.5 text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne-ink" :class="route.params.slug === slug ? 'border-champagne bg-halo font-medium text-champagne-ink' : 'border-ligne text-sourdine hover:border-champagne-ink hover:text-brun'">{{ label }}</NuxtLink>
      </nav>
      <div class="grid gap-4 py-7 sm:grid-cols-2 lg:grid-cols-[1fr_auto_auto] lg:items-center">
        <div class="relative">
          <label for="catalogue-search" class="sr-only">Rechercher un bijou</label>
          <svg aria-hidden="true" class="pointer-events-none absolute left-4 top-3.5 h-5 w-5 text-champagne-ink" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4 4" /></svg>
          <input id="catalogue-search" v-model="search" type="search" placeholder="Rechercher un bijou…" class="min-h-12 w-full border border-ligne bg-white py-3 pl-12 pr-4 text-sm text-brun outline-none focus:border-champagne-ink rounded-[10px]">
        </div>
        <label class="flex min-h-12 cursor-pointer items-center gap-3 text-xs text-sourdine lg:px-4"><input v-model="availableOnly" type="checkbox" class="h-4 w-4 accent-brun"> En stock uniquement</label>
        <div class="flex items-center gap-3 sm:col-span-2 lg:col-span-1">
          <label for="catalogue-sort" class="shrink-0 text-xs text-sourdine">Trier par</label>
          <select id="catalogue-sort" v-model="sort" class="min-h-12 w-full border border-ligne bg-white px-3 py-3 text-xs text-brun outline-none focus:border-champagne-ink lg:w-auto rounded-[10px]"><option value="selection">Notre sélection</option><option value="price-asc">Prix croissant</option><option value="price-desc">Prix décroissant</option><option value="name">Nom : A à Z</option></select>
        </div>
      </div>
      <div id="catalogue-results" class="scroll-mt-28">
        <p class="mb-5 text-xs text-sourdine" role="status" aria-live="polite">{{ pending ? 'Les bijoux arrivent…' : `${filteredProducts.length} bijou${filteredProducts.length > 1 ? 'x' : ''}` }}</p>
        <div v-if="pending" class="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-6 md:grid-cols-3 lg:grid-cols-4" aria-busy="true" aria-label="Chargement des bijoux"><div v-for="item in 8" :key="item" class="aspect-square animate-pulse bg-soie rounded-[20px]" /></div>
        <div v-else-if="error" role="alert" class="bg-soie px-6 py-12 text-center rounded-[20px]"><h2 class="font-serif text-2xl">La collection se fait attendre</h2><p class="mt-3 text-sm text-sourdine">Nous n’avons pas pu charger les bijoux. Réessayez dans un instant.</p><button type="button" class="mt-6 border-b border-brun pb-1 text-sm" @click="refresh()">Réessayer</button></div>
        <div v-else-if="visibleProducts.length" class="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 md:grid-cols-3 lg:grid-cols-4"><ProductCard v-for="product in visibleProducts" :key="product.id" :product="product" /></div>
        <div v-else class="bg-soie px-6 py-14 text-center rounded-[20px]"><h2 class="font-serif text-2xl">{{ search || availableOnly ? 'Aucun bijou pour cette recherche' : 'Aucun bijou pour le moment' }}</h2><p class="mt-3 text-sm leading-6 text-sourdine">Essayez un autre nom ou découvrez le reste de notre collection.</p><button v-if="search || availableOnly" type="button" class="mt-6 bg-brun px-6 py-3 text-xs text-white rounded-full" @click="resetFilters">Effacer les filtres</button><NuxtLink v-else to="/collections/tous-les-bijoux" class="mt-6 inline-block bg-brun px-6 py-3 text-xs text-white rounded-full">Voir tous les bijoux</NuxtLink></div>
      </div>
      <nav v-if="pageCount > 1" aria-label="Pagination des bijoux" class="mt-12 flex items-center justify-center gap-3 border-t border-ligne pt-8">
        <NuxtLink v-if="page > 1" :to="pageLocation(page - 1)" rel="prev" class="inline-flex min-h-11 items-center border border-ligne px-4 text-xs transition-colors hover:border-champagne-ink rounded-full">Précédent</NuxtLink>
        <span v-else aria-disabled="true" class="inline-flex min-h-11 items-center border border-ligne px-4 text-xs opacity-35 rounded-full">Précédent</span>
        <span class="px-2 text-xs text-sourdine" aria-current="page">{{ page }} / {{ pageCount }}</span>
        <NuxtLink v-if="page < pageCount" :to="pageLocation(page + 1)" rel="next" class="inline-flex min-h-11 items-center border border-ligne px-4 text-xs transition-colors hover:border-champagne-ink rounded-full">Suivant</NuxtLink>
        <span v-else aria-disabled="true" class="inline-flex min-h-11 items-center border border-ligne px-4 text-xs opacity-35 rounded-full">Suivant</span>
      </nav>
    </section>
  </div>
</template>

<style scoped>
.winter-banner {
  min-height: clamp(11rem, 56.25vw, 29rem);
  padding: 1.5rem clamp(1rem, 5vw, 6rem);
}

.winter-caption {
  width: 62%;
  text-align: center;
  text-shadow: 0 1px 6px rgb(35 19 10 / 55%);
}

.winter-title {
  margin-inline: auto;
  max-width: 10ch;
  font-size: clamp(2.1rem, 10.5vw, 5rem);
  line-height: .95;
  text-wrap: balance;
}

@media (min-width: 48rem) {
  .winter-banner { min-height: clamp(19rem, 32vw, 30rem); }
  .winter-caption { width: 45%; }
}
</style>
