import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { aspitalia } from './aspitalia.js'

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://forum.aspitalia.com/forum/37/ASP.NET-Core.aspx?pageIndex=2',
    'https://forum.aspitalia.com/forum/37/ASP.NET-Core.aspx',
  ],
]

const pageCases: Array<PageCase> = [
  [
    'https://forum.aspitalia.com/forum/post/433611/Risolvere-Problema.aspx',
    'thread',
    { threadId: '433611', slug: 'Risolvere-Problema', scheme: 'https' },
  ],
  [
    'https://forum.aspitalia.com/forum/37/ASP.NET-Core.aspx',
    'forum',
    { forumId: '37', slug: 'ASP.NET-Core', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://forum.aspitalia.com/Forum/37/ASP.NET-Core.aspx',
    'forum',
    { forumId: '37', slug: 'ASP.NET-Core', scheme: 'https' },
  ],
]

describe('aspitalia', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(aspitalia, [value, key, params], false)
  })

  it('should return undefined for the page of a user', () => {
    const value = 'https://forum.aspitalia.com/forum/user/anna.aspx?forumID=34'

    expect(aspitalia.readUrl(value)).toBeUndefined()
  })

  it('should return undefined for the form for a reply', () => {
    const value = 'https://forum.aspitalia.com/forum/AddPost.aspx?PostID=433611'

    expect(aspitalia.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(aspitalia, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(aspitalia.getMainUrl(value)).toBe(expected)
  })
})
