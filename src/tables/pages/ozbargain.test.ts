import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { ozbargain } from './ozbargain.js'

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.cheapies.nz/deals/popular?page=1', 'https://www.cheapies.nz/deals/popular'],
  ['https://www.cheapies.nz/brand/apple/products', 'https://www.cheapies.nz/brand/apple'],
  [
    'https://www.ozbargain.com.au/deals/jetstar.com/feed',
    'https://www.ozbargain.com.au/deals/jetstar.com',
  ],
]

const pageCases: Array<PageCase> = [
  [
    'https://www.ozbargain.com.au/',
    'front-page',
    { host: 'www.ozbargain.com.au', scheme: 'https' },
  ],
  [
    'https://www.ozbargain.com.au/feed',
    'front-page',
    { host: 'www.ozbargain.com.au', scheme: 'https' },
  ],
  [
    'https://www.ozbargain.com.au/deals',
    'deals',
    { host: 'www.ozbargain.com.au', scheme: 'https' },
  ],
  [
    'https://www.ozbargain.com.au/deals/feed',
    'deals',
    { host: 'www.ozbargain.com.au', scheme: 'https' },
  ],
  [
    'https://www.ozbargain.com.au/deals/popular',
    'popular-deals',
    { host: 'www.ozbargain.com.au', scheme: 'https' },
  ],
  [
    'https://www.ozbargain.com.au/deals/popular/feed',
    'popular-deals',
    { host: 'www.ozbargain.com.au', scheme: 'https' },
  ],
  [
    'https://www.ozbargain.com.au/freebies',
    'freebies',
    { host: 'www.ozbargain.com.au', scheme: 'https' },
  ],
  [
    'https://www.ozbargain.com.au/freebies/feed',
    'freebies',
    { host: 'www.ozbargain.com.au', scheme: 'https' },
  ],
  [
    'https://www.ozbargain.com.au/deals/jetstar.com',
    'store',
    { host: 'www.ozbargain.com.au', store: 'jetstar.com', scheme: 'https' },
  ],
  [
    'https://www.ozbargain.com.au/deals/jetstar.com/feed',
    'store',
    { host: 'www.ozbargain.com.au', store: 'jetstar.com', scheme: 'https' },
  ],
  [
    'https://www.ozbargain.com.au/deals/amazon.com.au/A324363ZPJ926W',
    'seller',
    {
      host: 'www.ozbargain.com.au',
      store: 'amazon.com.au',
      seller: 'A324363ZPJ926W',
      scheme: 'https',
    },
  ],
  [
    'https://www.ozbargain.com.au/deals/amazon.com.au/A324363ZPJ926W/feed',
    'seller',
    {
      host: 'www.ozbargain.com.au',
      store: 'amazon.com.au',
      seller: 'A324363ZPJ926W',
      scheme: 'https',
    },
  ],
  [
    'https://www.ozbargain.com.au/competition',
    'competitions',
    { host: 'www.ozbargain.com.au', scheme: 'https' },
  ],
  [
    'https://www.ozbargain.com.au/competition/feed',
    'competitions',
    { host: 'www.ozbargain.com.au', scheme: 'https' },
  ],
  [
    'https://www.ozbargain.com.au/competition/draw',
    'competition-group',
    { host: 'www.ozbargain.com.au', group: 'draw', scheme: 'https' },
  ],
  [
    'https://www.ozbargain.com.au/competition/draw/feed',
    'competition-group',
    { host: 'www.ozbargain.com.au', group: 'draw', scheme: 'https' },
  ],
  [
    'https://www.ozbargain.com.au/tag/lego',
    'tag',
    { host: 'www.ozbargain.com.au', tag: 'lego', scheme: 'https' },
  ],
  [
    'https://www.ozbargain.com.au/tag/lego/feed',
    'tag',
    { host: 'www.ozbargain.com.au', tag: 'lego', scheme: 'https' },
  ],
  [
    'https://www.ozbargain.com.au/brand/apple',
    'brand',
    { host: 'www.ozbargain.com.au', brand: 'apple', scheme: 'https' },
  ],
  [
    'https://www.ozbargain.com.au/brand/apple/feed',
    'brand',
    { host: 'www.ozbargain.com.au', brand: 'apple', scheme: 'https' },
  ],
  [
    'https://www.ozbargain.com.au/product/xiaomi-redmi-note-9s',
    'product',
    { host: 'www.ozbargain.com.au', product: 'xiaomi-redmi-note-9s', scheme: 'https' },
  ],
  [
    'https://www.ozbargain.com.au/product/xiaomi-redmi-note-9s/feed',
    'product',
    { host: 'www.ozbargain.com.au', product: 'xiaomi-redmi-note-9s', scheme: 'https' },
  ],
  [
    'https://www.ozbargain.com.au/cat/travel',
    'category',
    { host: 'www.ozbargain.com.au', category: 'travel', scheme: 'https' },
  ],
  [
    'https://www.ozbargain.com.au/cat/travel/feed',
    'category',
    { host: 'www.ozbargain.com.au', category: 'travel', scheme: 'https' },
  ],
  [
    'https://www.ozbargain.com.au/location/vietnam',
    'location',
    { host: 'www.ozbargain.com.au', location: 'vietnam', scheme: 'https' },
  ],
  [
    'https://www.ozbargain.com.au/location/vietnam/feed',
    'location',
    { host: 'www.ozbargain.com.au', location: 'vietnam', scheme: 'https' },
  ],
  [
    'https://www.cheapies.nz/brand/apple/products',
    'brand',
    { host: 'www.cheapies.nz', brand: 'apple', scheme: 'https' },
  ],
  [
    'https://www.cheapies.nz/tag/lego/popular',
    'tag',
    { host: 'www.cheapies.nz', tag: 'lego', scheme: 'https' },
  ],
  [
    'https://www.cheapies.nz/product/xiaomi-redmi-note-9s/deals',
    'product',
    { host: 'www.cheapies.nz', product: 'xiaomi-redmi-note-9s', scheme: 'https' },
  ],
  [
    'https://www.cheapies.nz/cat/travel/popular',
    'category',
    { host: 'www.cheapies.nz', category: 'travel', scheme: 'https' },
  ],
  [
    'https://www.cheapies.nz/location/vietnam/popular',
    'location',
    { host: 'www.cheapies.nz', location: 'vietnam', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://www.cheapies.nz/tag/lego/',
    'tag',
    { host: 'www.cheapies.nz', tag: 'lego', scheme: 'https' },
  ],
  ['https://cheapies.nz/tag/lego', 'tag', { host: 'cheapies.nz', tag: 'lego', scheme: 'https' }],
]

describe('ozbargain', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(ozbargain, [value, key, params], false)
  })

  it('should return undefined for a deal', () => {
    const value = 'https://www.cheapies.nz/node/58497'

    expect(ozbargain.readUrl(value)).toBeUndefined()
  })

  it('should return undefined for a user', () => {
    const value = 'https://www.cheapies.nz/user/1'

    expect(ozbargain.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(ozbargain, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(ozbargain.getMainUrl(value)).toBe(expected)
  })
})
