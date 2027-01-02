import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { bloggen } from './bloggen.js'

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.bloggen.be/runningfreaks/archief.php?ID=2100605',
    'https://www.bloggen.be/runningfreaks/',
  ],
]

const pageCases: Array<PageCase> = [
  ['https://www.bloggen.be/runningfreaks/', 'blog', { blog: 'runningfreaks', scheme: 'https' }],
  [
    'https://www.bloggen.be/runningfreaks/archief.php?ID=2100605',
    'blog',
    { blog: 'runningfreaks', scheme: 'https' },
  ],
  [
    'https://www.bloggen.be/runningfreaks/atom.xml',
    'blog',
    { blog: 'runningfreaks', scheme: 'https' },
  ],
  ['https://www.bloggen.be/', 'home', { scheme: 'https' }],
  ['https://www.bloggen.be/toplijsten_blog_blogs_bloggen.php', 'home', { scheme: 'https' }],
  ['https://www.bloggen.be/top_100.rss', 'home', { scheme: 'https' }],
  ['https://www.bloggen.be/laatst_bijgewerkt.rss', 'home', { scheme: 'https' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.bloggen.be/runningfreaks', 'blog', { blog: 'runningfreaks', scheme: 'https' }],
  ['https://www.bloggen.be/RunningFreaks/', 'blog', { blog: 'runningfreaks', scheme: 'https' }],
  ['https://bloggen.be/runningfreaks/', 'blog', { blog: 'runningfreaks', scheme: 'https' }],
]

describe('bloggen', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(bloggen, [value, key, params], false)
  })

  it('should return undefined for a page of the site', () => {
    const value = 'https://www.bloggen.be/help.php'

    expect(bloggen.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(bloggen, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(bloggen.getMainUrl(value)).toBe(expected)
  })
})
