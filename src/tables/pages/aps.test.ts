import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { aps } from './aps.js'

const pageCases: Array<PageCase> = [
  ['https://journals.aps.org/prl/', 'journal', { journal: 'prl' }],
  ['https://journals.aps.org/prl/recent', 'journal', { journal: 'prl' }],
  ['https://journals.aps.org/prl/abstract/10.1103/example', 'journal', { journal: 'prl' }],
  ['https://journals.aps.org/prab/', 'journal', { journal: 'prab' }],
  ['https://journals.aps.org/apsos/', 'journal', { journal: 'apsos' }],
  ['https://feeds.aps.org/rss/recent/prl.xml', 'journal', { journal: 'prl' }],
  ['https://feeds.aps.org/rss/accepted/prl.xml', 'journal', { journal: 'prl' }],
  ['https://feeds.aps.org/rss/prlsuggestions.xml', 'journal', { journal: 'prl' }],
  ['https://feeds.aps.org/rss/recent/prlsuggestions.xml', 'journal', { journal: 'prl' }],
  ['https://journals.aps.org/', 'site', {}],
  ['https://journals.aps.org/feeds', 'site', {}],
  ['https://feeds.aps.org/rss/allsuggestions.xml', 'site', {}],
  [
    'https://feeds.aps.org/rss/tocsec/PRL-NuclearPhysics.xml',
    'site',
    { section: 'PRL-NuclearPhysics' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://journals.aps.org/prl', 'journal', { journal: 'prl' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://journals.aps.org/prl/recent', 'https://journals.aps.org/prl/'],
  ['https://feeds.aps.org/rss/recent/prstab.xml', 'https://journals.aps.org/prab/'],
  ['https://feeds.aps.org/rss/accepted/prstab.xml', 'https://journals.aps.org/prab/'],
  ['https://feeds.aps.org/rss/prstabsuggestions.xml', 'https://journals.aps.org/prab/'],
  ['https://feeds.aps.org/rss/recent/prstper.xml', 'https://journals.aps.org/prper/'],
  ['https://feeds.aps.org/rss/accepted/prstper.xml', 'https://journals.aps.org/prper/'],
  ['https://feeds.aps.org/rss/prstpersuggestions.xml', 'https://journals.aps.org/prper/'],
  ['https://feeds.aps.org/rss/allsuggestions.xml', 'https://journals.aps.org/'],
]

const refusedPageValues: Array<string> = [
  'https://journals.aps.org/about',
  'https://journals.aps.org/prstab/',
  'https://feeds.aps.org/rss/recent/physics.xml',
  'https://example.com/prl/',
]

describe('aps', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(aps, [value, key, params], false)
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(aps.getMainUrl(value)).toBe(expected)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(aps.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(aps, [value, key, params], true)
    })
  })
})
