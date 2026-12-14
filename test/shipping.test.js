import assert from 'node:assert/strict'
import test from 'node:test'
import { amountUntilFreeShipping, shippingAmountFor, shippingMessage } from '../app/lib/shipping.js'

test('la livraison est offerte dès 45 € en point relais et dès 80 € à domicile', () => {
  for (const [subtotal, pickup, home] of [
    [44.99, 3.9, 7.9],
    [45, 0, 7.9],
    [79.99, 0, 7.9],
    [80, 0, 0],
    [120, 0, 0]
  ]) {
    assert.equal(shippingAmountFor('pickup', subtotal), pickup)
    assert.equal(shippingAmountFor('home', subtotal), home)
  }
})

test('le panier annonce le prochain seuil puis la gratuité des deux modes', () => {
  assert.equal(amountUntilFreeShipping('pickup', 44.99), 0.01)
  assert.equal(amountUntilFreeShipping('home', 79.99), 0.01)
  assert.match(shippingMessage(44.99), /Encore 0,01.*en point relais/)
  assert.match(shippingMessage(45), /point relais est offerte.*35,00.*à domicile/)
  assert.match(shippingMessage(80), /offerte en point relais et à domicile/)
})
