<script setup>
import { LockKeyhole, Package, Truck } from 'lucide-vue-next';
import { FREE_SHIPPING_THRESHOLDS } from '~/lib/shipping'
</script>

<template>
  <footer class="bg-soie text-brun">
    <div class="border-b border-ligne">
      <div class="mx-auto grid max-w-7xl gap-6 px-6 py-8 sm:grid-cols-3 sm:gap-8 sm:px-8">
        <div class="flex items-center gap-4 sm:justify-center">
          <LockKeyhole class="h-5 w-5 shrink-0 text-champagne-ink" />
          <div>
            <p class="text-sm">Paiement sécurisé</p>
            <p class="mt-1 text-xs text-sourdine">En toute confiance avec Mollie</p>
          </div>
        </div>
        <div class="flex items-center gap-4 sm:justify-center">
          <Truck class="h-5 w-5 shrink-0 text-champagne-ink" />
          <div>
            <p class="text-sm">Livraison offerte</p>
            <p class="mt-1 text-xs text-sourdine">Dès {{ FREE_SHIPPING_THRESHOLDS.pickup }} € en point relais et dès {{ FREE_SHIPPING_THRESHOLDS.home }} € à domicile</p>
          </div>
        </div>
        <div class="flex items-center gap-4 sm:justify-center">
          <Package class="h-5 w-5 shrink-0 text-champagne-ink" />
          <div>
            <p class="text-sm">Le plaisir d’un joli détail</p>
            <p class="mt-1 text-xs text-sourdine">Pour vous ou pour offrir</p>
          </div>
        </div>
      </div>
    </div>
    <div
      class="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.6fr_1fr_1fr] lg:gap-16 lg:py-20">
      <div>
        <NuxtLink to="/" class="font-serif text-4xl">Maison JLA<span class="text-champagne-ink">.</span>
        </NuxtLink>
        <p class="mt-5 max-w-xs text-sm leading-7 text-sourdine">Des bijoux à aimer, à porter, à offrir.<br>Et ce petit
          supplément d’éclat qui change tout.</p>
        <NuxtLink to="/la-maison"
          class="mt-6 inline-flex min-h-11 items-center gap-3 border-b border-sourdine text-xs">L’univers
          de la Maison
        </NuxtLink>
      </div>
      <nav aria-label="Collections du pied de page">
        <h2 class="mb-4 text-xs text-sourdine">Trouver votre coup de cœur</h2>
        <NuxtLink to="/collections/tous-les-bijoux" class="block py-2 text-sm hover:underline underline-offset-4">Tous
          les bijoux</NuxtLink>
        <NuxtLink to="/collections/colliers" class="block py-2 text-sm hover:underline underline-offset-4">Colliers
        </NuxtLink>
        <NuxtLink to="/collections/boucles" class="block py-2 text-sm hover:underline underline-offset-4">Boucles
          d’oreilles</NuxtLink>
        <NuxtLink to="/collections/bracelets" class="block py-2 text-sm hover:underline underline-offset-4">Bracelets
        </NuxtLink>
        <NuxtLink to="/collections/bagues" class="block py-2 text-sm hover:underline underline-offset-4">Bagues
        </NuxtLink>
        <NuxtLink to="/collections/parures" class="block py-2 text-sm hover:underline underline-offset-4">Parures</NuxtLink>
      </nav>
      <nav aria-label="Informations du pied de page">
        <h2 class="mb-4 text-xs text-sourdine">À vos côtés</h2>
        <NuxtLink to="/livraison" class="block py-2 text-sm hover:underline underline-offset-4">Livraison & questions
          fréquentes</NuxtLink>
        <NuxtLink to="/la-maison" class="block py-2 text-sm hover:underline underline-offset-4">La Maison</NuxtLink>
        <NuxtLink to="/contact" class="block py-2 text-sm hover:underline underline-offset-4">Contact</NuxtLink>
        <NuxtLink to="/mentions-legales" class="block py-2 text-sm hover:underline underline-offset-4">Mentions légales
        </NuxtLink>
        <NuxtLink to="/conditions-generales-de-vente" class="block py-2 text-sm hover:underline underline-offset-4">
          Conditions générales de vente
        </NuxtLink>
          <NuxtLink to="/retractation" class="block py-2 text-sm hover:underline underline-offset-4">Exercer mon droit de rétractation
          ici
        </NuxtLink>
        <NuxtLink to="/politique-confidentialite" class="block py-2 text-sm hover:underline underline-offset-4">
          Politique de confidentialité</NuxtLink>
      </nav>
    </div>
    <p class="border-t border-ligne px-6 py-6 text-center text-[11px] leading-6 text-sourdine sm:px-8">
      © {{ new Date().getFullYear() }} Maison JLA, tous droits réservés — site édité par
      <a href="https://lafabriqueducode.fr" target="_blank" rel="noopener noreferrer" class="text-sourdine underline-offset-4 hover:underline">La Fabrique du Code</a>
    </p>
  </footer>
</template>
