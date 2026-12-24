import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { scribd } from './scribd.js'

const embedCases: Array<EmbedCase> = [
  ['https://www.scribd.com/embeds/526446879/content', 'document', { id: '526446879' }],
  [
    'https://www.scribd.com/embeds/488306777/content?access_key=key-ZJXG4sWak4icye8tCa8g&start_page=1',
    'document',
    { id: '488306777', access_key: 'key-ZJXG4sWak4icye8tCa8g', start_page: '1' },
  ],
  [
    'https://fr.scribd.com/embeds/488306777/content',
    'document',
    { scheme: 'https', host: 'fr.scribd.com', id: '488306777' },
  ],
  [
    'https://www.scribd.com/embeds/108992419',
    'document',
    { scheme: 'https', host: 'www.scribd.com', id: '108992419' },
  ],
  [
    'https://www.scribd.com/document/526446879/some-slug',
    'document',
    { scheme: 'https', host: 'www.scribd.com', id: '526446879', slug: 'some-slug' },
  ],
  [
    'https://www.scribd.com/document/526446879',
    'document',
    { scheme: 'https', host: 'www.scribd.com', id: '526446879' },
  ],
  [
    'https://www.scribd.com/doc/108992419',
    'document',
    { scheme: 'https', host: 'www.scribd.com', id: '108992419' },
  ],
  [
    'https://www.scribd.com/doc/108992419/some-slug',
    'document',
    { scheme: 'https', host: 'www.scribd.com', id: '108992419', slug: 'some-slug' },
  ],
  [
    'https://www.scribd.com/mobile/doc/173385168',
    'document',
    { scheme: 'https', host: 'www.scribd.com', id: '173385168' },
  ],
  [
    'https://www.scribd.com/mobile/document/173385168',
    'document',
    { scheme: 'https', host: 'www.scribd.com', id: '173385168' },
  ],
  [
    'https://www.scribd.com/mobile/embeds/173385168/content',
    'document',
    { scheme: 'https', host: 'www.scribd.com', id: '173385168' },
  ],
  [
    'http://d.scribd.com/ScribdViewer.swf?document_id=55715&access_key=key-abc',
    'document',
    { scheme: 'http', host: 'd.scribd.com', id: '55715', access_key: 'key-abc' },
  ],
  [
    'https://d1.scribdassets.com/ScribdViewer.swf?document_id=108992419&access_key=key-13davbc',
    'document',
    { id: '108992419', access_key: 'key-13davbc' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://www.scribd.com/EMBEDS/526446879/CONTENT', 'document', { id: '526446879' }],
  ['https://www.scribd.com/embeds/526446879/content/', 'document', { id: '526446879' }],
  [
    'https://d1.scribdassets.com/scribdviewer.swf?document_id=108992419',
    'document',
    { id: '108992419' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://www.scribd.com/explore',
  'https://www.scribd.com/x/document/526446879',
  'https://www.scribd.com/embeds/',
  'https://html.scribdassets.com/doc/108992419',
  'https://html.scribdassets.com/img/document/108992419/111x142/3a5c0f/1.jpg',
  'http://d1.scribdassets.com/ScribdViewer.swf?access_key=key-abc',
  'http://d1.scribdassets.com/ScribdViewer.swf/page?document_id=108992419',
  'http://evil.test/ScribdViewer.swf?document_id=108992419',
  'https://scribd.com.evil.test/embeds/526446879/content',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'http://d1.scribdassets.com/ScribdViewer.swf?document_id=12236822&access_key=key-196wuw8zci2vzyzu1ifb&page=1&version=1&viewMode=list',
    'https://www.scribd.com/embeds/12236822/content?access_key=key-196wuw8zci2vzyzu1ifb&start_page=1',
  ],
  [
    'https://fr.scribd.com/embeds/488306777/content?start_page=1&view_mode=scroll&access_key=key-ZJXG4sWak4icye8tCa8g',
    'https://www.scribd.com/embeds/488306777/content?access_key=key-ZJXG4sWak4icye8tCa8g&start_page=1',
  ],
  ['http://www.scribd.com/embeds/108992419', 'https://www.scribd.com/embeds/108992419/content'],
  [
    'https://www.scribd.com/document/526446879/some-slug',
    'https://www.scribd.com/embeds/526446879/content',
  ],
  ['https://www.scribd.com/doc/108992419', 'https://www.scribd.com/embeds/108992419/content'],
  [
    'https://www.scribd.com/mobile/doc/173385168',
    'https://www.scribd.com/embeds/173385168/content',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.scribd.com/EMBEDS/526446879/CONTENT/',
    'https://www.scribd.com/embeds/526446879/content',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.scribd.com/embeds/488306777/content?access_key=key-ZJXG4sWak4icye8tCa8g&start_page=1',
    'https://www.scribd.com/document/488306777',
  ],
  ['https://www.scribd.com/doc/108992419/some-slug', 'https://www.scribd.com/document/108992419'],
]

describe('scribd', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(scribd, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(scribd.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(scribd, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(scribd.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(scribd, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(scribd, [value, expected], true)
    })
  })
})
