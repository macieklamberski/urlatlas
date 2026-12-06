import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { instagram } from './instagram.js'

const embedCases: Array<EmbedCase> = [
  ['https://www.instagram.com/p/CaUsPbUquKV/embed/', 'post', { shortcode: 'CaUsPbUquKV' }],
  [
    'https://www.instagram.com/p/CaUsPbUquKV/embed/captioned/',
    'post',
    { shortcode: 'CaUsPbUquKV' },
  ],
  [
    'https://www.instagram.com/p/CaUsPbUquKV/',
    'post',
    { scheme: 'https', host: 'www.instagram.com', shortcode: 'CaUsPbUquKV' },
  ],
  [
    'https://www.instagram.com/aseverofficial/p/CaUsPbUquKV/?utm_source=ig_embed',
    'post',
    {
      scheme: 'https',
      host: 'www.instagram.com',
      handle: 'aseverofficial',
      shortcode: 'CaUsPbUquKV',
    },
  ],
  [
    'https://www.instagram.com/tv/BgPrjlfHcoB/embed/',
    'post',
    { scheme: 'https', host: 'www.instagram.com', shortcode: 'BgPrjlfHcoB' },
  ],
  [
    'https://instagram.com/p/CaUsPbUquKV/embed/',
    'post',
    { scheme: 'https', host: 'instagram.com', shortcode: 'CaUsPbUquKV' },
  ],
  [
    'https://instagr.am/p/CaUsPbUquKV/',
    'post',
    { scheme: 'https', host: 'instagr.am', shortcode: 'CaUsPbUquKV' },
  ],
  ['https://www.instagram.com/reel/DMMWPU6PCU8/embed/', 'reel', { shortcode: 'DMMWPU6PCU8' }],
  [
    'https://www.instagram.com/reel/DGPdABWz84n/embed/captioned/',
    'reel',
    { shortcode: 'DGPdABWz84n' },
  ],
  [
    'https://www.instagram.com/reels/DGPdABWz84n/',
    'reel',
    { scheme: 'https', host: 'www.instagram.com', shortcode: 'DGPdABWz84n' },
  ],
  [
    'https://www.instagram.com/aseverofficial/reel/CaUsPbUquKV/',
    'reel',
    {
      scheme: 'https',
      host: 'www.instagram.com',
      handle: 'aseverofficial',
      shortcode: 'CaUsPbUquKV',
    },
  ],
  [
    'https://s9e.github.io/iframe/2/instagram.min.html#CdT-yWXBsI7#theme=auto',
    'post',
    { shortcode: 'CdT-yWXBsI7', settings: 'theme=auto' },
  ],
  [
    'https://s9e.github.io/iframe/2/instagram.min.html#CdT-yWXBsI7',
    'post',
    { shortcode: 'CdT-yWXBsI7' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://www.instagram.com/p/CaUsPbUquKV/embed', 'post', { shortcode: 'CaUsPbUquKV' }],
  [
    'https://www.instagram.com/gieos.room/p/DFnlw8jsKPG',
    'post',
    { scheme: 'https', host: 'www.instagram.com', handle: 'gieos.room', shortcode: 'DFnlw8jsKPG' },
  ],
  [
    'https://www.instagram.com/REELS/DGPdABWz84n/',
    'reel',
    { scheme: 'https', host: 'www.instagram.com', shortcode: 'DGPdABWz84n' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://www.instagram.com/someuser/',
  'https://www.instagram.com/someuser/embed/',
  'https://www.instagram.com/reel/audio/123456789/',
  'https://www.instagram.com/reels/audio/1234567890/',
  'https://www.instagram.com/x/y/p/CaUsPbUquKV/',
  'https://www.instagram.com/p/CaUsPbUquKV/embed/extra/',
  'https://instagram.com.evil.test/p/CaUsPbUquKV/',
  'https://evil.test/p/CaUsPbUquKV/embed/',
  'https://s9e.github.io/iframe/2/instagram.min.html#x/../../reel/CdWN1jeOWr0',
  'https://example.com/iframe/2/instagram.min.html#CdT-yWXBsI7',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.instagram.com/p/CaUsPbUquKV/embed/captioned/?cr=1&v=14&wp=540&rd=https%3A%2F%2Fexample.com#%7B%22ci%22%3A0%7D',
    'https://www.instagram.com/p/CaUsPbUquKV/embed/captioned/',
  ],
  [
    'https://www.instagram.com/aseverofficial/p/CaUsPbUquKV/?utm_source=ig_embed',
    'https://www.instagram.com/p/CaUsPbUquKV/embed/',
  ],
  ['https://www.instagram.com/tv/BgPrjlfHcoB/', 'https://www.instagram.com/p/BgPrjlfHcoB/embed/'],
  ['http://instagr.am/p/CaUsPbUquKV/', 'https://www.instagram.com/p/CaUsPbUquKV/embed/'],
  [
    'https://www.instagram.com/reels/DGPdABWz84n/',
    'https://www.instagram.com/reel/DGPdABWz84n/embed/',
  ],
  [
    'https://s9e.github.io/iframe/2/instagram.min.html#CdT-yWXBsI7#theme=auto',
    'https://www.instagram.com/p/CdT-yWXBsI7/embed/',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.instagram.com/Reel/CdWN1jeOWr0/',
    'https://www.instagram.com/reel/CdWN1jeOWr0/embed/',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.instagram.com/p/CaUsPbUquKV/embed/captioned/',
    'https://www.instagram.com/p/CaUsPbUquKV/',
  ],
  ['https://www.instagram.com/tv/BgPrjlfHcoB/embed/', 'https://www.instagram.com/p/BgPrjlfHcoB/'],
  [
    'https://www.instagram.com/reel/DGPdABWz84n/embed/',
    'https://www.instagram.com/reel/DGPdABWz84n/',
  ],
]

describe('instagram', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(instagram, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(instagram.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(instagram, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(instagram.getPageUrl(value)).toBe(expected)
  })

  it('should build the embed of a post', () => {
    const value = instagram.buildUrl('post', { shortcode: 'CaUsPbUquKV' })

    expect(value).toBe('https://www.instagram.com/p/CaUsPbUquKV/embed/')
  })

  it('should build the captioned embed of a post', () => {
    const value = instagram.buildUrl(
      'post',
      { shortcode: 'CaUsPbUquKV' },
      { select: (row) => row.variant === 'captioned' },
    )

    expect(value).toBe('https://www.instagram.com/p/CaUsPbUquKV/embed/captioned/')
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(instagram, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(instagram, [value, expected], true)
    })
  })
})
