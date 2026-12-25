import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { colorMeShop } from './colorMeShop.js'

const pageCases: Array<PageCase> = [
  ['https://example.shop-pro.jp/', 'shop', { host: 'example.shop-pro.jp', scheme: 'https' }],
  [
    'https://example.shop-pro.jp/?pid=193633107',
    'shop',
    { productId: '193633107', host: 'example.shop-pro.jp', scheme: 'https' },
  ],
  ['https://myimg2.shop-pro.jp/', 'shop', { host: 'myimg2.shop-pro.jp', scheme: 'https' }],
  ['https://img2shop.shop-pro.jp/', 'shop', { host: 'img2shop.shop-pro.jp', scheme: 'https' }],
]

const refusedPageValues: Array<string> = [
  'http://blog.example.shop-pro.jp/',
  'https://www.shop-pro.jp/',
  'https://img15.shop-pro.jp/',
  'https://acclog001.shop-pro.jp/',
  'https://shop-pro.jp/',
  'https://example.com/',
]

describe('colorMeShop', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(colorMeShop, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(colorMeShop.readUrl(value)).toBeUndefined()
  })
})
