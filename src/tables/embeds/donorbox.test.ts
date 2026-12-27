import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { donorbox } from './donorbox.js'

const embedCases: Array<EmbedCase> = [
  ['https://donorbox.org/embed/kde-community', 'form', { slug: 'kde-community' }],
  [
    'https://donorbox.org/embed/global-voices-challenge',
    'form',
    { slug: 'global-voices-challenge' },
  ],
  [
    'https://donorbox.org/embed/donation-form-248?amount=25',
    'form',
    { slug: 'donation-form-248', amount: '25' },
  ],
  [
    'https://donorbox.org/embed/donation-form-248?language=en',
    'form',
    { slug: 'donation-form-248', language: 'en' },
  ],
  [
    'https://donorbox.org/embed/donation-form-248?default_interval=m',
    'form',
    { slug: 'donation-form-248', default_interval: 'm' },
  ],
  ['https://donorbox.org/kde-community', 'form', { slug: 'kde-community' }],
  ['https://donorbox.org/embed', 'form', { slug: 'embed' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://donorbox.org/embed/kde-community/', 'form', { slug: 'kde-community' }],
  ['https://www.donorbox.org/embed/kde-community', 'form', { slug: 'kde-community' }],
]

const refusedEmbedValues: Array<string> = [
  'https://donorbox.org/embed/donation-form-248/x',
  'https://donorbox.org/embed/..%2Fx',
  'https://donorbox.org/nonprofit-blog/end-of-year-giving-statistics',
  'https://evil.test/embed/donation-form-248',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://donorbox.org/embed/kde-community?default_interval=o&hide_donation_meter=true',
    'https://donorbox.org/embed/kde-community?default_interval=o',
  ],
  [
    'https://donorbox.org/embed/donation-form-248?default_interval=m&amount=25',
    'https://donorbox.org/embed/donation-form-248?amount=25&default_interval=m',
  ],
  [
    'https://donorbox.org/kde-community?default_interval=a',
    'https://donorbox.org/embed/kde-community?default_interval=a',
  ],
  ['https://donorbox.org/kde-community', 'https://donorbox.org/embed/kde-community'],
  ['http://donorbox.org/embed/kde-community', 'https://donorbox.org/embed/kde-community'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.donorbox.org/kde-community/', 'https://donorbox.org/embed/kde-community'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://donorbox.org/embed/donation-form-248?amount=25',
    'https://donorbox.org/donation-form-248',
  ],
]

describe('donorbox', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(donorbox, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(donorbox.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(donorbox, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(donorbox.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(donorbox, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(donorbox, [value, expected], true)
    })
  })
})
