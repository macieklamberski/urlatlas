import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { telegram } from './telegram.js'

const playerCases: Array<PlayerCase> = [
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

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://t.me/durov/1/',
    'post',
    { scheme: 'https', host: 't.me', channel: 'durov', messageId: '1' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://t.me/rvvoenkor',
  'https://t.me/tochkapress/latest',
  'https://t.me/tochkapress/45/111424?embed=1',
  'https://t.me/c/1234567/89',
  'https://t.me/joinchat/AAAAAEjuMbcYbBLTLA',
  'https://t.me/share/url?url=https://example.com',
  'https://t.me/..%2Fx/a%2Fb',
  'https://evil.test/durov/1?embed=1',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://t.me/rybar/54321', 'https://t.me/rybar/54321?embed=1'],
  ['https://telegram.me/rvvoenkor/12345?embed=1', 'https://t.me/rvvoenkor/12345?embed=1'],
  ['https://telegram.dog/rvvoenkor/12345?embed=1', 'https://t.me/rvvoenkor/12345?embed=1'],
  ['http://t.me/nft/3?embed=1&userpic=false', 'https://t.me/nft/3?embed=1'],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://t.me/durov/1/', 'https://t.me/durov/1?embed=1'],
]

describe('telegram', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(telegram, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(telegram.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(telegram, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(telegram, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(telegram, [value, expected], true)
    })
  })
})
