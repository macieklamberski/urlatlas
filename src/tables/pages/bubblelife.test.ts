import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { bubblelife } from './bubblelife.js'

const pageCases: Array<PageCase> = [
  [
    'https://sandysprings.bubblelife.com/community/superplotter',
    'community',
    { host: 'sandysprings.bubblelife.com', community: 'superplotter', scheme: 'https' },
  ],
  [
    'https://sandysprings.bubblelife.com/community/superplotter/type/rssinfo',
    'community',
    {
      host: 'sandysprings.bubblelife.com',
      community: 'superplotter',
      scheme: 'https',
    },
  ],
  [
    'https://denver.bubblelife.com/community/denver_ireporter/library/35828711',
    'library',
    {
      host: 'denver.bubblelife.com',
      community: 'denver_ireporter',
      id: '35828711',
      scheme: 'https',
    },
  ],
  [
    'https://denver.bubblelife.com/community/denver_ireporter/library/35828711/key/350370744/Colorados_Small_Business_Boom_Trends_and_Talent_Strategies_for_the_Future',
    'library',
    {
      host: 'denver.bubblelife.com',
      community: 'denver_ireporter',
      id: '35828711',
      scheme: 'https',
    },
  ],
  [
    'https://plano.bubblelife.com/community/plano_news/type/rssinfo',
    'community',
    {
      host: 'plano.bubblelife.com',
      community: 'plano_news',
      scheme: 'https',
    },
  ],
  [
    'https://maplegrove.bubblelife.com/community/maplegrove_news/type/rssinfo',
    'community',
    {
      host: 'maplegrove.bubblelife.com',
      community: 'maplegrove_news',
      scheme: 'https',
    },
  ],
  [
    'https://sandysprings.bubblelife.com/community/superplotter/library/1',
    'library',
    { host: 'sandysprings.bubblelife.com', community: 'superplotter', id: '1', scheme: 'https' },
  ],
  [
    'https://coppell.bubblelife.com/community/acme_law_pc_56',
    'community',
    { host: 'coppell.bubblelife.com', community: 'acme_law_pc_56', scheme: 'https' },
  ],
  [
    'http://sandysprings.bubblelife.com/community/superplotter',
    'community',
    { host: 'sandysprings.bubblelife.com', community: 'superplotter', scheme: 'http' },
  ],
  [
    'https://denver.bubblelife.com/community/denver_ireporter',
    'community',
    { host: 'denver.bubblelife.com', community: 'denver_ireporter', scheme: 'https' },
  ],
  [
    'https://plano.bubblelife.com/community/plano_news',
    'community',
    { host: 'plano.bubblelife.com', community: 'plano_news', scheme: 'https' },
  ],
  [
    'https://denver.bubblelife.com/community/denver_ireporter/library/35828711/type/rssinfo',
    'library-rssinfo',
    {
      host: 'denver.bubblelife.com',
      community: 'denver_ireporter',
      id: '35828711',
      scheme: 'https',
    },
  ],
  [
    'https://maplegrove.bubblelife.com/community/maplegrove_news/library/35660940/type/rssinfo',
    'library-rssinfo',
    {
      host: 'maplegrove.bubblelife.com',
      community: 'maplegrove_news',
      id: '35660940',
      scheme: 'https',
    },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://sandysprings.bubblelife.com/Community/SuperPlotter',
    'community',
    { host: 'sandysprings.bubblelife.com', community: 'superplotter', scheme: 'https' },
  ],
  [
    'https://sandysprings.bubblelife.com/community/SuperPlotter',
    'community',
    { host: 'sandysprings.bubblelife.com', community: 'superplotter', scheme: 'https' },
  ],
  [
    'https://denver.bubblelife.com/Community/Denver_IReporter/library/35828711',
    'library',
    {
      host: 'denver.bubblelife.com',
      community: 'denver_ireporter',
      id: '35828711',
      scheme: 'https',
    },
  ],
  [
    'https://denver.bubblelife.com/community/Denver_IReporter/library/35828711',
    'library',
    {
      host: 'denver.bubblelife.com',
      community: 'denver_ireporter',
      id: '35828711',
      scheme: 'https',
    },
  ],
  [
    'https://denver.bubblelife.com/community/denver_ireporter/library/35828711/type/rssinfo/',
    'library-rssinfo',
    {
      host: 'denver.bubblelife.com',
      community: 'denver_ireporter',
      id: '35828711',
      scheme: 'https',
    },
  ],
]

const refusedPageValues: Array<string> = [
  'https://coppell.bubblelife.com/',
  'https://coppell.bubblelife.com/communitys/acme_law_pc_56',
  'https://bubblelife.com/community/superplotter',
  'https://www.bubblelife.com/community/superplotter',
  'https://example.com/community/superplotter',
]

describe('bubblelife', () => {
  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://sandysprings.bubblelife.com/Community/SuperPlotter'
    const page = bubblelife.readUrl(value)

    expect(page?.key).toBe('community')
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(bubblelife, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(bubblelife.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(bubblelife, [value, key, params], true)
    })
  })
})
