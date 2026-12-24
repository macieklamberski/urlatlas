import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A forum of any domain is known only by its marker, so its feeds are built here but not claimed.
// The feed arguments are joined by semicolons into the one `action` value.
const feeds = feedRows([
  {
    key: 'board',
    main: '{scheme}://{host}{/base*}?action=.xml;type=rss2;board={board}',
    format: 'rss',
  },
  {
    key: 'board',
    main: '{scheme}://{host}{/base*}?action=.xml;type=atom;board={board}',
    format: 'atom',
  },
  { key: 'posts', main: '{scheme}://{host}{/base*}?action=.xml;type=rss2', format: 'rss' },
  { key: 'posts', main: '{scheme}://{host}{/base*}?action=.xml;type=atom', format: 'atom' },
])

export const smf = defineFeedUrls('smf', feeds)
