import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type {
  EmbedCase,
  EmbedMainUrlCase,
  FeedClaimCase,
  FeedMainUrlCase,
  PageCase,
} from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectMainUrl, expectRead } from './cases.js'
import { isYoutubeFeedPlaylistId, youtube } from './youtube.js'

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
    'https://www.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV',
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
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UUaBcDeFgHiJkLmNoPqRsTuV',
  ],
  [
    'http://youtube.com/feeds/videos.xml?playlist_id=UULFaBcDeFgHiJkLmNoPqRsTuV',
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UULFaBcDeFgHiJkLmNoPqRsTuV',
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
]

const refusedPageValues: Array<string> = ['https://example.com/@channel', 'not-a-url']

const embedCases: Array<EmbedCase> = [
  [
    'https://www.youtube.com/embed/dQw4w9WgXcQ&t=6s',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', settings: 't=6s', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/v/___FQjFSEQ8&hl=en',
    'video',
    { host: 'www.youtube.com', videoId: '___FQjFSEQ8', settings: 'hl=en', scheme: 'https' },
  ],
  [
    'https://youtube.googleapis.com/v/dQw4w9WgXcQ&fs=1',
    'video',
    { videoId: 'dQw4w9WgXcQ', settings: 'fs=1' },
  ],
  [
    'https://www.youtube.com/embed?listType=playlist&list=PLD3POU3BaKKMROzqVA0J4gWOjBCqtUWY_',
    'playlist',
    { host: 'www.youtube.com', list: 'PLD3POU3BaKKMROzqVA0J4gWOjBCqtUWY_', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/embed/live_stream?channel=UCX6OQ3DkcsbYNE6H8uQQuVA',
    'live-stream',
    { channelId: 'UCX6OQ3DkcsbYNE6H8uQQuVA' },
  ],
  [
    'https://www.youtube.com/watch_popup?v=dQw4w9WgXcQ',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/watch?vi=dQw4w9WgXcQ',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/watch/_aKg3v9KBKo',
    'video',
    { host: 'www.youtube.com', videoId: '_aKg3v9KBKo', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/embed/watch?v=dQw4w9WgXcQ',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', scheme: 'https' },
  ],
  ['https://www.youtube.com/embed/dQw4w9WgXcQ', 'video', { videoId: 'dQw4w9WgXcQ' }],
  [
    'https://www.youtube.com/embed/dQw4w9WgXcQ?start=10&end=20',
    'video',
    { videoId: 'dQw4w9WgXcQ', start: '10', end: '20' },
  ],
  [
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI',
    'video',
    {
      host: 'www.youtube.com',
      videoId: 'dQw4w9WgXcQ',
      list: 'PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI',
      scheme: 'https',
    },
  ],
  ['https://youtu.be/dQw4w9WgXcQ', 'video', { videoId: 'dQw4w9WgXcQ' }],
  [
    'https://www.youtube.com/shorts/dQw4w9WgXcQ',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/live/dQw4w9WgXcQ',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/v/dQw4w9WgXcQ',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/e/dQw4w9WgXcQ',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/video/dQw4w9WgXcQ',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/w/dQw4w9WgXcQ',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', scheme: 'https' },
  ],
  [
    'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    'video',
    { host: 'www.youtube-nocookie.com', videoId: 'dQw4w9WgXcQ', scheme: 'https' },
  ],
  ['https://youtube.googleapis.com/v/dQw4w9WgXcQ', 'video', { videoId: 'dQw4w9WgXcQ' }],
  [
    'https://www.youtube.com/embed/shorts/dQw4w9WgXcQ',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', scheme: 'https' },
  ],
  [
    'http://www.youtube.com/apiplayer?video_id=dQw4w9WgXcQ&version=3',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', scheme: 'http' },
  ],
  [
    'http://www.youtube.com/watch#!v=dQw4w9WgXcQ',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', scheme: 'http' },
  ],
  [
    'http://www.youtube.com/watch#!v=dQw4w9WgXcQ&feature=related',
    'video',
    {
      host: 'www.youtube.com',
      videoId: 'dQw4w9WgXcQ',
      settings: 'feature=related',
      scheme: 'http',
    },
  ],
  [
    'http://www.youtube.com/user/SomeUser#p/u/1/hT_nvWreIhg',
    'video',
    {
      host: 'www.youtube.com',
      user: 'SomeUser',
      grid: 'u/1',
      videoId: 'hT_nvWreIhg',
      scheme: 'http',
    },
  ],
  [
    'http://www.youtube.com/user/SomeUser#p/a/u/0/dQw4w9WgXcQ',
    'video',
    {
      host: 'www.youtube.com',
      user: 'SomeUser',
      grid: 'a/u/0',
      videoId: 'dQw4w9WgXcQ',
      scheme: 'http',
    },
  ],
  [
    'https://m.youtube.com/watch?v=dQw4w9WgXcQ',
    'video',
    { host: 'm.youtube.com', videoId: 'dQw4w9WgXcQ', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/embed/videoseries?list=PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI',
    'playlist',
    { list: 'PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI' },
  ],
  [
    'https://www.youtube.com/embed/playlist?list=PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI',
    'playlist',
    { host: 'www.youtube.com', list: 'PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/embed?list=PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI',
    'playlist',
    { host: 'www.youtube.com', list: 'PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/playlist?list=PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI',
    'playlist',
    { host: 'www.youtube.com', list: 'PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/embed?listType=user_uploads&list=YouTube',
    'uploads',
    { user: 'YouTube' },
  ],
  [
    'https://www.youtube-nocookie.com/embed?listType=user_uploads&list=YouTube',
    'uploads',
    { host: 'www.youtube-nocookie.com', user: 'YouTube', scheme: 'https' },
  ],
  ['http://www.youtube.com/user/SomeUser#p/u', 'uploads', { user: 'SomeUser' }],
  ['https://www.youtube.com/embed/videoseries', 'playlist', {}],
  [
    'https://www.youtube.com/embed/videoseries?list=PLB863A0EC10FE8F5B',
    'playlist',
    { list: 'PLB863A0EC10FE8F5B' },
  ],
  [
    'https://www.youtube.com/p/B863A0EC10FE8F5B',
    'flash-playlist',
    { flashList: 'B863A0EC10FE8F5B' },
  ],
  [
    'http://www.youtube.com/p/7BE4DDAC0A0D31AF?hl=es_ES&fs=1',
    'flash-playlist',
    { flashList: '7BE4DDAC0A0D31AF' },
  ],
  [
    'http://www.youtube.com/p/B863A0EC10FE8F5B&hl=en&fs=1',
    'flash-playlist',
    {
      host: 'www.youtube.com',
      flashList: 'B863A0EC10FE8F5B',
      settings: 'hl=en&fs=1',
      scheme: 'http',
    },
  ],
  ['https://www.youtube.com/embed/live_stream', 'live-stream', {}],
  [
    'https://yewtu.be/embed/OINa46HeWg8',
    'video',
    { host: 'yewtu.be', videoId: 'OINa46HeWg8', scheme: 'https' },
  ],
  [
    'https://invidious.fdn.fr/embed/uC7h7pku900',
    'video',
    { host: 'invidious.fdn.fr', videoId: 'uC7h7pku900', scheme: 'https' },
  ],
  [
    'https://piped.adminforge.de/embed/-oschd3Jshk',
    'video',
    { host: 'piped.adminforge.de', videoId: '-oschd3Jshk', scheme: 'https' },
  ],
  [
    'https://static.fc2.com/misc/blog/view/ext_youtube_player.html?id=NBwJR7X3krE',
    'video',
    { scheme: 'https', videoId: 'NBwJR7X3krE' },
  ],
  [
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=90',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', start: '90', scheme: 'https' },
  ],
  ['https://youtu.be/dQw4w9WgXcQ?si=abc&t=90', 'video', { videoId: 'dQw4w9WgXcQ', start: '90' }],
  [
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ#t=220',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', start: '220', scheme: 'https' },
  ],
  [
    'https://yewtu.be/embed/dQw4w9WgXcQ?time_continue=90',
    'video',
    { host: 'yewtu.be', videoId: 'dQw4w9WgXcQ', start: '90', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=1m30s',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', start: '1m30s', scheme: 'https' },
  ],
  [
    'https://youtube.com/watch?v=/dQw4w9WgXcQ',
    'video',
    { host: 'youtube.com', videoId: 'dQw4w9WgXcQ', scheme: 'https' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://www.youtube.com/embed/dQw4w9WgXcQ?wmode=transparent&amp;amp;start=30',
    'video',
    { videoId: 'dQw4w9WgXcQ', start: '30' },
  ],
  [
    'https://www.youtube.com/watch?v=ohNqsS0sh6w&#038;list=RDohNqsS0sh6w&#038;start_radio=1',
    'video',
    { host: 'www.youtube.com', videoId: 'ohNqsS0sh6w', list: 'RDohNqsS0sh6w', scheme: 'https' },
  ],
  ['https://www.youtube.com/embed//dQw4w9WgXcQ', 'video', { videoId: 'dQw4w9WgXcQ' }],
  [
    'https://www.youtube.com/Watch?v=dQw4w9WgXcQ',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', scheme: 'https' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://www.youtube.com/@MrBeast',
  'https://www.youtube.com/embed/abc',
  'https://example.com/embed/dQw4w9WgXcQ',
  'https://pipedrive.example.com/embed/zz5KauCbjPI',
  'https://static.fc2.com/misc/blog/view/other.html?id=dQw4w9WgXcQ',
  'http://www.youtube.com/p/',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.youtube.com/embed/dQw4w9WgXcQ&t=6s', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  ['https://www.youtube.com/embed/dQw4w9WgXcQ#t=24', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  [
    'https://www.youtube.com/embed/dQw4w9WgXcQ?start=10#t=24',
    'https://www.youtube.com/embed/dQw4w9WgXcQ?start=10',
  ],
  ['https://www.youtube.com/v/___FQjFSEQ8&hl=en', 'https://www.youtube.com/embed/___FQjFSEQ8'],
  [
    'https://youtube.googleapis.com/v/dQw4w9WgXcQ&fs=1',
    'https://www.youtube.com/embed/dQw4w9WgXcQ',
  ],
  [
    'https://www.youtube.com/embed?listType=playlist&list=PLD3POU3BaKKMROzqVA0J4gWOjBCqtUWY_',
    'https://www.youtube.com/embed/videoseries?list=PLD3POU3BaKKMROzqVA0J4gWOjBCqtUWY_',
  ],
  [
    'https://www.youtube.com/watch_popup?v=dQw4w9WgXcQ',
    'https://www.youtube.com/embed/dQw4w9WgXcQ',
  ],
  [
    'https://www.youtube.com/watch?vi=dQw4w9WgXcQ&start=30',
    'https://www.youtube.com/embed/dQw4w9WgXcQ?start=30',
  ],
  ['https://www.youtube.com/watch/_aKg3v9KBKo', 'https://www.youtube.com/embed/_aKg3v9KBKo'],
  [
    'https://www.youtube.com/embed/watch?v=dQw4w9WgXcQ',
    'https://www.youtube.com/embed/dQw4w9WgXcQ',
  ],
  ['https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  [
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI',
    'https://www.youtube.com/embed/dQw4w9WgXcQ?list=PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI',
  ],
  ['https://youtu.be/dQw4w9WgXcQ', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  ['https://www.youtube.com/shorts/dQw4w9WgXcQ', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  ['https://www.youtube.com/live/dQw4w9WgXcQ', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  ['https://www.youtube.com/v/dQw4w9WgXcQ', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  ['https://www.youtube.com/e/dQw4w9WgXcQ', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  ['https://www.youtube.com/video/dQw4w9WgXcQ', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  ['https://www.youtube.com/w/dQw4w9WgXcQ', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  [
    'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    'https://www.youtube.com/embed/dQw4w9WgXcQ',
  ],
  ['https://youtube.googleapis.com/v/dQw4w9WgXcQ', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  ['https://m.youtube.com/watch?v=dQw4w9WgXcQ', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  [
    'https://www.youtube.com/embed/shorts/dQw4w9WgXcQ?start=5',
    'https://www.youtube.com/embed/dQw4w9WgXcQ?start=5',
  ],
  [
    'http://www.youtube.com/apiplayer?version=3&video_id=dQw4w9WgXcQ&start=30',
    'https://www.youtube.com/embed/dQw4w9WgXcQ?start=30',
  ],
  [
    'http://www.youtube.com/watch#!v=dQw4w9WgXcQ&feature=related',
    'https://www.youtube.com/embed/dQw4w9WgXcQ',
  ],
  [
    'http://www.youtube.com/user/SomeUser#p/c/7EF709E37D93E1E4/0/e-ORhEE9VVg',
    'https://www.youtube.com/embed/e-ORhEE9VVg',
  ],
  [
    'https://www.youtube.com/embed/playlist?list=PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI',
    'https://www.youtube.com/embed/videoseries?list=PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI',
  ],
  [
    'https://www.youtube.com/embed?list=PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI',
    'https://www.youtube.com/embed/videoseries?list=PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI',
  ],
  [
    'https://www.youtube.com/playlist?list=PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI',
    'https://www.youtube.com/embed/videoseries?list=PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI',
  ],
  [
    'https://www.youtube.com/embed/videoseries?autoplay=1',
    'https://www.youtube.com/embed/videoseries',
  ],
  [
    'http://www.youtube.com/p/7BE4DDAC0A0D31AF?hl=es_ES&fs=1',
    'https://www.youtube.com/embed/videoseries?list=PL7BE4DDAC0A0D31AF',
  ],
  [
    'http://www.youtube.com/p/B863A0EC10FE8F5B&hl=en&fs=1',
    'https://www.youtube.com/embed/videoseries?list=PLB863A0EC10FE8F5B',
  ],
  [
    'http://www.youtube.com/p/somechannelname',
    'https://www.youtube.com/embed/videoseries?list=PLsomechannelname',
  ],
  [
    'https://www.youtube.com/embed/live_stream?autoplay=1',
    'https://www.youtube.com/embed/live_stream',
  ],
  [
    'https://www.youtube-nocookie.com/embed?listType=user_uploads&list=YouTube',
    'https://www.youtube.com/embed?listType=user_uploads&list=YouTube',
  ],
  ['https://yewtu.be/embed/OINa46HeWg8', 'https://www.youtube.com/embed/OINa46HeWg8'],
  ['https://inv.riverside.rocks/embed/PwV1-wZzT1Y', 'https://www.youtube.com/embed/PwV1-wZzT1Y'],
  [
    'https://invidious.snopyta.org/embed/CjOT3CFy15Y?start=1009',
    'https://www.youtube.com/embed/CjOT3CFy15Y?start=1009',
  ],
  [
    'https://inv.nadeko.net/embed/videoseries?list=OLAK5uy_nVrjWQJmbCwPk4l9KSh3t-zh46M7hs9tU',
    'https://www.youtube.com/embed/videoseries?list=OLAK5uy_nVrjWQJmbCwPk4l9KSh3t-zh46M7hs9tU',
  ],
  [
    'https://static.fc2.com/misc/blog/view/ext_youtube_player.html?autoplay=1&id=WpKmsv98HlI&width=560&height=315&title=Fun%20day%20for%20Longers',
    'https://www.youtube.com/embed/WpKmsv98HlI',
  ],
  [
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=90',
    'https://www.youtube.com/embed/dQw4w9WgXcQ?start=90',
  ],
  ['https://youtu.be/dQw4w9WgXcQ#t=90', 'https://www.youtube.com/embed/dQw4w9WgXcQ?start=90'],
  ['https://yewtu.be/embed/dQw4w9WgXcQ?t=90', 'https://www.youtube.com/embed/dQw4w9WgXcQ?start=90'],
  [
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=1m30s',
    'https://www.youtube.com/embed/dQw4w9WgXcQ?start=1m30s',
  ],
  [
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ&start=10&t=42',
    'https://www.youtube.com/embed/dQw4w9WgXcQ?start=10',
  ],
  [
    'https://www.youtube.com/embed/dQw4w9WgXcQ?start=90s',
    'https://www.youtube.com/embed/dQw4w9WgXcQ?start=90s',
  ],
  ['https://youtube.com/watch?v=/dQw4w9WgXcQ', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.youtube.com/embed/dQw4w9WgXcQ?start=30',
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  ],
  ['https://youtu.be/dQw4w9WgXcQ', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'],
  [
    'https://www.youtube.com/embed/videoseries?list=PLB863A0EC10FE8F5B',
    'https://www.youtube.com/playlist?list=PLB863A0EC10FE8F5B',
  ],
  [
    'https://www.youtube.com/p/B863A0EC10FE8F5B',
    'https://www.youtube.com/playlist?list=PLB863A0EC10FE8F5B',
  ],
  [
    'https://www.youtube.com/embed?listType=user_uploads&list=YouTube',
    'https://www.youtube.com/user/YouTube',
  ],
  [
    'https://www.youtube.com/embed/live_stream?channel=UCX6OQ3DkcsbYNE6H8uQQuVA',
    'https://www.youtube.com/channel/UCX6OQ3DkcsbYNE6H8uQQuVA',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.youtube.com/embed/dQw4w9WgXcQ?wmode=transparent&amp;amp;start=30',
    'https://www.youtube.com/embed/dQw4w9WgXcQ?start=30',
  ],
  [
    'https://www.youtube.com/watch?v=ohNqsS0sh6w&#038;list=RDohNqsS0sh6w&#038;start_radio=1',
    'https://www.youtube.com/embed/ohNqsS0sh6w?list=RDohNqsS0sh6w',
  ],
  ['https://www.youtube.com/embed//dQw4w9WgXcQ', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  ['https://www.youtube.com/Watch?v=dQw4w9WgXcQ', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  [
    'https://www.yewtu.be/embed/3YzRyjDLov8?autoplay=0&rel=0',
    'https://www.youtube.com/embed/3YzRyjDLov8',
  ],
  ['https://www.invidio.us/embed/i1IKnWDecwA', 'https://www.youtube.com/embed/i1IKnWDecwA'],
]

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

    it('should return undefined for the mobile host', () => {
      const value = 'https://m.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV'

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

    it('should return undefined for the channel feed without a channel or a username', () => {
      const value = {}

      expect(youtube.feeds.getFeedUrl('all', { values: value })).toBeUndefined()
    })

    it('should build the feed of a playlist', () => {
      const value = { playlistId: 'PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012' }
      const expected =
        'https://www.youtube.com/feeds/videos.xml?playlist_id=PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012'

      expect(youtube.feeds.getFeedUrl('playlist', { values: value })).toBe(expected)
    })

    it('should encode a playlist value that would change the query', () => {
      const value = { playlistId: 'PL a&b' }
      const expected = 'https://www.youtube.com/feeds/videos.xml?playlist_id=PL%20a%26b'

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
      const expected = 'https://www.youtube.com/feeds/videos.xml?user=alice'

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

  describe('embeds', () => {
    it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(youtube.embeds, [value, key, params], false)
    })

    it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
      expect(youtube.embeds.readUrl(value)).toBeUndefined()
    })

    it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(youtube.embeds, [value, expected], false)
    })

    it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
      expect(youtube.embeds.getPageUrl(value)).toBe(expected)
    })

    describe('edge spellings', () => {
      it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
        expectRead(youtube.embeds, [value, key, params], true)
      })

      it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainUrl(youtube.embeds, [value, expected], true)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(youtube.pages, [value, key, params], false)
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
