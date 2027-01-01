import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { biorxiv } from './biorxiv.js'

const pageCases: Array<PageCase> = [
  ['https://www.biorxiv.org/collection/cell-biology', 'subject', { subject: 'cell-biology' }],
  ['https://www.medrxiv.org/collection/oncology', 'medrxiv-subject', { subject: 'oncology' }],
  ['https://connect.biorxiv.org/relate/content/181', 'collection', { collectionId: '181' }],
  ['https://connect.medrxiv.org/relate/feed/181', 'medrxiv-collection', { collectionId: '181' }],
  ['https://connect.biorxiv.org/group/content/12', 'channel', { channelId: '12' }],
  ['https://connect.biorxiv.org/group/feed/12', 'channel', { channelId: '12' }],
  ['https://www.biorxiv.org/content/early/recent', 'all', {}],
  ['https://www.medrxiv.org/content/early/recent', 'medrxiv-all', {}],
  [
    'https://connect.medrxiv.org/medrxiv_xml.php?subject=oncology',
    'medrxiv-all',
    { subject: 'oncology' },
  ],
  ['https://www.medrxiv.org/', 'medrxiv-all', {}],
  ['https://www.biorxiv.org/', 'all', {}],
  [
    'https://connect.biorxiv.org/biorxiv_xml.php?subject=cell_biology',
    'all',
    { subject: 'cell_biology' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.biorxiv.org/collection/neuroscience/', 'subject', { subject: 'neuroscience' }],
  ['https://biorxiv.org/collection/neuroscience', 'subject', { subject: 'neuroscience' }],
  ['https://medrxiv.org/collection/oncology', 'medrxiv-subject', { subject: 'oncology' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://connect.biorxiv.org/biorxiv_xml.php?subject=cell_biology',
    'https://www.biorxiv.org/content/early/recent',
  ],
  ['https://connect.biorxiv.org/relate/feed/181', 'https://connect.biorxiv.org/relate/content/181'],
  ['https://connect.medrxiv.org/relate/feed/181', 'https://connect.medrxiv.org/relate/content/181'],
]

const refusedPageValues: Array<string> = [
  'https://www.biorxiv.org/about-biorxiv',
  'https://connect.biorxiv.org/news/feed',
  'https://example.com/collection/neuroscience',
]

describe('biorxiv', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(biorxiv, [value, key, params], false)
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(biorxiv.getMainUrl(value)).toBe(expected)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(biorxiv.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(biorxiv, [value, key, params], true)
    })
  })
})
