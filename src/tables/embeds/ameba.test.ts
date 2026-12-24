import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { ameba } from './ameba.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://static.blog-video.jp/?v=t4RyJ77EsGURDnTBfbpkBe1P',
    'video',
    { id: 't4RyJ77EsGURDnTBfbpkBe1P' },
  ],
  [
    'https://ameblo.jp/s/embed/reblog-card/ncbar/entry-12423195042.html',
    'entry',
    { username: 'ncbar', entryId: '12423195042' },
  ],
  [
    'https://ameblo.jp/tony-9/entry-12854455300.html',
    'entry',
    { scheme: 'https', host: 'ameblo.jp', username: 'tony-9', entryId: '12854455300' },
  ],
  [
    'https://ameblo.jp/p/embed/sd-milk/image-12806733695-15295885078.html',
    'image',
    { username: 'sd-milk', entryId: '12806733695', imageId: '15295885078' },
  ],
  [
    'https://ameblo.jp/tony-9/image-12854455300-15446105444.html',
    'image',
    {
      scheme: 'https',
      host: 'ameblo.jp',
      username: 'tony-9',
      entryId: '12854455300',
      imageId: '15446105444',
    },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://ameblo.jp/s/embed/reblog-card/ncbar/ENTRY-12423195042.html',
    'entry',
    { username: 'ncbar', entryId: '12423195042' },
  ],
  [
    'https://ameblo.jp/s/embed/reblog-card/ncbar/entry-12423195042.html/',
    'entry',
    { username: 'ncbar', entryId: '12423195042' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://ameblo.jp/s/embed/reblog-card/ncbar/entry-latest.html',
  'https://ameblo.jp/p/embed/sd-milk/image-latest-cover.html',
  'https://ameblo.jp/s/embed/reblog-card/ncbar/entry-12423195042.html/amp',
  'https://ameblo.jp/sd-milk/p/embed/sd-milk/image-12806733695-15295885078.html',
  'https://static.blog-video.jp/',
  'https://evil.test/?v=MCLP3ViB',
  'https://evil.test/s/embed/reblog-card/ncbar/entry-12423195042.html',
  'https://evil.test/p/embed/sd-milk/image-1-2.html',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'http://static.blog-video.jp/?v=t4RyJ77EsGURDnTBfbpkBe1P',
    'https://static.blog-video.jp/?v=t4RyJ77EsGURDnTBfbpkBe1P',
  ],
  [
    'https://ameblo.jp/s/embed/reblog-card/tony-9/entry-12854455300.html?reblogAmebaId=do5raelian',
    'https://ameblo.jp/s/embed/reblog-card/tony-9/entry-12854455300.html',
  ],
  [
    'https://ameblo.jp/laguna-tsuru/entry-12446025182.html',
    'https://ameblo.jp/s/embed/reblog-card/laguna-tsuru/entry-12446025182.html',
  ],
  [
    'https://ameblo.jp/p/embed/sd-milk/image-12806733695-15295885078.html?utm_source=feed',
    'https://ameblo.jp/p/embed/sd-milk/image-12806733695-15295885078.html',
  ],
  [
    'https://ameblo.jp/sd-milk/image-12806733695-15295885078.html',
    'https://ameblo.jp/p/embed/sd-milk/image-12806733695-15295885078.html',
  ],
  [
    'https://ameblo.jp/s/embed/reblog-card/..%2Fx/entry-12423195042.html',
    'https://ameblo.jp/s/embed/reblog-card/..%2Fx/entry-12423195042.html',
  ],
  [
    'https://ameblo.jp/s/embed/reblog-card/laguna-tsuru/entry-12446025182.html?reblogAmebaId=laguna-tsuru&amp;isLightPreview=true',
    'https://ameblo.jp/s/embed/reblog-card/laguna-tsuru/entry-12446025182.html',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.ameblo.jp/P/EMBED/sd-milk/IMAGE-12806733695-15295885078.HTML',
    'https://ameblo.jp/p/embed/sd-milk/image-12806733695-15295885078.html',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://ameblo.jp/s/embed/reblog-card/ncbar/entry-12423195042.html',
    'https://ameblo.jp/ncbar/entry-12423195042.html',
  ],
  [
    'https://ameblo.jp/p/embed/sd-milk/image-12806733695-15295885078.html',
    'https://ameblo.jp/sd-milk/image-12806733695-15295885078.html',
  ],
]

describe('ameba', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(ameba, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(ameba.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(ameba, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(ameba.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(ameba, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(ameba, [value, expected], true)
    })
  })
})
