<script setup>
import { ArrowRight, ChevronDown, Menu, ShoppingBag, X } from 'lucide-vue-next'
import { shippingMessage, SHIPPING_OFFER } from '~/lib/shipping'

const cart = useCartStore()
const route = useRoute()
const cartDialog = ref(null)
const menuOpen = ref(false)
const navigation = [
  { label: 'Tous les bijoux', to: '/collections/tous-les-bijoux' },
  { label: 'Colliers', to: '/collections/colliers' },
  { label: 'Boucles d’oreilles', to: '/collections/boucles' },
  { label: 'Bracelets', to: '/collections/bracelets' },
  { label: 'Bagues', to: '/collections/bagues' },
  { label: 'Parures', to: '/collections/parures' }
]
const desktopLeft = navigation.slice(1, 5)
const desktopRight = navigation.slice(5)
const { data: collections } = await useJewelryCollections()
const collectionsOpen = ref(false)
const collectionsButton = ref(null)
function closeCollections(event) {
  if (!collectionsOpen.value) return
  event.stopPropagation()
  collectionsOpen.value = false
  collectionsButton.value?.focus()
}
watch(menuOpen, () => { collectionsOpen.value = false })
const money = value => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(value)
const openCart = () => {
  menuOpen.value = false
  cartDialog.value?.showModal()
}
const closeCart = () => cartDialog.value?.close()
watch(() => route.fullPath, () => {
  menuOpen.value = false
  collectionsOpen.value = false
  closeCart()
})
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-ligne bg-white/95 backdrop-blur-md">
    <div class="bg-soie px-4 py-2.5 text-center text-xs text-brun-2 sm:text-[13px]">
      <NuxtLink to="/livraison">{{ SHIPPING_OFFER }}</NuxtLink>
    </div>
    <div class="relative mx-auto grid h-20 max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 sm:px-8 xl:h-[84px] xl:px-10">
      <div class="flex items-center">
        <button type="button"
          class="flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-halo xl:hidden"
          :aria-label="menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'" :aria-expanded="menuOpen"
          aria-controls="mobile-navigation" @click="menuOpen = !menuOpen">
          <X v-if="menuOpen" class="h-5 w-5" />
          <Menu v-else class="h-5 w-5" />
        </button>
        <nav aria-label="Bijoux" class="hidden gap-6 text-sm text-brun-2 xl:flex">
          <NuxtLink v-for="item in desktopLeft" :key="item.to" :to="item.to" class="desk-link whitespace-nowrap">{{ item.label }}</NuxtLink>
        </nav>
      </div>
      <NuxtLink to="/" aria-label="Maison JLA — Accueil" class="text-center">
        <span class="block font-serif text-[28px] leading-none text-brun sm:text-[30px]">Maison JLA<span
            class="text-champagne">.</span></span>
        <span class="mt-1 block text-[11px] text-sourdine sm:text-xs">Les jolis détails du quotidien</span>
      </NuxtLink>
      <div class="flex items-center justify-end gap-5">
        <nav id="mobile-navigation" aria-label="Navigation principale"
          :class="menuOpen ? 'block' : 'hidden'"
          class="absolute inset-x-0 top-full max-h-[70dvh] overflow-y-auto border-t border-ligne bg-white px-6 pb-6 shadow-[0_12px_24px_rgba(59,43,40,.06)] xl:static xl:flex xl:max-h-none xl:items-center xl:gap-6 xl:overflow-visible xl:border-0 xl:bg-transparent xl:p-0 xl:shadow-none"
          @keydown.esc="menuOpen = false">
          <NuxtLink v-for="item in navigation" :key="item.to" :to="item.to" class="menu-link"
            :class="{ 'mobile-only': !desktopRight.includes(item) }" @click="menuOpen = false">
            {{ item.label }} <ArrowRight class="h-4 w-4 text-champagne-ink xl:hidden" />
          </NuxtLink>
          <div v-if="collections?.length" class="relative" @keydown.esc="closeCollections"
            @focusout="event => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) collectionsOpen = false }">
            <button ref="collectionsButton" type="button" class="menu-link w-full gap-2"
              aria-controls="collection-links" :aria-expanded="collectionsOpen" @click="collectionsOpen = !collectionsOpen">
              Collections <ChevronDown class="h-4 w-4" :class="{ 'rotate-180': collectionsOpen }" />
            </button>
            <ul v-show="collectionsOpen" id="collection-links" class="rounded-[14px] bg-soie xl:absolute xl:right-0 xl:top-full xl:z-10 xl:mt-2 xl:min-w-56 xl:border xl:border-ligne xl:bg-white xl:py-2 xl:shadow-[0_8px_24px_rgba(59,43,40,.08)]">
              <li v-for="collection in collections" :key="collection.slug">
                <a :href="`/collections/selection/${encodeURIComponent(collection.slug)}`"
                  class="block px-5 py-3 font-serif hover:text-champagne-ink">{{ collection.name }}</a>
              </li>
            </ul>
          </div>
          <NuxtLink to="/la-maison" class="menu-link" @click="menuOpen = false">
            La maison <ArrowRight class="h-4 w-4 text-champagne-ink xl:hidden" />
          </NuxtLink>
          <NuxtLink to="/livraison" class="mt-5 block py-2 text-sm text-sourdine xl:hidden" @click="menuOpen = false">Livraison & questions fréquentes</NuxtLink>
        </nav>
        <button type="button"
          class="flex h-10 min-w-10 items-center justify-center gap-1.5 rounded-full border border-champagne px-3 text-[13px] tabular-nums transition-colors hover:bg-halo"
          aria-label="Ouvrir le panier" aria-haspopup="dialog" @click="openCart">
          <ShoppingBag class="h-4 w-4" :stroke-width="1.5" />
          <ClientOnly><span v-if="cart.itemCount">{{ cart.itemCount }}</span></ClientOnly>
        </button>
      </div>
    </div>
  </header>
  <Teleport to="body">
    <!-- Le dialog natif assure le focus modal et la fermeture avec Échap sans dépendance UI supplémentaire. -->
    <dialog ref="cartDialog" aria-labelledby="cart-title"
      class="fixed inset-y-0 right-0 left-auto m-0 ml-auto h-dvh max-h-none w-full max-w-md border-0 bg-white p-0 text-brun shadow-2xl backdrop:bg-brun/40"
      @click="event => { if (event.target === cartDialog) closeCart() }">
      <div class="flex h-full flex-col p-6 sm:p-8">
        <div class="flex items-center justify-between border-b border-ligne pb-5">
          <h2 id="cart-title" class="font-serif text-3xl">Votre panier</h2>
          <button type="button" aria-label="Fermer le panier"
            class="flex h-11 w-11 items-center justify-center rounded-full hover:bg-halo" @click="closeCart">
            <X class="h-5 w-5" />
          </button>
        </div>
        <div class="flex-1 overflow-y-auto py-6">
          <div v-if="!cart.items.length" class="py-16 text-center">
            <ShoppingBag class="mx-auto h-9 w-9 text-champagne-ink" />
            <p class="mt-6 font-serif text-2xl">Votre écrin attend ses bijoux.</p>
            <p class="mt-3 text-sm leading-6 text-sourdine">Un coup de cœur se cache peut-être dans la collection.</p>
            <NuxtLink to="/collections/tous-les-bijoux"
              class="mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-brun px-6 text-sm text-white"
              @click="closeCart">Découvrir les bijoux</NuxtLink>
          </div>
          <div v-for="item in cart.items" :key="item.id" class="flex gap-4 border-b border-ligne py-5 first:pt-0">
            <NuxtImg v-if="item.image" :src="item.image" format="webp" :alt="item.name" width="80" height="96" densities="1x 2x"
              class="h-24 w-20 shrink-0 rounded-[10px] bg-halo object-cover" />
            <div class="min-w-0 flex-1">
              <p class="font-serif text-lg leading-snug">{{ item.name }}</p>
              <p class="mt-2 text-xs text-sourdine">Quantité : {{ item.quantity }}</p>
              <div class="mt-3 flex items-center justify-between gap-2"><button type="button"
                  class="min-h-8 text-xs text-sourdine underline underline-offset-4 hover:text-brun"
                  @click="cart.removeItem(item.id)">Retirer</button><span class="text-sm">{{ money(item.price *
                  item.quantity) }}</span></div>
            </div>
          </div>
        </div>
        <div v-if="cart.items.length" class="border-t border-ligne pt-5">
          <PromoCodeForm class="mb-5" />
          <div class="flex items-center justify-between text-base"><span>Sous-total</span><span>{{ money(cart.total)
              }}</span></div>
          <div v-if="cart.discountAmount" class="mt-2 flex items-center justify-between text-sm text-green-700">
            <span>Réduction · {{ cart.promoCode }}</span><span>− {{ money(cart.discountAmount) }}</span>
          </div>
          <div v-if="cart.discountAmount" class="mt-2 flex items-center justify-between font-medium">
            <span>Après remise</span><span>{{ money(cart.totalAfterDiscount) }}</span>
          </div>
          <p aria-live="polite" class="mt-2 text-xs leading-5 text-sourdine">
            {{ shippingMessage(cart.total) }}
          </p>
          <NuxtLink to="/checkout"
            class="mt-5 flex min-h-14 items-center justify-center gap-3 rounded-full bg-brun px-4 text-sm text-white transition hover:bg-brun-2"
            @click="closeCart">Passer commande
            <ArrowRight class="h-4 w-4" />
          </NuxtLink>
          <p class="mt-3 text-center text-[11px] text-sourdine">Paiement sécurisé par Mollie</p>
        </div>
      </div>
    </dialog>
  </Teleport>
</template>

<style scoped>
.menu-link {
  @apply flex items-center justify-between border-b border-ligne py-4 font-serif text-xl xl:border-0 xl:py-2 xl:whitespace-nowrap xl:font-sans xl:text-sm xl:text-brun-2;
}
.mobile-only {
  @apply xl:hidden;
}
.menu-link:hover, .menu-link.router-link-active, .desk-link:hover, .desk-link.router-link-active {
  @apply text-champagne-ink;
}
</style>
