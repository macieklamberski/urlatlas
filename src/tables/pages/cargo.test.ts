import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { cargo } from './cargo.js'

const pageCases: Array<PageCase> = [
  ['https://cargo.site/', 'home', {}],
  ['https://cargo.site/templates', 'home', {}],
  ['https://cargocollective.com/', 'home', {}],
  ['https://cargocollective.com/gallery', 'home', {}],
  ['https://cargocollective.com/gallery/rss', 'home', {}],
  ['https://cargocollective.com/mondrian', 'user', { user: 'mondrian' }],
  ['https://cargocollective.com/rss/mondrian', 'user', { user: 'mondrian' }],
  ['https://cargocollective.com/feed-rss.php?url=mondrian', 'user', { user: 'mondrian' }],
  ['https://cargocollective.com/mondrian/Broadway-Boogie-Woogie', 'user', { user: 'mondrian' }],
  ['https://hronik.cargo.site/', 'site', { site: 'hronik' }],
  ['https://hronik.cargo.site/rss', 'site', { site: 'hronik' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://cargocollective.com/ThatcherKeats/', 'user', { user: 'thatcherkeats' }],
  ['https://cargocollective.com/rss/ThatcherKeats/', 'user', { user: 'thatcherkeats' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://cargocollective.com/rss/ThatcherKeats', 'https://cargocollective.com/thatcherkeats'],
  ['https://cargocollective.com/gallery/rss', 'https://cargo.site/'],
  ['https://hronik.cargo.site/rss', 'https://hronik.cargo.site/'],
]

describe('cargo', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(cargo, [value, key, params], false)
  })

  it('should return undefined for a site on its own domain', () => {
    const value = 'https://example.com/rss'

    expect(cargo.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(cargo, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(cargo.getMainUrl(value)).toBe(expected)
  })
})
