import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { telegram } from './telegram.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://t.me/tochkapress/111424?embed=1',
    'post',
    { channel: 'tochkapress', messageId: '111424' },
  ],
  [
    'https://t.me/international_documentary_festival_news/42',
    'post',
    {
      scheme: 'https',
      host: 't.me',
      channel: 'international_documentary_festival_news',
      messageId: '42',
    },
  ],
  [
    'https://telegram.me/rvvoenkor/12345?embed=1',
    'post',
    { scheme: 'https', host: 'telegram.me', channel: 'rvvoenkor', messageId: '12345' },
  ],
  [
    'https://telegram.dog/rvvoenkor/12345?embed=1',
    'post',
    { scheme: 'https', host: 'telegram.dog', channel: 'rvvoenkor', messageId: '12345' },
  ],
  [
    'https://t.me/UkrzalInfo/8220',
    'post',
    { scheme: 'https', host: 't.me', channel: 'UkrzalInfo', messageId: '8220' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://t.me/durov/1/',
    'post',
    { scheme: 'https', host: 't.me', channel: 'durov', messageId: '1' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://t.me/rvvoenkor',
  'https://t.me/tochkapress/latest',
  'https://t.me/tochkapress/45/111424?embed=1',
  'https://t.me/c/1234567/89',
  'https://t.me/joinchat/AAAAAEjuMbcYbBLTLA',
  'https://t.me/share/url?url=https://example.com',
  'https://t.me/..%2Fx/a%2Fb',
  'https://evil.test/durov/1?embed=1',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://t.me/rybar/54321', 'https://t.me/rybar/54321?embed=1'],
  ['https://telegram.me/rvvoenkor/12345?embed=1', 'https://t.me/rvvoenkor/12345?embed=1'],
  ['https://telegram.dog/rvvoenkor/12345?embed=1', 'https://t.me/rvvoenkor/12345?embed=1'],
  ['http://t.me/nft/3?embed=1&userpic=false', 'https://t.me/nft/3?embed=1'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://t.me/durov/1/', 'https://t.me/durov/1?embed=1'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://t.me/tochkapress/111424?embed=1', 'https://t.me/tochkapress/111424'],
  ['https://telegram.me/rvvoenkor/12345?embed=1', 'https://t.me/rvvoenkor/12345'],
]

describe('telegram', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(telegram, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(telegram.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(telegram, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(telegram.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(telegram, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(telegram, [value, expected], true)
    })
  })
})
