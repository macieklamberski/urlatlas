import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['sermon.net'] }

// A channel serves four feeds: its audio, all its media, its video, and its audio with its PDFs.
const feeds = feedRows([
  { key: 'channel', main: '{scheme}://{host}/rss/{channel}/audio' },
  { key: 'channel-media', main: '{scheme}://{host}/rss/{channel}' },
  { key: 'channel-video', main: '{scheme}://{host}/rss/{channel}/video' },
  { key: 'channel-audio-pdf', main: '{scheme}://{host}/rss/{channel}/audio_pdf' },
  { key: 'church', main: '{scheme}://{host}/rss' },
])

// A channel page and its postings sit at /{mediaCentre}/{channel}.
const pages = pageRows([
  { key: 'channel', main: '{scheme}://{host}/{mediaCentre}/{channel}{/tail*}' },
  { key: 'church', main: '{scheme}://{host}{/tail*}' },
])

export const sermonNetFeeds = defineFeedUrls('sermon-net', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})

export const sermonNetPages = definePageUrls(pages, { hosts })

export const sermonNet = definePlatform({
  hosts,
  feeds: sermonNetFeeds,
  pages: sermonNetPages,
})
