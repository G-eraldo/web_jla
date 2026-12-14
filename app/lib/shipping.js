export const FREE_SHIPPING_THRESHOLDS = Object.freeze({ pickup: 45, home: 80 })
export const SHIPPING_PRICES = Object.freeze({ pickup: 3.9, home: 7.9 })

export const SHIPPING_OFFER = `Livraison offerte dès ${FREE_SHIPPING_THRESHOLDS.pickup} € en point relais et dès ${FREE_SHIPPING_THRESHOLDS.home} € à domicile`

export function amountUntilFreeShipping(method, subtotal) {
  const threshold = FREE_SHIPPING_THRESHOLDS[method]
  if (!Number.isFinite(threshold)) throw new RangeError(`Mode de livraison inconnu : ${method}`)
  const subtotalCents = Math.round(Number(subtotal) * 100)
  if (!Number.isFinite(subtotalCents) || subtotalCents < 0) return threshold
  return Math.max(0, threshold * 100 - subtotalCents) / 100
}

export function shippingAmountFor(method, subtotal) {
  return amountUntilFreeShipping(method, subtotal) === 0 ? 0 : SHIPPING_PRICES[method]
}

const euros = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' })

export function shippingMessage(subtotal) {
  const pickup = amountUntilFreeShipping('pickup', subtotal)
  if (pickup) return `Encore ${euros.format(pickup)} pour la livraison offerte en point relais.`
  const home = amountUntilFreeShipping('home', subtotal)
  if (home) return `La livraison en point relais est offerte. Encore ${euros.format(home)} pour la livraison offerte à domicile.`
  return 'La livraison est offerte en point relais et à domicile.'
}
