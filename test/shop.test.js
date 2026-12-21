import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import test from 'node:test'
import shop from '../src/data/shop.json' with { type: 'json' }

test('every product has a name and a positive price', () => {
  assert.ok(shop.products.length > 0)
  for (const p of shop.products) {
    assert.ok(p.name)
    assert.ok(p.price > 0, `${p.name} needs a price`)
  }
})

// The contact page and the opening hours are created live in the demo.
test('the site ships without a contact page or opening hours', () => {
  assert.equal(existsSync(new URL('../src/pages/contact.astro', import.meta.url)), false)
  assert.equal('hours' in shop, false)
})
