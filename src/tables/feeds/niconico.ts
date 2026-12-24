import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([
  { key: 'videos', main: '{scheme}://ch.nicovideo.jp/{channel}/video?rss=2.0' },
  { key: 'live', main: '{scheme}://ch.nicovideo.jp/{channel}/live?rss=2.0' },
  { key: 'blog', main: '{scheme}://ch.nicovideo.jp/{channel}/blomaga/nico/feed' },
])

export const niconico = defineFeedUrls('niconico', feeds)
