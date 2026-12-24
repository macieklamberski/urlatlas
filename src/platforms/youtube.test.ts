import { describe, expect, it } from 'bun:test'
import { isYoutubeFeedPlaylistId } from '../tables/pages/youtube.js'
import type { FeedEntry, FeedHint, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { EmbedMainUrlCase, FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectMainUrl, expectRead } from './cases.js'
import { youtube } from './youtube.js'

const pageHosts: Array<string> = [
  'www.youtube.com',
  'm.youtube.com',
  'music.youtube.com',
  'youtu.be',
]

type YoutubeKey = Parameters<typeof youtube.feeds.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  [
    'https://www.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:all' },
  ],
  ['https://www.youtube.com/feeds/videos.xml?user=alice', { key: 'youtube:all' }],
  [
    'https://www.youtube.com/feeds/videos.xml?playlist_id=OLAK5uy_aBcDeFgHiJkLmNoPqRsTuVwXyZ0123456',
    { key: 'youtube:playlist' },
  ],
  [
    'https://www.youtube.com/feeds/videos.xml?playlist_id=PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012',
    { key: 'youtube:playlist' },
  ],
  [
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UUaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:all' },
  ],
  [
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UULFaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:videos' },
  ],
  [
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UUSHaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:shorts' },
  ],
  [
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UULVaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:live' },
  ],
  [
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UULPaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:popular-videos' },
  ],
  [
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UUPSaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:popular-shorts' },
  ],
  [
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UUPVaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:popular-live' },
  ],
  [
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UUMOaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:member-videos' },
  ],
  [
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UUMSaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:member-shorts' },
  ],
  [
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UUMVaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:member-live' },
  ],
  [
    'https://m.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:all' },
  ],
  ['https://m.youtube.com/feeds/videos.xml?user=alice', { key: 'youtube:all' }],
  [
    'https://m.youtube.com/feeds/videos.xml?playlist_id=OLAK5uy_aBcDeFgHiJkLmNoPqRsTuVwXyZ0123456',
    { key: 'youtube:playlist' },
  ],
  [
    'https://m.youtube.com/feeds/videos.xml?playlist_id=PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012',
    { key: 'youtube:playlist' },
  ],
  [
    'https://m.youtube.com/feeds/videos.xml?playlist_id=UUaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:all' },
  ],
  [
    'https://m.youtube.com/feeds/videos.xml?playlist_id=UULFaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:videos' },
  ],
  [
    'https://m.youtube.com/feeds/videos.xml?playlist_id=UUSHaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:shorts' },
  ],
  [
    'https://m.youtube.com/feeds/videos.xml?playlist_id=UULVaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:live' },
  ],
  [
    'https://m.youtube.com/feeds/videos.xml?playlist_id=UULPaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:popular-videos' },
  ],
  [
    'https://m.youtube.com/feeds/videos.xml?playlist_id=UUPSaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:popular-shorts' },
  ],
  [
    'https://m.youtube.com/feeds/videos.xml?playlist_id=UUPVaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:popular-live' },
  ],
  [
    'https://m.youtube.com/feeds/videos.xml?playlist_id=UUMOaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:member-videos' },
  ],
  [
    'https://m.youtube.com/feeds/videos.xml?playlist_id=UUMSaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:member-shorts' },
  ],
  [
    'https://m.youtube.com/feeds/videos.xml?playlist_id=UUMVaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:member-live' },
  ],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['http://youtube.com/feeds/videos.xml?user=alice', { key: 'youtube:all' }],
]

const feedUploadsPlaylistCases: Array<[YoutubeKey, string, string]> = [
  [
    'videos',
    'UULFaBcDeFgHiJkLmNoPqRsTuV',
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UULFaBcDeFgHiJkLmNoPqRsTuV',
  ],
  [
    'shorts',
    'UUSHaBcDeFgHiJkLmNoPqRsTuV',
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UUSHaBcDeFgHiJkLmNoPqRsTuV',
  ],
  [
    'live',
    'UULVaBcDeFgHiJkLmNoPqRsTuV',
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UULVaBcDeFgHiJkLmNoPqRsTuV',
  ],
  [
    'popular-videos',
    'UULPaBcDeFgHiJkLmNoPqRsTuV',
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UULPaBcDeFgHiJkLmNoPqRsTuV',
  ],
  [
    'popular-shorts',
    'UUPSaBcDeFgHiJkLmNoPqRsTuV',
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UUPSaBcDeFgHiJkLmNoPqRsTuV',
  ],
  [
    'popular-live',
    'UUPVaBcDeFgHiJkLmNoPqRsTuV',
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UUPVaBcDeFgHiJkLmNoPqRsTuV',
  ],
  [
    'member-videos',
    'UUMOaBcDeFgHiJkLmNoPqRsTuV',
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UUMOaBcDeFgHiJkLmNoPqRsTuV',
  ],
  [
    'member-shorts',
    'UUMSaBcDeFgHiJkLmNoPqRsTuV',
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UUMSaBcDeFgHiJkLmNoPqRsTuV',
  ],
  [
    'member-live',
    'UUMVaBcDeFgHiJkLmNoPqRsTuV',
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UUMVaBcDeFgHiJkLmNoPqRsTuV',
  ],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'http://www.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV',
    'http://www.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV',
  ],
  [
    'https://m.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV',
    'https://www.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV',
  ],
  [
    'https://m.youtube.com/feeds/videos.xml?user=alice',
    'https://www.youtube.com/feeds/videos.xml?user=alice',
  ],
  [
    'https://m.youtube.com/feeds/videos.xml?playlist_id=PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012',
    'https://www.youtube.com/feeds/videos.xml?playlist_id=PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV',
    'https://www.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV',
  ],
  [
    'https://youtube.com/feeds/videos.xml?playlist_id=PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012',
    'https://www.youtube.com/feeds/videos.xml?playlist_id=PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012',
  ],
  [
    'http://youtube.com/feeds/videos.xml?playlist_id=UUaBcDeFgHiJkLmNoPqRsTuV',
    'http://www.youtube.com/feeds/videos.xml?playlist_id=UUaBcDeFgHiJkLmNoPqRsTuV',
  ],
  [
    'http://youtube.com/feeds/videos.xml?playlist_id=UULFaBcDeFgHiJkLmNoPqRsTuV',
    'http://www.youtube.com/feeds/videos.xml?playlist_id=UULFaBcDeFgHiJkLmNoPqRsTuV',
  ],
]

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
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(youtube, [value, expected], false)
    })

    it('should return undefined for a feed without a channel or playlist', () => {
      const value = 'https://www.youtube.com/feeds/videos.xml'

      expect(youtube.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed with a watch page list parameter', () => {
      const value =
        'https://www.youtube.com/feeds/videos.xml?list=PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012'

      expect(youtube.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a channel page', () => {
      const value = 'https://www.youtube.com/channel/UCaBcDeFgHiJkLmNoPqRsTuV'

      expect(youtube.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV'

      expect(youtube.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return the playlist hint for a curated YouTube Music list', () => {
      const value =
        'https://www.youtube.com/feeds/videos.xml?playlist_id=RDCLAK5uy_aBcDeFgHiJkLmNoP'
      const expected: FeedHint = { key: 'youtube:playlist' }

      expect(youtube.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the channel hint for an uploads list whose channel ID starts with a prefix', () => {
      const value = 'https://www.youtube.com/feeds/videos.xml?playlist_id=UULFaBcDeFgHiJkLmNoPqRsT'
      const expected: FeedHint = { key: 'youtube:all' }

      expect(youtube.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the videos hint for a videos list whose channel ID starts with a prefix', () => {
      const value =
        'https://www.youtube.com/feeds/videos.xml?playlist_id=UULFLFaBcDeFgHiJkLmNoPqRsT'
      const expected: FeedHint = { key: 'youtube:videos' }

      expect(youtube.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the playlist hint for an uploads prefix in lowercase', () => {
      const value =
        'https://www.youtube.com/feeds/videos.xml?playlist_id=uulfaBcDeFgHiJkLmNoPqRsTuV'
      const expected: FeedHint = { key: 'youtube:playlist' }

      expect(youtube.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the playlist hint for a UU list longer than a channel ID', () => {
      const value = 'https://www.youtube.com/feeds/videos.xml?playlist_id=UUaBcDeFgHiJkLmNoPqRsTuVw'
      const expected: FeedHint = { key: 'youtube:playlist' }

      expect(youtube.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the channel hint for a feed that names a channel and an uploads list', () => {
      const value =
        'https://www.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV&playlist_id=UULFaBcDeFgHiJkLmNoPqRsTuV'
      const expected: FeedHint = { key: 'youtube:all' }

      expect(youtube.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a channel feed of an id without the UC prefix', () => {
      const value = 'https://www.youtube.com/feeds/videos.xml?channel_id=alice'

      expect(youtube.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a playlist feed of the Watch Later list', () => {
      const value = 'https://www.youtube.com/feeds/videos.xml?playlist_id=WL'

      expect(youtube.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a mix of a video', () => {
      const value = 'https://www.youtube.com/feeds/videos.xml?playlist_id=RDaBcDeFgHiJk'

      expect(youtube.feeds.getFeedHint(value)).toBeUndefined()
    })

    it("should return undefined for a playlist feed of the viewer's own mix", () => {
      const value = 'https://www.youtube.com/feeds/videos.xml?playlist_id=RDMM'

      expect(youtube.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a playlist feed with its path in another letter case', () => {
      const value =
        'https://youtube.com/Feeds/Videos.xml?playlist_id=PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012'

      expect(youtube.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(youtube, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a channel', () => {
      const value = { channelId: 'UCaBcDeFgHiJkLmNoPqRsTuV' }
      const expected =
        'https://www.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV'

      expect(youtube.feeds.getFeedUrl('all', { values: value })).toBe(expected)
    })

    it('should build the legacy feed of a username without a channel', () => {
      const value = { user: 'alice' }
      const expected = 'https://www.youtube.com/feeds/videos.xml?user=alice'

      expect(youtube.feeds.getFeedUrl('all', { values: value })).toBe(expected)
    })

    it('should build the feed of a playlist', () => {
      const value = { playlistId: 'PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012' }
      const expected =
        'https://www.youtube.com/feeds/videos.xml?playlist_id=PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012'

      expect(youtube.feeds.getFeedUrl('playlist', { values: value })).toBe(expected)
    })

    it.each(feedUploadsPlaylistCases)(
      'should build the %s feed of the uploads list %s',
      (key, playlistId, expected) => {
        const value = { playlistId }

        expect(youtube.feeds.getFeedUrl(key, { values: value })).toBe(expected)
      },
    )

    it('should build the channel feed of the uploads list of a channel', () => {
      const value = { playlistId: 'UUaBcDeFgHiJkLmNoPqRsTuV' }
      const expected =
        'https://www.youtube.com/feeds/videos.xml?playlist_id=UUaBcDeFgHiJkLmNoPqRsTuV'

      expect(youtube.feeds.getFeedUrl('all', { values: value })).toBe(expected)
    })

    it.each(feedUploadsPlaylistCases)(
      'should build the %s feed of a channel as the uploads list %s',
      (key, _playlistId, expected) => {
        const value = { channel: 'aBcDeFgHiJkLmNoPqRsTuV' }

        expect(youtube.feeds.getFeedUrl(key, { values: value })).toBe(expected)
      },
    )

    it('should build the channel feed of a channel as its uploads list', () => {
      const value = { channel: 'aBcDeFgHiJkLmNoPqRsTuV' }
      const expected =
        'https://www.youtube.com/feeds/videos.xml?playlist_id=UUaBcDeFgHiJkLmNoPqRsTuV'

      expect(youtube.feeds.getFeedUrl('all', { values: value })).toBe(expected)
    })

    it('should build the feed of a channel given its uploads list too', () => {
      const value = {
        channelId: 'UCaBcDeFgHiJkLmNoPqRsTuV',
        playlistId: 'UUaBcDeFgHiJkLmNoPqRsTuV',
      }
      const expected =
        'https://www.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV'

      expect(youtube.feeds.getFeedUrl('all', { values: value })).toBe(expected)
    })

    it('should return undefined for the channel feed of a playlist', () => {
      const value = { playlistId: 'PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012' }

      expect(youtube.feeds.getFeedUrl('all', { values: value })).toBeUndefined()
    })

    it('should return undefined for the playlist feed of the uploads list of a channel', () => {
      const value = { playlistId: 'UUaBcDeFgHiJkLmNoPqRsTuV' }

      expect(youtube.feeds.getFeedUrl('playlist', { values: value })).toBeUndefined()
    })

    it('should return undefined for the playlist feed of a videos list', () => {
      const value = { playlistId: 'UULFaBcDeFgHiJkLmNoPqRsTuV' }

      expect(youtube.feeds.getFeedUrl('playlist', { values: value })).toBeUndefined()
    })

    it('should return undefined for the videos feed of a shorts list', () => {
      const value = { playlistId: 'UUSHaBcDeFgHiJkLmNoPqRsTuV' }

      expect(youtube.feeds.getFeedUrl('videos', { values: value })).toBeUndefined()
    })

    it('should return undefined for the videos feed of a playlist', () => {
      const value = { playlistId: 'PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012' }

      expect(youtube.feeds.getFeedUrl('videos', { values: value })).toBeUndefined()
    })

    it('should return undefined for the channel feed of an id without the UC prefix', () => {
      const value = { channelId: 'alice' }

      expect(youtube.feeds.getFeedUrl('all', { values: value })).toBeUndefined()
    })

    it('should return undefined for the playlist feed of the Watch Later list', () => {
      const value = { playlistId: 'WL' }

      expect(youtube.feeds.getFeedUrl('playlist', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the shorts feed with its hint', () => {
      const value = { playlistId: 'UUSHaBcDeFgHiJkLmNoPqRsTuV' }
      const expected: FeedEntry = {
        uri: 'https://www.youtube.com/feeds/videos.xml?playlist_id=UUSHaBcDeFgHiJkLmNoPqRsTuV',
        hint: { key: 'youtube:shorts' },
      }

      expect(youtube.feeds.getFeedEntry('shorts', { values: value })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it.each(pageHosts)('should return the www channel feed alone on a page of %s', (host) => {
      const value = `https://${host}/`
      const params = { channelId: 'UCaBcDeFgHiJkLmNoPqRsTuV' }
      const expected: FeedSpellings = {
        uri: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV',
        hint: { key: 'youtube:all' },
      }
      const pageFeeds = youtube.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('all', { values: params })).toEqual(expected)
    })

    it.each(pageHosts)('should return the www playlist feed alone on a page of %s', (host) => {
      const value = `https://${host}/`
      const params = { playlistId: 'PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012' }
      const expected: FeedSpellings = {
        uri: 'https://www.youtube.com/feeds/videos.xml?playlist_id=PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012',
        hint: { key: 'youtube:playlist' },
      }
      const pageFeeds = youtube.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('playlist', { values: params })).toEqual(expected)
    })

    it('should return the channel feed by channel ID alone when the username is known too', () => {
      const value = {
        channelId: 'UCaBcDeFgHiJkLmNoPqRsTuV',
        user: 'alice',
      }
      const expected: FeedEntry = {
        uri: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV',
        hint: { key: 'youtube:all' },
      }

      expect(youtube.feeds.getFeedSpellings('all', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(youtube, [value, expected], false)
    })

    it('should keep a channel feed already on its main URL', () => {
      const value = 'https://www.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV'

      expect(getMainFeedUrl(value, [youtube])).toBe(value)
    })

    it('should keep a legacy user feed, which names no channel ID, on its own main URL', () => {
      const value = 'https://www.youtube.com/feeds/videos.xml?user=alice'

      expect(getMainFeedUrl(value, [youtube])).toBe(value)
    })

    it('should write a legacy user feed on the bare host as its main URL', () => {
      const value = 'http://youtube.com/feeds/videos.xml?user=alice'
      const expected = 'http://www.youtube.com/feeds/videos.xml?user=alice'

      expect(getMainFeedUrl(value, [youtube])).toBe(expected)
    })

    it('should return undefined for a channel page', () => {
      const value = 'https://www.youtube.com/channel/UCaBcDeFgHiJkLmNoPqRsTuV'

      expect(getMainFeedUrl(value, [youtube])).toBeUndefined()
    })

    it('should return undefined for a channel feed of an id without the UC prefix', () => {
      const value = 'https://youtube.com/feeds/videos.xml?channel_id=alice'

      expect(getMainFeedUrl(value, [youtube])).toBeUndefined()
    })

    it('should return undefined for a playlist feed of the Watch Later list', () => {
      const value = 'https://youtube.com/feeds/videos.xml?playlist_id=WL'

      expect(getMainFeedUrl(value, [youtube])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(youtube, [value, expected], true)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(youtube.pages, [value, key, params], false)
    })

    it.each(pageMainUrlCases)('should write %s as the page %s', (value, expected) => {
      expectMainUrl(youtube.pages, [value, expected], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(youtube.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(youtube.pages, [value, key, params], true)
      })
    })
  })
})
