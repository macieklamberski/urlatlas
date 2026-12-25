import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead, expectSchemeRead } from '../../platforms/cases.js'
import { atypon } from './atypon.js'

const pageCases: Array<PageCase> = [
  [
    'https://www.tandfonline.com/toc/rjhr20/current',
    'journal',
    { host: 'www.tandfonline.com', code: 'rjhr20', scheme: 'https' },
  ],
  ['https://onlinelibrary.wiley.com/journal/15214095', 'wiley-journal', { code: '15214095' }],
  [
    'https://dl.acm.org/toc/tog/current',
    'journal',
    { host: 'dl.acm.org', code: 'tog', scheme: 'https' },
  ],
  [
    'https://www.science.org/journal/science',
    'journal',
    { host: 'www.science.org', code: 'science', scheme: 'https' },
  ],
  [
    'https://www.tandfonline.com/loi/tprs20',
    'journal',
    { host: 'www.tandfonline.com', code: 'tprs20', scheme: 'https' },
  ],
  ['https://onlinelibrary.wiley.com/toc/15406261/2025/80/1', 'wiley-journal', { code: '15406261' }],
  [
    'https://www.tandfonline.com/journals/tprs20',
    'journal',
    { host: 'www.tandfonline.com', code: 'tprs20', scheme: 'https' },
  ],
  [
    'https://journals.sagepub.com/home/asr',
    'journal',
    { host: 'journals.sagepub.com', code: 'asr', scheme: 'https' },
  ],
  [
    'https://www.tandfonline.com/toc/tprs20/current',
    'journal',
    { host: 'www.tandfonline.com', code: 'tprs20', scheme: 'https' },
  ],
  ['https://onlinelibrary.wiley.com/journal/15406261', 'wiley-journal', { code: '15406261' }],
  ['http://onlinelibrary.wiley.com/journal/15406261', 'wiley-journal', { code: '15406261' }],
  [
    'http://www.tandfonline.com/toc/tprs20/current',
    'journal',
    { host: 'www.tandfonline.com', code: 'tprs20', scheme: 'http' },
  ],
  [
    'https://onlinelibrary.wiley.com/feed/15214095/most-recent',
    'wiley-journal',
    { code: '15214095' },
  ],
  [
    'https://onlinelibrary.wiley.com/feed/15214095/most-cited',
    'wiley-journal',
    { code: '15214095' },
  ],
  [
    'https://onlinelibrary.wiley.com/action/showFeed?type=etoc&feed=rss&jc=15214095',
    'wiley-journal',
    { code: '15214095' },
  ],
  [
    'https://onlinelibrary.wiley.com/action/showFeed/feed?type=etoc&jc=15214095',
    'wiley-journal',
    { code: '15214095' },
  ],
  [
    'https://onlinelibrary.wiley.com/action/showMostCitedArticlesFeed?journalCode=15214095',
    'wiley-journal',
    { code: '15214095' },
  ],
  [
    'https://dl.acm.org/action/showFeed?type=etoc&feed=rss&jc=tog',
    'journal',
    { code: 'tog', scheme: 'https', host: 'dl.acm.org' },
  ],
  [
    'https://dl.acm.org/action/showFeed?type=axatoc&feed=rss&jc=tog',
    'journal',
    { code: 'tog', scheme: 'https', host: 'dl.acm.org' },
  ],
  [
    'https://dl.acm.org/action/showFeed/feed?type=etoc&jc=tog',
    'journal',
    { code: 'tog', scheme: 'https', host: 'dl.acm.org' },
  ],
  [
    'https://www.tandfonline.com/feed/rss/rjhr20',
    'journal',
    { host: 'www.tandfonline.com', code: 'rjhr20', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://www.nejm.org/TOC/evid/current',
    'journal',
    { host: 'www.nejm.org', code: 'evid', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.science.org/',
  'https://example.com/toc/rjhr20/current',
  'https://dl.acm.org/doi/10.1145/3592433',
  'https://dl.acm.org/toc/',
  'https://dl.acm.org/journals',
  'https://www.science.org',
  'https://example.com/toc/tog/current',
  'https://example.com/',
  'https://dl.acm.org/doi/10.1145/3290605.3300233',
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://onlinelibrary.wiley.com/action/showFeed?type=etoc&feed=rss&jc=15406261',
    'https://onlinelibrary.wiley.com/toc/15406261',
  ],
  [
    'https://onlinelibrary.wiley.com/action/showFeed/feed?type=etoc&jc=15406261',
    'https://onlinelibrary.wiley.com/toc/15406261',
  ],
  [
    'https://onlinelibrary.wiley.com/action/showFeed?type=axatoc&feed=rss&jc=15406261',
    'https://onlinelibrary.wiley.com/toc/15406261',
  ],
  [
    'https://onlinelibrary.wiley.com/action/showFeed/feed?type=axatoc&jc=15406261',
    'https://onlinelibrary.wiley.com/toc/15406261',
  ],
  ['https://dl.acm.org/action/showFeed?type=etoc&feed=rss&jc=tog', 'https://dl.acm.org/toc/tog'],
  ['https://dl.acm.org/action/showFeed/feed?type=etoc&jc=tog', 'https://dl.acm.org/toc/tog'],
  ['https://dl.acm.org/action/showFeed?type=axatoc&feed=rss&jc=tog', 'https://dl.acm.org/toc/tog'],
  ['https://dl.acm.org/action/showFeed/feed?type=axatoc&jc=tog', 'https://dl.acm.org/toc/tog'],
]

describe('atypon', () => {
  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expectMainUrl(atypon, [value, expected], false)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(atypon, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(atypon.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://onlinelibrary.wiley.com/Journal/15214095'
    const page = atypon.readUrl(value)

    expect(page?.key).toBe('wiley-journal')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(atypon, [value, key, params], true)
    })
  })
})
