import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { donorbox } from './donorbox.js'

const playerCases: Array<PlayerCase> = [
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
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://donorbox.org/embed/kde-community/', 'form', { slug: 'kde-community' }],
  ['https://www.donorbox.org/embed/kde-community', 'form', { slug: 'kde-community' }],
]

const refusedPlayerValues: Array<string> = [
  'https://donorbox.org/embed',
  'https://donorbox.org/embed/donation-form-248/x',
  'https://donorbox.org/embed/..%2Fx',
  'https://donorbox.org/nonprofit-blog/end-of-year-giving-statistics',
  'https://evil.test/embed/donation-form-248',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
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

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://www.donorbox.org/kde-community/', 'https://donorbox.org/embed/kde-community'],
]

describe('donorbox', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(donorbox, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(donorbox.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(donorbox, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(donorbox, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(donorbox, [value, expected], true)
    })
  })
})
