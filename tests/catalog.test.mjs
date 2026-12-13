import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { menuCategories, menuProducts } from '../src/data/menu.ts'

test('catalog contains all 16 verified products grouped into four categories', () => {
  assert.equal(menuCategories.length, 4)
  assert.equal(menuProducts.length, 16)
  for (const category of menuCategories) {
    const products = menuProducts.filter(product => product.categoryId === category.id)
    assert.equal(products.length, 4, `${category.label} has four products`)
  }
})

test('all catalog products reference a local image asset', () => {
  for (const product of menuProducts) {
    assert.ok(product.image.startsWith('/images/'), `${product.name} has a local image URL`)
    const path = decodeURIComponent(product.image.slice(1))
    assert.ok(existsSync(new URL(`../public/${path}`, import.meta.url)), `${product.name} image exists`)
    assert.ok(Number.isFinite(product.price) && product.price > 0, `${product.name} has a valid price`)
  }
})
