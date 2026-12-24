import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { calameo } from './calameo.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://v.calameo.com/?bkcode=0077756511c9c6e552299',
    'book',
    { code: '0077756511c9c6e552299' },
  ],
  [
    'https://v.calameo.com/?bkcode=000108536974e8b083351&page=1',
    'book',
    { code: '000108536974e8b083351', page: '1' },
  ],
  [
    'https://v.calameo.com/?bkcode=002574221fb7a74a40f7a&authid=WdhyTr98dSUk',
    'book',
    { code: '002574221fb7a74a40f7a', authid: 'WdhyTr98dSUk' },
  ],
  [
    'https://v.calameo.com/?bkcode=002574221fb7a74a40f7a&AuthID=WdhyTr98dSUk',
    'book',
    { code: '002574221fb7a74a40f7a', authid: 'WdhyTr98dSUk' },
  ],
  [
    'https://v.calameo.com/?bkcode=00051633101e06b4c6198&language=en',
    'book',
    { code: '00051633101e06b4c6198', langid: 'en' },
  ],
  [
    'http://v.calameo.com/2.3/cviewer.swf?bkcode=0077756511c9c6e552299&langid=pt',
    'book',
    { version: '2.3', viewer: 'cviewer.swf', code: '0077756511c9c6e552299', langid: 'pt' },
  ],
  [
    'https://www.calameo.com/books/0077756511c9c6e552299',
    'book',
    { scheme: 'https', host: 'www.calameo.com', code: '0077756511c9c6e552299' },
  ],
  [
    'https://fr.calameo.com/read/0077756511c9c6e552299',
    'book',
    { scheme: 'https', host: 'fr.calameo.com', code: '0077756511c9c6e552299' },
  ],
  [
    'https://v.calameo.com/library/?type=account&id=6112630&rows=5',
    'library',
    { account: '6112630', rows: '5' },
  ],
  [
    'https://www.calameo.com/accounts/5807295',
    'library',
    { scheme: 'https', host: 'www.calameo.com', account: '5807295' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://www.calameo.com/books/0077756511c9c6e552299/',
    'book',
    { scheme: 'https', host: 'www.calameo.com', code: '0077756511c9c6e552299' },
  ],
  ['https://v.calameo.com/library?type=account&id=5807295', 'library', { account: '5807295' }],
]

const refusedEmbedValues: Array<string> = [
  'https://v.calameo.com/library/?type=account&rows=1',
  'https://v.calameo.com/library/?type=zzfabricated&id=5807295&rows=1',
  'https://v.calameo.com/library?subscriptionid=123',
  'https://v.calameo.com/x/library/?type=account&id=5807295&rows=1',
  'https://www.calameo.com/BOOKS/0077756511c9c6e552299',
  'https://evil.test/books/0077756511c9c6e552299',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://v.calameo.com/?bkcode=0047347972d89219ca0ff&mode=mini&utm_source=newsletter',
    'https://v.calameo.com/?bkcode=0047347972d89219ca0ff',
  ],
  [
    'https://v.calameo.com/?bkcode=003091129e04613cb9af5#?secret=2DHDfsehu3',
    'https://v.calameo.com/?bkcode=003091129e04613cb9af5',
  ],
  [
    'https://v.calameo.com/?bkcode=002574221fb7a74a40f7a&AuthID=WdhyTr98dSUk',
    'https://v.calameo.com/?bkcode=002574221fb7a74a40f7a&authid=WdhyTr98dSUk',
  ],
  [
    'http://v.calameo.com/2.1/cmini.swf?bkcode=000247364f239153fcb2f&langid=fr&clickTo=embed&autoFlip=0&page=1',
    'https://v.calameo.com/?bkcode=000247364f239153fcb2f&page=1&langid=fr',
  ],
  [
    'https://v.calameo.com/?bkcode=0054811837ffbce220fd8&language=fr&mode=mini',
    'https://v.calameo.com/?bkcode=0054811837ffbce220fd8&langid=fr',
  ],
  [
    'https://www.calameo.com/read/0077756511c9c6e552299',
    'https://v.calameo.com/?bkcode=0077756511c9c6e552299',
  ],
  [
    'https://v.calameo.com/library/?type=account&id=6112630&rows=5&sortBy=latestPublished&theme=wood',
    'https://v.calameo.com/library/?type=account&id=6112630&rows=5',
  ],
  [
    'https://www.calameo.com/accounts/5807295',
    'https://v.calameo.com/library/?type=account&id=5807295',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://v.calameo.com/library?type=account&id=5807295',
    'https://v.calameo.com/library/?type=account&id=5807295',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://v.calameo.com/?bkcode=0077756511c9c6e552299',
    'https://www.calameo.com/books/0077756511c9c6e552299',
  ],
  [
    'https://v.calameo.com/library/?type=account&id=6112630&rows=5',
    'https://www.calameo.com/accounts/6112630',
  ],
]

describe('calameo', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(calameo, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(calameo.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(calameo, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(calameo.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(calameo, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(calameo, [value, expected], true)
    })
  })
})
