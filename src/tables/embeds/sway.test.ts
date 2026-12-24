import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { sway } from './sway.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://sway.cloud.microsoft/s/LOFHixZPMN68d3u8/embed',
    'presentation',
    { id: 'LOFHixZPMN68d3u8' },
  ],
  [
    'https://sway.com/s/s7OAd7CG19agnTuf/embed',
    'presentation',
    { scheme: 'https', host: 'sway.com', id: 's7OAd7CG19agnTuf' },
  ],
  [
    'https://sway.office.com/s/s7OAd7CG19agnTuf/embed',
    'presentation',
    { scheme: 'https', host: 'sway.office.com', id: 's7OAd7CG19agnTuf' },
  ],
  [
    'https://sway.cloud.microsoft/LOFHixZPMN68d3u8',
    'presentation',
    { scheme: 'https', host: 'sway.cloud.microsoft', id: 'LOFHixZPMN68d3u8' },
  ],
  [
    'https://sway.office.com/LOFHixZPMN68d3u8',
    'presentation',
    { scheme: 'https', host: 'sway.office.com', id: 'LOFHixZPMN68d3u8' },
  ],
  [
    'http://sway.com/s/7H3GVVffXtH1U4Wf/embed',
    'presentation',
    { scheme: 'http', host: 'sway.com', id: '7H3GVVffXtH1U4Wf' },
  ],
  [
    'https://sway.cloud.microsoft/s/s7oad7cg19agntuf/embed',
    'presentation',
    { id: 's7oad7cg19agntuf' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://sway.cloud.microsoft/S/s7OAd7CG19agnTuf/EMBED',
    'presentation',
    { id: 's7OAd7CG19agnTuf' },
  ],
  [
    'https://sway.com/s/LOFHixZPMN68d3u8/embed/',
    'presentation',
    { scheme: 'https', host: 'sway.com', id: 'LOFHixZPMN68d3u8' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://sway.cloud.microsoft/s/s7OAd7CG19agnTuf',
  'https://sway.cloud.microsoft/x/s7OAd7CG19agnTuf/embed',
  'https://sway.cloud.microsoft/x/s/s7OAd7CG19agnTuf/embed',
  'https://sway.cloud.microsoft/s/s7OAd7CG19agnTuf/embed/extra',
  'https://sway.com.evil.test/s/s7OAd7CG19agnTuf/embed',
  'https://evil.test/s/s7OAd7CG19agnTuf/embed',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://sway.com/s/s7OAd7CG19agnTuf/embed',
    'https://sway.cloud.microsoft/s/s7OAd7CG19agnTuf/embed',
  ],
  [
    'https://sway.office.com/s/s7OAd7CG19agnTuf/embed',
    'https://sway.cloud.microsoft/s/s7OAd7CG19agnTuf/embed',
  ],
  [
    'https://sway.cloud.microsoft/LOFHixZPMN68d3u8',
    'https://sway.cloud.microsoft/s/LOFHixZPMN68d3u8/embed',
  ],
  [
    'https://sway.cloud.microsoft/s/s7OAd7CG19agnTuf/embed?utm_source=newsletter',
    'https://sway.cloud.microsoft/s/s7OAd7CG19agnTuf/embed',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://sway.cloud.microsoft/S/s7OAd7CG19agnTuf/EMBED',
    'https://sway.cloud.microsoft/s/s7OAd7CG19agnTuf/embed',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://sway.cloud.microsoft/s/LOFHixZPMN68d3u8/embed',
    'https://sway.cloud.microsoft/LOFHixZPMN68d3u8',
  ],
  [
    'https://sway.office.com/s/s7OAd7CG19agnTuf/embed',
    'https://sway.cloud.microsoft/s7OAd7CG19agnTuf',
  ],
]

describe('sway', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(sway, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(sway.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(sway, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(sway.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(sway, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(sway, [value, expected], true)
    })
  })
})
