import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { podomatic } from './podomatic.js'

const embedCases: Array<EmbedCase> = [
  ['https://podomatic.com/embed/html5/episode/10076958', 'episode', { id: '10076958' }],
  ['https://podomatic.com/embed/html5/podcast/2295001', 'podcast', { id: '2295001' }],
  [
    'https://podomatic.com/embed/v2/podcast/5476235?episode_id=11083318',
    'episode',
    { podcastId: '5476235', episodeId: '11083318' },
  ],
  ['https://podomatic.com/embed/v2/podcast/5476235', 'podcast', { podcastId: '5476235' }],
  ['https://www.podomatic.com/episodes/10076958', 'episode', { id: '10076958' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://www.podomatic.com/embed/html5/episode/10076958?style=small',
    'episode',
    { id: '10076958' },
  ],
  ['https://podomatic.com/embed/html5/episode/10076958/', 'episode', { id: '10076958' }],
]

const refusedEmbedValues: Array<string> = [
  'https://podomatic.com/embed/html5/episode/latest',
  'https://podomatic.com/embed/html5/channel/2295001',
  'https://podomatic.com/embed/html5/2episode/10076958',
  'https://www.podomatic.com/embed/html5/2295001',
  'https://www.podomatic.com/widget/html5/episode/10076958',
  'https://podomatic.com/embed/v2/podcast/..%2F..%2Fadmin?episode_id=11083318',
  'https://evil.test/embed/html5/episode/10076958',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://podomatic.com/embed/html5/episode/10076958?autoplay=false',
    'https://podomatic.com/embed/html5/episode/10076958',
  ],
  [
    'https://podomatic.com/embed/v2/podcast/5476235',
    'https://podomatic.com/embed/v2/podcast/5476235',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.podomatic.com/embed/v2/podcast/5476235?episode_id=11083318&theme=light',
    'https://podomatic.com/embed/v2/podcast/5476235?episode_id=11083318',
  ],
  [
    'https://www.podomatic.com/embed/html5/podcast/2295001',
    'https://podomatic.com/embed/html5/podcast/2295001',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.podomatic.com/embed/html5/episode/10076958?style=small',
    'https://www.podomatic.com/episodes/10076958',
  ],
  [
    'https://podomatic.com/embed/v2/podcast/5476235?episode_id=11083318',
    'https://www.podomatic.com/episodes/11083318',
  ],
]

const pagelessEmbedValues: Array<string> = [
  'https://podomatic.com/embed/html5/podcast/2295001',
  'https://podomatic.com/embed/v2/podcast/5476235',
]

describe('podomatic', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(podomatic, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(podomatic.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(podomatic, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(podomatic.getPageUrl(value)).toBe(expected)
  })

  it.each(pagelessEmbedValues)('should build no page for %s', (value) => {
    expect(podomatic.getPageUrl(value)).toBeUndefined()
  })

  describe('a subdomain the caller passes', () => {
    it('should build the page of a podcast player under that subdomain', () => {
      const value = 'https://podomatic.com/embed/v2/podcast/5476235'
      const pageOptions = { values: { subdomain: 'truthloveparent' } }
      const expected = 'https://www.podomatic.com/podcasts/truthloveparent'

      expect(podomatic.getPageUrl(value, pageOptions)).toBe(expected)
    })

    it('should build the page of an html5 podcast player under that subdomain', () => {
      const value = 'https://podomatic.com/embed/html5/podcast/5476235'
      const pageOptions = { values: { subdomain: 'truthloveparent' } }
      const expected = 'https://www.podomatic.com/podcasts/truthloveparent'

      expect(podomatic.getPageUrl(value, pageOptions)).toBe(expected)
    })

    it('should build no page for a subdomain that is no host label', () => {
      const value = 'https://podomatic.com/embed/v2/podcast/5476235'
      const pageOptions = { values: { subdomain: 'truth/love' } }

      expect(podomatic.getPageUrl(value, pageOptions)).toBeUndefined()
    })

    it('should read no player from a podcast page', () => {
      const value = 'https://www.podomatic.com/podcasts/truthloveparent'

      expect(podomatic.readUrl(value)).toBeUndefined()
    })
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(podomatic, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(podomatic, [value, expected], true)
    })
  })
})
