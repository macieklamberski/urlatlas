import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/sermonNet.js'

// A channel serves four feeds: its audio, all its media, its video, and its audio with its PDFs.
const feeds = feedRows([
  { key: 'channel', main: '{scheme}://{host}/rss/{channel}/audio' },
  { key: 'channel-media', main: '{scheme}://{host}/rss/{channel}' },
  { key: 'channel-video', main: '{scheme}://{host}/rss/{channel}/video' },
  { key: 'channel-audio-pdf', main: '{scheme}://{host}/rss/{channel}/audio_pdf' },
  { key: 'church', main: '{scheme}://{host}/rss' },
])

export const sermonNet = defineFeedUrls('sermon-net', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})
