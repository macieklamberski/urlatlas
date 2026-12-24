import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/wix.js'

// Wix answers a free site's feed under any one segment after the site path, such as a language.
const feeds = feedRows([
  {
    key: 'blog',
    main: '{scheme}://{host}/{site}/blog-feed.xml',
    aliases: ['{scheme}://{host}/{site}/{section}/blog-feed.xml'],
  },
  // A site on its own domain is known only by its markers, so its feed is built but not claimed.
  { key: 'blog', main: '{scheme}://{host}/blog-feed.xml', isBuildOnly: true },
])

export const wix = defineFeedUrls('wix', feeds, { hosts })
