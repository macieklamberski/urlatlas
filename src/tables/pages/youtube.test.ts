import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { isYoutubeFeedPlaylistId, youtube } from './youtube.js'

const pageCases: Array<PageCase> = [
  [
    'https://youtube.com/channel/UCBR8-60-B28hp2BmDPdntcQ.rss',
    'channel',
    { scheme: 'https', host: 'youtube.com', channelId: 'UCBR8-60-B28hp2BmDPdntcQ', format: 'rss' },
  ],
  [
    'https://www.youtube.com/embed/live_stream?channel=UC1234567890123456789012',
    'live-stream',
    { scheme: 'https', host: 'www.youtube.com', channelId: 'UC1234567890123456789012' },
  ],
  [
    'https://www.youtube.com/embed/live_stream?channel=uc123',
    'live-stream',
    { scheme: 'https', host: 'www.youtube.com' },
  ],
  [
    'https://m.youtube.com/@channel',
    'handle',
    { scheme: 'https', host: 'm.youtube.com', handle: 'channel' },
  ],
  [
    'https://youtube.com/watch?v=abc123&list=PL1&listType=playlist',
    'watch',
    { scheme: 'https', host: 'youtube.com', videoId: 'abc123', list: 'PL1', listType: 'playlist' },
  ],
  [
    'https://youtube.com/watch?v=abc123&list=WL',
    'watch',
    { scheme: 'https', host: 'youtube.com', videoId: 'abc123' },
  ],
  [
    'https://youtube.com/watch?v=abc123&list=RDdQw4w9WgXcQ',
    'watch',
    { scheme: 'https', host: 'youtube.com', videoId: 'abc123' },
  ],
  [
    'https://youtube.com/watch?v=abc123&list=alice&listType=user_uploads',
    'watch',
    { scheme: 'https', host: 'youtube.com', videoId: 'abc123' },
  ],
  [
    'https://youtube.com/watch?v=abc123&list=cats&listType=search',
    'watch',
    { scheme: 'https', host: 'youtube.com', videoId: 'abc123' },
  ],
  [
    'https://www.youtube.com/channel/UCBR8-60-B28hp2BmDPdntcQ/videos?list=PL1',
    'channel',
    {
      scheme: 'https',
      host: 'www.youtube.com',
      channelId: 'UCBR8-60-B28hp2BmDPdntcQ',
      list: 'PL1',
    },
  ],
  [
    'https://m.youtube.com/@channel?list=PL1',
    'handle',
    { scheme: 'https', host: 'm.youtube.com', handle: 'channel', list: 'PL1' },
  ],
  [
    'https://youtu.be/dQw4w9WgXcQ?list=PL1',
    'watch',
    { scheme: 'https', videoId: 'dQw4w9WgXcQ', list: 'PL1' },
  ],
  [
    'https://youtube.com/shorts/abc123?list=PL1',
    'short',
    { scheme: 'https', host: 'youtube.com', videoId: 'abc123', list: 'PL1' },
  ],
  [
    'https://youtube.com/watch_popup?v=abc123&list=PL1',
    'player',
    { scheme: 'https', host: 'youtube.com', videoId: 'abc123', list: 'PL1' },
  ],
  [
    'https://www.youtube.com/embed/videoseries?list=alice&listType=user_uploads',
    'user-uploads',
    { scheme: 'https', host: 'www.youtube.com', user: 'alice', uploads: 'user_uploads' },
  ],
  [
    'https://www.youtube.com/playlist?list=WL',
    'other',
    { scheme: 'https', host: 'www.youtube.com' },
  ],
  [
    'https://youtube.com/watch_popup?v=abc123',
    'player',
    { scheme: 'https', host: 'youtube.com', videoId: 'abc123' },
  ],
  ['https://youtube.com/channel/ucabc123', 'other', { scheme: 'https', host: 'youtube.com' }],
  [
    'https://www.youtube.com/playlist?list=PL1234567890',
    'playlist',
    { scheme: 'https', host: 'www.youtube.com', list: 'PL1234567890' },
  ],
  ['https://youtube.com/', 'other', { scheme: 'https', host: 'youtube.com' }],
  ['https://youtu.be/', 'other', { scheme: 'https', host: 'youtu.be' }],
  ['https://youtube.com/channel/abc', 'other', { scheme: 'https', host: 'youtube.com' }],
  [
    'https://www.youtube.com/watch/dQw4w9WgXcQ',
    'watch',
    { scheme: 'https', host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ' },
  ],
  [
    'https://www.youtube.com/watch/dQw4w9WgXcQ?list=PL1',
    'watch',
    { scheme: 'https', host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', list: 'PL1' },
  ],
  [
    'https://www.youtube.com/v/dQw4w9WgXcQ?version=3',
    'watch',
    { scheme: 'https', host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ' },
  ],
  [
    'https://www.youtube.com/v/dQw4w9WgXcQ?list=PL1',
    'watch',
    { scheme: 'https', host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', list: 'PL1' },
  ],
  [
    'https://www.youtube.com/e/dQw4w9WgXcQ',
    'watch',
    { scheme: 'https', host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ' },
  ],
  [
    'https://www.youtube.com/e/dQw4w9WgXcQ?list=PL1',
    'watch',
    { scheme: 'https', host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', list: 'PL1' },
  ],
  [
    'https://www.youtube.com/watch/dQw4w9WgXcQ?v=9bZkp7q19f0',
    'player',
    { scheme: 'https', host: 'www.youtube.com', videoId: '9bZkp7q19f0' },
  ],
  [
    'https://www.youtube.com/v/playlist?list=PL1',
    'playlist',
    { scheme: 'https', host: 'www.youtube.com', list: 'PL1' },
  ],
  [
    'https://www.youtube.com/v/videoseries?list=PL1',
    'playlist',
    { scheme: 'https', host: 'www.youtube.com', list: 'PL1' },
  ],
  [
    'https://www.youtube.com/watch/videoseries?list=PL1',
    'playlist',
    { scheme: 'https', host: 'www.youtube.com', list: 'PL1' },
  ],
  [
    'https://www.youtube.com/e/videoseries?list=PL1',
    'playlist',
    { scheme: 'https', host: 'www.youtube.com', list: 'PL1' },
  ],
  [
    'https://www.youtube.com/v/videoseries',
    'playlist',
    { scheme: 'https', host: 'www.youtube.com' },
  ],
  [
    'https://www.youtube.com/v/videoseries?list=WL',
    'playlist',
    { scheme: 'https', host: 'www.youtube.com' },
  ],
  [
    'https://www.youtube.com/v/videoseries?list=alice&listType=user_uploads',
    'user-uploads',
    { scheme: 'https', host: 'www.youtube.com', user: 'alice', uploads: 'user_uploads' },
  ],
  [
    'https://www.youtube.com/e/playlist?list=PL1',
    'playlist',
    { scheme: 'https', host: 'www.youtube.com', list: 'PL1' },
  ],
  [
    'https://www.youtube.com/watch/live_stream?v=9bZkp7q19f0',
    'player',
    { scheme: 'https', host: 'www.youtube.com', videoId: '9bZkp7q19f0' },
  ],
  [
    'https://www.youtube.com/v/live_stream',
    'live-stream',
    { scheme: 'https', host: 'www.youtube.com' },
  ],
  [
    'https://www.youtube.com/v/live_stream?channel=UC1234567890123456789012',
    'live-stream',
    { scheme: 'https', host: 'www.youtube.com', channelId: 'UC1234567890123456789012' },
  ],
  ['https://youtube.com/watch', 'other', { scheme: 'https', host: 'youtube.com' }],
  [
    'https://music.youtube.com/channel/UCuAXFkgsw1L7xaCfnd5JJOw',
    'channel',
    { scheme: 'https', host: 'music.youtube.com', channelId: 'UCuAXFkgsw1L7xaCfnd5JJOw' },
  ],
  [
    'https://youtube.com/channel/UC1234567890',
    'channel',
    { scheme: 'https', host: 'youtube.com', channelId: 'UC1234567890' },
  ],
  [
    'https://youtube.com/channel/UCBR8-60-B28hp2BmDPdntcQ&feature=x',
    'other',
    { scheme: 'https', host: 'youtube.com' },
  ],
  ['https://youtube.com/user/bob', 'handle', { scheme: 'https', host: 'youtube.com', user: 'bob' }],
  [
    'https://youtube.com/c/alice',
    'handle',
    { scheme: 'https', host: 'youtube.com', name: 'alice' },
  ],
  [
    'https://www.youtube.com/@ęęę.dasdsa',
    'handle',
    { scheme: 'https', host: 'www.youtube.com', handle: 'ęęę.dasdsa' },
  ],
  [
    'https://www.youtube.com/@%C4%99%C4%99%C4%99.dasdsa',
    'handle',
    { scheme: 'https', host: 'www.youtube.com', handle: 'ęęę.dasdsa' },
  ],
  [
    'https://www.youtube.com/@müller.x',
    'handle',
    { scheme: 'https', host: 'www.youtube.com', handle: 'müller.x' },
  ],
  [
    'https://youtube.com/watch?v=abc123&list=PL1234567890',
    'watch',
    { scheme: 'https', host: 'youtube.com', videoId: 'abc123', list: 'PL1234567890' },
  ],
  [
    'https://www.youtube.com/watch?v=abc&list=LL',
    'watch',
    { scheme: 'https', host: 'www.youtube.com', videoId: 'abc' },
  ],
  [
    'https://www.youtube.com/embed?listType=user_uploads&list=example',
    'user-uploads',
    { scheme: 'https', host: 'www.youtube.com', user: 'example', uploads: 'user_uploads' },
  ],
  [
    'https://www.youtube.com/embed?listType=playlist&list=PL1234567890',
    'playlist',
    { scheme: 'https', host: 'www.youtube.com', list: 'PL1234567890', listType: 'playlist' },
  ],
  [
    'https://www.youtube.com/embed?listType=search&list=cats',
    'other',
    { scheme: 'https', host: 'www.youtube.com' },
  ],
  [
    'https://www.youtube.com/post/UgkxeIP_G_VzwOLlITj4J7f-EbrODuxfeodB',
    'post',
    { scheme: 'https', host: 'www.youtube.com', postId: 'UgkxeIP_G_VzwOLlITj4J7f-EbrODuxfeodB' },
  ],
  [
    'https://m.youtube.com/post/UgkxeIP_G_VzwOLlITj4J7f-EbrODuxfeodB?app=desktop',
    'post',
    { scheme: 'https', host: 'm.youtube.com', postId: 'UgkxeIP_G_VzwOLlITj4J7f-EbrODuxfeodB' },
  ],
  [
    'https://www.youtube.com/post/UgkxeIP_G_VzwOLlITj4J7f-EbrODuxfeodB?list=PL1',
    'playlist',
    { scheme: 'https', host: 'www.youtube.com', list: 'PL1' },
  ],
  [
    'https://www.youtube.com/channel/UCX6OQ3DkcsbYNE6H8uQQuVA/community?lb=UgkxeIP_G_VzwOLlITj4J7f-EbrODuxfeodB',
    'channel',
    { scheme: 'https', host: 'www.youtube.com', channelId: 'UCX6OQ3DkcsbYNE6H8uQQuVA' },
  ],
  ['https://www.youtube.com/post', 'other', { scheme: 'https', host: 'www.youtube.com' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://youtube.com/Channel/UC1234567890123456789012',
    'channel',
    { scheme: 'https', host: 'youtube.com', channelId: 'UC1234567890123456789012' },
  ],
  ['https://youtube.com/User/bob', 'handle', { scheme: 'https', host: 'youtube.com', user: 'bob' }],
  [
    'https://youtube.com/C/alice',
    'handle',
    { scheme: 'https', host: 'youtube.com', name: 'alice' },
  ],
  [
    'https://youtube.com/Live/abc123',
    'watch',
    { scheme: 'https', host: 'youtube.com', videoId: 'abc123' },
  ],
  [
    'https://youtube.com/Shorts/abc123',
    'short',
    { scheme: 'https', host: 'youtube.com', videoId: 'abc123' },
  ],
  [
    'https://youtube.com/watch/?v=abc123&list=PL1',
    'watch',
    { scheme: 'https', host: 'youtube.com', videoId: 'abc123', list: 'PL1' },
  ],
  ['https://www.youtu.be/dQw4w9WgXcQ', 'watch', { scheme: 'https', videoId: 'dQw4w9WgXcQ' }],
  [
    'https://youtube.com/post/UgkxeIP_G_VzwOLlITj4J7f-EbrODuxfeodB/',
    'post',
    { scheme: 'https', host: 'youtube.com', postId: 'UgkxeIP_G_VzwOLlITj4J7f-EbrODuxfeodB' },
  ],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.youtube.com/watch/dQw4w9WgXcQ', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'],
  ['https://www.youtube.com/v/dQw4w9WgXcQ', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'],
  ['https://www.youtube.com/e/dQw4w9WgXcQ', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'],
  ['https://www.youtube.com/v/videoseries?list=PL1', 'https://www.youtube.com/playlist?list=PL1'],
]

const refusedPageValues: Array<string> = ['https://example.com/@channel']

const feedPlaylistIds: Array<string> = [
  'PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012',
  'RDCLAK5uy_kmPRjHDECIcuVwnKsx2Ng7fyNgFKWNJFs',
]

const feedlessPlaylistIds: Array<string> = ['WL', 'LL', 'LM', 'RDdQw4w9WgXcQ', 'RDMM']

describe('isYoutubeFeedPlaylistId', () => {
  it.each(feedPlaylistIds)('should return true for %s', (value) => {
    expect(isYoutubeFeedPlaylistId(value)).toBe(true)
  })

  it.each(feedlessPlaylistIds)('should return false for %s', (value) => {
    expect(isYoutubeFeedPlaylistId(value)).toBe(false)
  })
})

describe('youtube', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(youtube, [value, key, params], false)
  })

  it.each(pageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expectMainUrl(youtube, [value, expected], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(youtube.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(youtube, [value, key, params], true)
    })
  })
})
