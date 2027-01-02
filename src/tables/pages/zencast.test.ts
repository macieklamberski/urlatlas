import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { zencast } from './zencast.js'

const pageCases: Array<PageCase> = [
  ['https://skjaer-i-sjoeen.zencast.website/', 'podcast', { slug: 'skjaer-i-sjoeen' }],
  ['https://skjaer-i-sjoeen.zencast.website/episodes/12', 'podcast', { slug: 'skjaer-i-sjoeen' }],
  ['https://media.zencast.fm/skjaer-i-sjoeen', 'podcast', { slug: 'skjaer-i-sjoeen' }],
  ['https://media.zencast.fm/skjaer-i-sjoeen/rss', 'podcast', { slug: 'skjaer-i-sjoeen' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://media.zencast.fm/Scaling-X/rss', 'podcast', { slug: 'scaling-x' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://skjaer-i-sjoeen.zencast.website/episodes/12',
    'https://skjaer-i-sjoeen.zencast.website/',
  ],
  ['https://media.zencast.fm/skjaer-i-sjoeen/rss', 'https://skjaer-i-sjoeen.zencast.website/'],
  ['https://media.zencast.fm/Scaling-X/rss', 'https://scaling-x.zencast.website/'],
]

describe('zencast', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(zencast, [value, key, params], false)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(zencast, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(zencast.getMainUrl(value)).toBe(expected)
  })
})
