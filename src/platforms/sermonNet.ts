import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['sermon.net'] }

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
  { key: 'channel', main: '{scheme}://{host}/{mediaCentre}/{channel}/{*}' },
  { key: 'church', main: '{scheme}://{host}/{*}' },
])

export const sermonNet = {
  hosts,
  feeds: defineFeedUrls('sermon-net', feeds, { hosts }),
  pages: defineUrls(pages, { hosts, isFallThrough: true }),
} satisfies Platform
