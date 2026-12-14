<script setup>
import { FREE_SHIPPING_THRESHOLDS } from '~/lib/shipping'

definePageMeta({ layout: 'default' })

useSeoMeta({
  title: 'Conditions générales de vente',
  description: 'CGV Maison JLA : commande, livraison, rétractation de 14 jours, garanties légales et médiation CM2C.',
  ogTitle: 'Conditions générales de vente',
  ogDescription: 'Conditions générales de vente applicables aux commandes Maison JLA.'
})
</script>

<template>
  <section class="bg-[#fffaf6] px-6 py-16 sm:px-8 sm:py-24">
    <article class="mx-auto max-w-3xl text-sm leading-7 text-[#514640]">
      <p class="text-xs uppercase tracking-[.2em] text-[#9b712d]">Maison JLA</p>
      <h1 class="mt-4 font-serif text-5xl text-[#302722] sm:text-6xl">Conditions générales de vente</h1>
      <p class="mt-6 text-[#776b64]">Version en vigueur au 14 décembre 2026.</p>
      <p class="mt-8">Les présentes conditions générales de vente encadrent les commandes de bijoux proposées par Maison
        JLA à des consommateurs en France métropolitaine. La commande s’effectue sans création de compte.</p>

      <div class="mt-12 space-y-12">
        <section>
          <h2 class="font-serif text-3xl text-[#302722]">1. Vendeuse et champ d’application</h2>
          <p class="mt-4">La vendeuse est <strong>Julia Touret, entrepreneur individuel, exerçant sous le nom commercial
              Maison JLA</strong>, 5 Rue Joliot-Curie, 80200 Doingt, France. SIREN : <strong>109 541 771</strong>. SIRET
            : <strong>109 541 771 00019</strong>. RCS Amiens <strong>109 541 771</strong>. TVA non applicable, article 293 B du CGI. E-mail : <a
              class="text-[#9b712d] underline underline-offset-4"
              href="mailto:contact@maisonjla.fr">contact@maisonjla.fr</a>. Téléphone : <a
              class="text-[#9b712d] underline underline-offset-4" href="tel:+33677886909">06 77 88 69 09</a>.</p>
          <p class="mt-4">Les présentes CGV s’appliquent aux ventes de bijoux fantaisie artisanaux, assemblés, fabriqués
            ou revendus par Maison JLA, conclues avec des acheteurs agissant à des fins non professionnelles.</p>
        </section>

        <section>
          <h2 class="font-serif text-3xl text-[#302722]">2. Produits et disponibilité</h2>
          <p class="mt-4">Les caractéristiques essentielles, matières, dimensions, photographies et prix de chaque
            produit sont présentés sur sa fiche. Le client doit en prendre connaissance avant de commander. Les
            photographies illustrent les produits avec le plus grand soin ; de légères différences de couleur ou
            d’aspect peuvent résulter de l’écran ou du caractère artisanal d’une pièce, sans affecter ses
            caractéristiques essentielles.</p>
          <p class="mt-4">Les offres sont valables tant qu’elles sont visibles, dans la limite des stocks disponibles.
            Si une indisponibilité est constatée après paiement, Maison JLA en informe le client et rembourse le produit
            indisponible.</p>
        </section>

        <section>
          <h2 class="font-serif text-3xl text-[#302722]">3. Commande sans compte</h2>
          <p class="mt-4">Le client ajoute les produits à son panier, peut en modifier les quantités ou les retirer,
            puis renseigne ses coordonnées et choisit son mode de livraison. Aucun compte client n’est créé et aucun
            espace personnel ni historique de commande en ligne n’est proposé.</p>
          <p class="mt-4">Avant le paiement, le client vérifie le détail de sa commande, le prix total, les frais de
            livraison et les informations saisies. Il accepte les présentes CGV au moyen d’une case non précochée, puis
            confirme son obligation de paiement. La vente devient définitive après confirmation du paiement par Mollie.
            Maison JLA adresse ensuite un e-mail récapitulatif comprenant la facture et une copie des CGV applicables à
            la commande.</p>
          <p class="mt-4">Maison JLA peut refuser ou annuler une commande pour un motif légitime, notamment une fraude
            suspectée, un paiement refusé, une indisponibilité ou un litige de paiement antérieur.</p>
        </section>

        <section>
          <h2 class="font-serif text-3xl text-[#302722]">4. Prix</h2>
          <p class="mt-4">Les prix applicables sont ceux affichés en euros sur le site au moment de la commande. Julia
            Touret bénéficie de la franchise en base de TVA : <strong>TVA non applicable, article 293 B du Code général
              des impôts</strong>. Les prix affichés correspondent donc au prix net à payer, hors frais de livraison.
          </p>
          <p class="mt-4">La livraison en point relais coûte 3,90 € et est offerte dès {{ FREE_SHIPPING_THRESHOLDS.pickup }} €.
            La livraison à domicile coûte 7,90 € et est offerte dès {{ FREE_SHIPPING_THRESHOLDS.home }} €.
            Ces seuils s’appliquent au montant des produits avant remise. Les frais et le montant total dû sont affichés avant validation.</p>
        </section>

        <section>
          <h2 class="font-serif text-3xl text-[#302722]">5. Paiement</h2>
          <p class="mt-4">Le prix est payable comptant et en totalité au moment de la commande. Les moyens de paiement
            proposés dès le début de la commande sont la carte bancaire, via la page sécurisée de Mollie. D’autres
            moyens peuvent être affichés par Mollie selon la banque du client. Maison JLA ne collecte ni ne conserve les
            données de carte bancaire.</p>
          <p class="mt-4">La commande n’est confirmée qu’après encaissement effectif. En cas de refus, d’annulation ou
            d’expiration du paiement, la commande n’est pas validée.</p>
        </section>

        <section>
          <h2 class="font-serif text-3xl text-[#302722]">6. Livraison</h2>
          <p class="mt-4">Les produits sont livrés en France métropolitaine, à l’adresse indiquée par le client ou au
            point relais sélectionné. Le délai prévu est de <strong>3 à 6 jours ouvrés à compter de la confirmation du
              paiement</strong>. Lorsque plusieurs produits sont commandés, ils sont normalement expédiés ensemble.</p>
          <p class="mt-4">Si ce délai n’est pas respecté, le client peut demander à Maison JLA d’effectuer la livraison
            dans un délai supplémentaire raisonnable. À défaut d’exécution dans ce nouveau délai, il peut résoudre le
            contrat dans les conditions prévues par le Code de la consommation et obtenir le remboursement des sommes
            versées dans les quatorze jours.</p>
          <p class="mt-4">Maison JLA reste responsable de la bonne exécution de la livraison jusqu’à la prise de
            possession physique du colis par le client, sauf si le client choisit lui-même un transporteur non proposé
            par Maison JLA. Le client est invité à signaler rapidement tout colis endommagé, article manquant ou erreur,
            sans que cette invitation limite ses garanties légales.</p>
        </section>

        <section>
          <h2 class="font-serif text-3xl text-[#302722]">7. Droit de rétractation et retours</h2>
          <p class="mt-4">Le client dispose de quatorze jours à compter du lendemain de la réception du produit pour
            notifier sa décision de se rétracter, sans avoir à la motiver. Il peut utiliser la page <NuxtLink
              class="font-medium text-[#9b712d] underline underline-offset-4" to="/retractation">Exercer mon droit de rétractation
            </NuxtLink>, envoyer le formulaire type figurant à la fin des présentes CGV ou adresser toute déclaration
            non ambiguë à Maison JLA par e-mail ou par courrier.</p>
          <p class="mt-4">Après notification, le client renvoie les produits au plus tard dans les quatorze jours à :
            Maison JLA, Julia Touret EI, 5 Rue Joliot-Curie, 80200 Doingt. Les frais directs de retour sont à sa charge.
            Le client peut manipuler le produit uniquement dans la mesure nécessaire pour en établir la nature, les
            caractéristiques et le bon fonctionnement ; sa responsabilité peut être engagée en cas de dépréciation
            résultant de manipulations excessives.</p>
          <p class="mt-4">Maison JLA rembourse tous les paiements reçus, y compris les frais de livraison standard, dans
            les quatorze jours suivant la notification. Le remboursement peut être différé jusqu’à la récupération des
            produits ou jusqu’à la fourniture d’une preuve d’expédition, la première de ces dates étant retenue. Il est
            effectué par le même moyen de paiement, sauf accord exprès contraire et sans frais pour le client.</p>
        </section>

        <section>
          <h2 class="font-serif text-3xl text-[#302722]">8. Garanties légales</h2>
          <div class="mt-5 border-2 border-[#302722] bg-white p-6 sm:p-8">
            <p class="text-xs font-medium uppercase tracking-[.14em] text-[#776b64]">Encadré relatif aux garanties
              légales</p>
            <p class="mt-4">Le consommateur dispose d’un délai de deux ans à compter de la délivrance du bien pour
              obtenir la mise en œuvre de la garantie légale de conformité en cas d’apparition d’un défaut de
              conformité. Durant ce délai, le consommateur n’est tenu d’établir que l’existence du défaut de conformité
              et non la date d’apparition de celui-ci.</p>
            <p class="mt-4">Lorsque le contrat de vente du bien prévoit la fourniture d’un contenu numérique ou d’un
              service numérique de manière continue pendant une durée supérieure à deux ans, la garantie légale est
              applicable à ce contenu numérique ou à ce service numérique tout au long de la période de fourniture
              prévue. Durant ce délai, le consommateur n’est tenu d’établir que l’existence du défaut de conformité
              affectant le contenu numérique ou le service numérique et non la date d’apparition de celui-ci.</p>
            <p class="mt-4">La garantie légale de conformité emporte obligation pour le professionnel, le cas échéant,
              de fournir toutes les mises à jour nécessaires au maintien de la conformité du bien.</p>
            <p class="mt-4">La garantie légale de conformité donne au consommateur droit à la réparation ou au
              remplacement du bien dans un délai de trente jours suivant sa demande, sans frais et sans inconvénient
              majeur pour lui.</p>
            <p class="mt-4">Si le bien est réparé dans le cadre de la garantie légale de conformité, le consommateur
              bénéficie d’une extension de six mois de la garantie initiale.</p>
            <p class="mt-4">Si le consommateur demande la réparation du bien, mais que le vendeur impose le
              remplacement, la garantie légale de conformité est renouvelée pour une période de deux ans à compter de la
              date de remplacement du bien.</p>
            <p class="mt-4">Le consommateur peut obtenir une réduction du prix d’achat en conservant le bien ou mettre
              fin au contrat en se faisant rembourser intégralement contre restitution du bien, si :</p>
            <p class="mt-2">1° Le professionnel refuse de réparer ou de remplacer le bien ;</p>
            <p>2° La réparation ou le remplacement du bien intervient après un délai de trente jours ;</p>
            <p>3° La réparation ou le remplacement du bien occasionne un inconvénient majeur pour le consommateur,
              notamment lorsque le consommateur supporte définitivement les frais de reprise ou d’enlèvement du bien non
              conforme, ou s’il supporte les frais d’installation du bien réparé ou de remplacement ;</p>
            <p>4° La non-conformité du bien persiste en dépit de la tentative de mise en conformité du vendeur restée
              infructueuse.</p>
            <p class="mt-4">Le consommateur a également droit à une réduction du prix du bien ou à la résolution du
              contrat lorsque le défaut de conformité est si grave qu’il justifie que la réduction du prix ou la
              résolution du contrat soit immédiate. Le consommateur n’est alors pas tenu de demander la réparation ou le
              remplacement du bien au préalable.</p>
            <p class="mt-4">Le consommateur n’a pas droit à la résolution de la vente si le défaut de conformité est
              mineur.</p>
            <p class="mt-4">Toute période d’immobilisation du bien en vue de sa réparation ou de son remplacement
              suspend la garantie qui restait à courir jusqu’à la délivrance du bien remis en état.</p>
            <p class="mt-4">Les droits mentionnés ci-dessus résultent de l’application des articles L. 217-1 à L. 217-32
              du code de la consommation.</p>
            <p class="mt-4">Le vendeur qui fait obstacle de mauvaise foi à la mise en œuvre de la garantie légale de
              conformité encourt une amende civile d’un montant maximal de 300 000 euros, qui peut être porté jusqu’à 10
              % du chiffre d’affaires moyen annuel (article L. 241-5 du code de la consommation).</p>
            <p class="mt-4">Le consommateur bénéficie également de la garantie légale des vices cachés en application
              des articles 1641 à 1649 du code civil, pendant une durée de deux ans à compter de la découverte du
              défaut. Cette garantie donne droit à une réduction de prix si le bien est conservé ou à un remboursement
              intégral contre restitution du bien.</p>
          </div>
          <p class="mt-4">Pour exercer une garantie, le client contacte Maison JLA aux coordonnées indiquées à l’article
            1. La mise en conformité est effectuée sans frais. Aucune garantie commerciale supplémentaire n’est
            proposée.</p>
        </section>

        <section>
          <h2 class="font-serif text-3xl text-[#302722]">9. Responsabilité et force majeure</h2>
          <p class="mt-4">Maison JLA répond de la bonne exécution des obligations résultant du contrat. Sa
            responsabilité ne peut toutefois être engagée lorsque l’inexécution résulte du fait imprévisible et
            insurmontable d’un tiers, du fait du client ou d’un événement de force majeure au sens du droit français.
            Aucune stipulation des présentes CGV ne limite les droits impératifs du consommateur.</p>
        </section>

        <section>
          <h2 class="font-serif text-3xl text-[#302722]">10. Données personnelles</h2>
          <p class="mt-4">Les données nécessaires à la commande, au paiement, à la livraison, au service après-vente et
            aux obligations comptables sont traitées conformément à la <NuxtLink
              class="text-[#9b712d] underline underline-offset-4" to="/politique-confidentialite">politique de
              confidentialité</NuxtLink>. Aucun compte client ni newsletter n’est proposé.</p>
        </section>

        <section>
          <h2 class="font-serif text-3xl text-[#302722]">11. Propriété intellectuelle</h2>
          <p class="mt-4">Les textes, photographies, visuels, logos et éléments graphiques du site sont protégés par le
            droit de la propriété intellectuelle. Toute reproduction ou exploitation non autorisée est interdite.</p>
        </section>

        <section>
          <h2 class="font-serif text-3xl text-[#302722]">12. Preuve et archivage</h2>
          <p class="mt-4">Les enregistrements électroniques conservés dans des conditions raisonnables de sécurité
            peuvent servir de preuve des commandes et paiements. Le client reçoit sa référence, son récapitulatif, sa
            facture et les CGV par e-mail. Pour une commande d’au moins 120 €, Maison JLA conserve le contrat pendant
            dix ans et en garantit l’accès au client qui en fait la demande.</p>
        </section>

        <section>
          <h2 class="font-serif text-3xl text-[#302722]">13. Réclamations, médiation et litiges</h2>
          <p class="mt-4">Toute réclamation doit d’abord être adressée à Maison JLA par e-mail à <a
              class="text-[#9b712d] underline underline-offset-4"
              href="mailto:contact@maisonjla.fr">contact@maisonjla.fr</a> ou par courrier à l’adresse indiquée à
            l’article 1.</p>
          <p class="mt-4">Après une réclamation écrite préalable restée sans solution, le client peut recourir
            gratuitement au <strong>Centre de la Médiation de la Consommation de Conciliateurs de Justice CM2C</strong>,
            49 rue de Ponthieu, 75008 Paris, par l’intermédiaire du site <a
              class="text-[#9b712d] underline underline-offset-4" href="https://www.cm2c.net/declarer-un-litige.php"
              target="_blank" rel="noopener noreferrer">cm2c.net</a>.</p>
          <p class="mt-4">Les présentes CGV et les ventes sont soumises au droit français. À défaut de résolution
            amiable, le client peut saisir la juridiction compétente selon les règles de droit commun. Il peut notamment
            saisir la juridiction de son domicile dans les conditions prévues par le Code de la consommation.</p>
        </section>

        <section>
          <h2 class="font-serif text-3xl text-[#302722]">14. Formulaire type de rétractation</h2>
          <p class="mt-4">À compléter et à envoyer uniquement si vous souhaitez vous rétracter :</p>
          <div class="mt-4 space-y-3 border-l-2 border-[#c7a56d] pl-5">
            <p>À l’attention de Julia Touret EI – Maison JLA, 5 Rue Joliot-Curie, 80200 Doingt, contact@maisonjla.fr.
            </p>
            <p>Je vous notifie par la présente ma rétractation du contrat portant sur la vente du ou des biens suivants
              : …</p>
            <p>Commandé(s) le : … / Reçu(s) le : …</p>
            <p>Numéro de commande : …</p>
            <p>Nom du consommateur : …</p>
            <p>Adresse du consommateur : …</p>
            <p>Date : …</p>
            <p>Signature du consommateur, uniquement en cas d’envoi sur papier : …</p>
          </div>
        </section>
      </div>
    </article>
  </section>
</template>
