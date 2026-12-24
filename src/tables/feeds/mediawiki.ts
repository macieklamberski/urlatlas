import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A wiki runs on its own domain, under its script path, and is known only by its marker, so its
// feeds are built here but not claimed. A wiki reads a space in a title written as `_`, `%20` or
// `+` alike.
const feeds = feedRows([
  {
    key: 'history',
    main: '{scheme}://{host}{/base*}/index.php?title={title}&action=history&feed=atom',
    format: 'atom',
  },
  {
    key: 'recent-changes',
    main: '{scheme}://{host}{/base*}/index.php?title=Special:RecentChanges&feed=atom',
    format: 'atom',
  },
])

export const mediawiki = defineFeedUrls('mediawiki', feeds)
