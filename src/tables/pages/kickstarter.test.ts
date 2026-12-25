import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead, expectSchemeRead } from '../../platforms/cases.js'
import { kickstarter } from './kickstarter.js'

const pageCases: Array<PageCase> = [
  [
    'https://www.kickstarter.com/projects/creator/project',
    'project',
    { creator: 'creator', project: 'project' },
  ],
  ['https://www.kickstarter.com/pages/example', 'page', { name: 'example' }],
  ['https://www.kickstarter.com/discover', 'home', {}],
  [
    'https://www.kickstarter.com/projects/alicesplace/alices-place',
    'project',
    { creator: 'alicesplace', project: 'alices-place' },
  ],
  [
    'https://www.kickstarter.com/projects/alicesplace/alices-place/description',
    'project',
    { creator: 'alicesplace', project: 'alices-place' },
  ],
  ['https://www.kickstarter.com/', 'home', {}],
  ['https://www.kickstarter.com/help', 'home', {}],
  [
    'https://www.kickstarter.com/projects/creator/project?ref=discovery',
    'project',
    { creator: 'creator', project: 'project' },
  ],
  [
    'https://www.kickstarter.com/projects/creator/project/',
    'project',
    { creator: 'creator', project: 'project' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://kickstarter.com/projects/creator/project',
    'project',
    { creator: 'creator', project: 'project' },
  ],
  ['https://kickstarter.com/discover', 'home', {}],
  ['https://kickstarter.com', 'home', {}],
]

const refusedPageValues: Array<string> = ['https://example.com/', 'https://example.com']

const feedPageCases: Array<PageCase> = [
  ['https://www.kickstarter.com/pages/tees.atom', 'page', { name: 'tees', scheme: 'https' }],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.kickstarter.com/pages/tees.atom', 'https://www.kickstarter.com/pages/tees'],
]

describe('kickstarter', () => {
  it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
    expectRead(kickstarter, [value, key, params], false)
  })

  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expectMainUrl(kickstarter, [value, expected], false)
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://www.kickstarter.com/Projects/alicesplace/alices-place'
    const expected = 'project'
    const page = kickstarter.readUrl(value)

    expect(page?.key).toBe(expected)
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(kickstarter, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(kickstarter.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(kickstarter, [value, key, params], true)
    })
  })
})
