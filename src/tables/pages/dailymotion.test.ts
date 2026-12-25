import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { dailymotion } from './dailymotion.js'

const pageCases: Array<PageCase> = [
  ['https://www.dailymotion.com/user/france24', 'user', { username: 'france24' }],
  ['https://www.dailymotion.com/bfmtv', 'user', { username: 'bfmtv' }],
  ['https://www.dailymotion.com/BFMTV', 'user', { username: 'BFMTV' }],
  ['https://www.dailymotion.com/playlist/x7vjjm', 'playlist', { id: 'x7vjjm' }],
  ['https://www.dailymotion.com/video/x7tgad0', 'video', { id: 'x7tgad0' }],
  [
    'https://www.dailymotion.com/video/x7tgad0_some-title',
    'video',
    { id: 'x7tgad0', slug: 'some-title' },
  ],
  [
    'https://www.dailymotion.com/playlist/X7VJJM_BFM-Story_bfm-story',
    'playlist',
    { id: 'X7VJJM_BFM-Story_bfm-story' },
  ],
  ['https://www.dailymotion.com/playlist/x', 'playlist', { id: 'x' }],
  ['https://www.dailymotion.com/channel/news', 'channel', { channel: 'news' }],
  ['https://www.dailymotion.com/channel/a', 'channel', { channel: 'a' }],
  ['https://www.dailymotion.com/search/cats', 'search', { query: 'cats' }],
  ['https://www.dailymotion.com/', 'trending', {}],
  ['https://www.dailymotion.com/trending', 'trending', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://dailymotion.com/nasa', 'user', { username: 'nasa' }],
  ['https://www.dailymotion.com/bfmtv/', 'user', { username: 'bfmtv' }],
  ['https://www.dailymotion.com/Trending/', 'trending', {}],
  ['https://www.dailymotion.com/Trending', 'trending', {}],
  ['https://www.dailymotion.com/trending/', 'trending', {}],
  ['https://www.dailymotion.com/Playlist/x7vjjm', 'playlist', { id: 'x7vjjm' }],
  ['https://www.dailymotion.com/Channel/news', 'channel', { channel: 'news' }],
  ['https://www.dailymotion.com/Search/cats', 'search', { query: 'cats' }],
]

const refusedPageValues: Array<string> = [
  'https://www.dailymotion.com/us',
  'https://www.dailymotion.com/FR',
  'https://www.dailymotion.com/us/',
  'https://www.dailymotion.com/playlist/xdf7sa.old',
  'https://www.dailymotion.com/channel/news.tv',
  'https://example.com/bfmtv',
  'https://example.com/dailymotion',
]

describe('dailymotion', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(dailymotion, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(dailymotion.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://www.dailymotion.com/User/france24'
    const page = dailymotion.readUrl(value)

    expect(page?.key).toBe('user')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(dailymotion, [value, key, params], true)
    })
  })
})
