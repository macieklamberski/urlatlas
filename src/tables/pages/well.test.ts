import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { well } from './well.js'

const pageCases: Array<PageCase> = [
  ['https://people.well.com/conf/inkwell.vue/topics/', 'conference', { conference: 'inkwell.vue' }],
  [
    'https://people.well.com/conf/inkwell.vue/topics/newtopics.rss',
    'conference',
    { conference: 'inkwell.vue' },
  ],
  [
    'https://people.well.com/conf/inkwell.vue/topics/568/recent.rss',
    'conference',
    { conference: 'inkwell.vue' },
  ],
  [
    'https://people.well.com/conf/inkwell.vue/topics/568/',
    'conference',
    { conference: 'inkwell.vue' },
  ],
  [
    'https://people.well.com/conf/inkwell.vue/topics/568/Touch-of-Grey-Or-How-The-Gratefu-page01.html',
    'topic',
    {
      conference: 'inkwell.vue',
      topicId: '568',
      page: 'Touch-of-Grey-Or-How-The-Gratefu-page01.html',
    },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://www.well.com/conf/inkwell.vue/topics/568/Touch-of-Grey-Or-How-The-Gratefu-page01.html',
    'topic',
    {
      conference: 'inkwell.vue',
      topicId: '568',
      page: 'Touch-of-Grey-Or-How-The-Gratefu-page01.html',
    },
  ],
  ['https://www.well.com/conf/inkwell.vue/', 'conference', { conference: 'inkwell.vue' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://people.well.com/conf/inkwell.vue/topics/568/recent.rss',
    'https://people.well.com/conf/inkwell.vue/topics/',
  ],
  ['https://www.well.com/conf/inkwell.vue/', 'https://people.well.com/conf/inkwell.vue/topics/'],
  [
    'https://www.well.com/conf/inkwell.vue/topics/568/Touch-of-Grey-Or-How-The-Gratefu-page01.html',
    'https://people.well.com/conf/inkwell.vue/topics/568/Touch-of-Grey-Or-How-The-Gratefu-page01.html',
  ],
]

describe('well', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(well, [value, key, params], false)
  })

  it('should return undefined for the page of a user', () => {
    const value = 'https://people.well.com/user/doctorow/metacrap.htm'

    expect(well.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(well, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(well.getMainUrl(value)).toBe(expected)
  })
})
