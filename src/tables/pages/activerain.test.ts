import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { activerain } from './activerain.js'

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://activerain.com/profile/debe?popular_posts=true', 'https://activerain.com/blogs/debe'],
  ['https://activerain.com/blogs/debe.html?page=2', 'https://activerain.com/blogs/debe'],
  ['https://activerain.com/index.rss', 'https://activerain.com/'],
]

const pageCases: Array<PageCase> = [
  ['https://activerain.com/blogs/debe', 'blog', { blog: 'debe', scheme: 'https' }],
  ['https://activerain.com/blogs/debe/archives', 'blog', { blog: 'debe', scheme: 'https' }],
  ['https://activerain.com/blogs/debe/rss', 'blog', { blog: 'debe', scheme: 'https' }],
  ['https://activerain.com/blogs/debe.html?page=2', 'blog', { blog: 'debe', scheme: 'https' }],
  ['https://activerain.com/profile/debe', 'blog', { blog: 'debe', scheme: 'https' }],
  ['https://activerain.com/', 'home', { scheme: 'https' }],
  ['https://activerain.com/blogs', 'home', { scheme: 'https' }],
  ['https://activerain.com/bloghome', 'home', { scheme: 'https' }],
  ['https://activerain.com/index.rss', 'home', { scheme: 'https' }],
  ['https://activerain.com/index.rss.xml', 'home', { scheme: 'https' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://activerain.com/blogs/debe/', 'blog', { blog: 'debe', scheme: 'https' }],
  ['https://www.activerain.com/blogs/debe', 'blog', { blog: 'debe', scheme: 'https' }],
]

describe('activerain', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(activerain, [value, key, params], false)
  })

  it('should return undefined for a post, which names its blog only on its page', () => {
    const value = 'https://activerain.com/blogsview/5965413/tuesdays-treasures'

    expect(activerain.readUrl(value)).toBeUndefined()
  })

  it('should return undefined for a group', () => {
    const value = 'https://activerain.com/groups/inspirationstation'

    expect(activerain.readUrl(value)).toBeUndefined()
  })

  it('should return undefined for a file among the blogs', () => {
    const value = 'https://activerain.com/blogs/recent.js'

    expect(activerain.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(activerain, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(activerain.getMainUrl(value)).toBe(expected)
  })
})
