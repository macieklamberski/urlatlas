import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { pixiv } from './pixiv.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://embed.pixiv.net/oembed_iframe.php?type=illust&id=149288339',
    'illust',
    { id: '149288339' },
  ],
  [
    'https://embed.pixiv.net/embed_mk2.php?id=21083839_8595a4d2c55cbfd73b6d1bcd386bde6e',
    'illust',
    { id: '21083839', hash: '8595a4d2c55cbfd73b6d1bcd386bde6e' },
  ],
  [
    'http://embed.pixiv.net/code.php?id=12233044_207713685a42a25dbbc43c976b610482',
    'illust',
    { id: '12233044', hash: '207713685a42a25dbbc43c976b610482' },
  ],
  ['https://embed.pixiv.net/fixed.php?id=149288339', 'illust', { id: '149288339' }],
  ['https://www.pixiv.net/artworks/93349282', 'illust', { scheme: 'https', id: '93349282' }],
  [
    'https://www.pixiv.net/en/artworks/149288339',
    'illust',
    { scheme: 'https', language: 'en', id: '149288339' },
  ],
  [
    'https://www.pixiv.net/member_illust.php?mode=medium&illust_id=68454421',
    'illust',
    { scheme: 'https', id: '68454421' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://pixiv.net/artworks/149288339', 'illust', { scheme: 'https', id: '149288339' }],
]

const refusedPlayerValues: Array<string> = [
  'https://embed.pixiv.net/oembed_iframe.php?type=novel&id=93349282',
  'https://embed.pixiv.net/OEMBED_IFRAME.PHP?type=illust&id=149288339',
  'https://embed.pixiv.net/oembed_iframe.php?type=illust&id=../other',
  'https://embed.pixiv.net/framed.php?type=illust&id=93349282',
  'https://embed.pixiv.net/fixed.php',
  'https://embed.pixiv.net/fixed.php/extra?id=149288339',
  'https://embed.pixiv.net/x/fixed.php?id=149288339',
  'https://www.pixiv.net/artworks/45958594/extra',
  'https://www.pixiv.net/member.php?id=5931',
  'https://evil.test/fixed.php?id=149288339',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://embed.pixiv.net/embed_mk2.php?id=20876902_3eb1f86c6564f3f6b250710fc5f386e0&size=small&border=on&done=null',
    'https://embed.pixiv.net/oembed_iframe.php?type=illust&id=20876902',
  ],
  [
    'https://embed.pixiv.net/fixed.php?id=149288339',
    'https://embed.pixiv.net/oembed_iframe.php?type=illust&id=149288339',
  ],
  [
    'http://www.pixiv.net/member_illust.php?mode=medium&illust_id=45958594',
    'https://embed.pixiv.net/oembed_iframe.php?type=illust&id=45958594',
  ],
  [
    'https://www.pixiv.net/artworks/32104226',
    'https://embed.pixiv.net/oembed_iframe.php?type=illust&id=32104226',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://embed.pixiv.net/oembed_iframe.php?type=illust&amp;id=93349282&amp;utm_source=feed',
    'https://embed.pixiv.net/oembed_iframe.php?type=illust&id=93349282',
  ],
]

describe('pixiv', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(pixiv, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(pixiv.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(pixiv, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(pixiv, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(pixiv, [value, expected], true)
    })
  })
})
