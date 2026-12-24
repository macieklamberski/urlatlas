import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { pixiv } from './pixiv.js'

const embedCases: Array<EmbedCase> = [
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
  ['https://embed.pixiv.net/oembed_iframe.php?type=novel&id=21843457', 'novel', { id: '21843457' }],
  ['https://www.pixiv.net/novel/show.php?id=21843457', 'novel', { id: '21843457' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://pixiv.net/artworks/149288339', 'illust', { scheme: 'https', id: '149288339' }],
]

const refusedEmbedValues: Array<string> = [
  'https://embed.pixiv.net/oembed_iframe.php?type=zzqx&id=21843457',
  'https://embed.pixiv.net/oembed_iframe.php?type=NOVEL&id=21843457',
  'https://embed.pixiv.net/oembed_iframe.php?type=novel&id=1%262',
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

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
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
  [
    'https://www.pixiv.net/novel/show.php?id=21843457',
    'https://embed.pixiv.net/oembed_iframe.php?type=novel&id=21843457',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://embed.pixiv.net/oembed_iframe.php?type=illust&amp;id=93349282&amp;utm_source=feed',
    'https://embed.pixiv.net/oembed_iframe.php?type=illust&id=93349282',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://embed.pixiv.net/oembed_iframe.php?type=illust&id=149288339',
    'https://www.pixiv.net/artworks/149288339',
  ],
  [
    'https://embed.pixiv.net/embed_mk2.php?id=21083839_8595a4d2c55cbfd73b6d1bcd386bde6e',
    'https://www.pixiv.net/artworks/21083839',
  ],
  [
    'https://embed.pixiv.net/oembed_iframe.php?type=novel&id=21843457',
    'https://www.pixiv.net/novel/show.php?id=21843457',
  ],
]

describe('pixiv', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(pixiv, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(pixiv.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(pixiv, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(pixiv.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(pixiv, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(pixiv, [value, expected], true)
    })
  })
})
