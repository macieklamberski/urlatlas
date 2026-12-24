import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/rakutenBlog.js'

// A blog page links its feed under `/rss/`, and the feed host serves the same feed at the blog's
// root too, so the table reads both paths.
const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://api.plaza.rakuten.ne.jp/{username}/rss/',
    aliases: ['{scheme}://api.plaza.rakuten.ne.jp/{username}/'],
  },
])

export const rakutenBlog = defineFeedUrls('rakuten-blog', feeds, { checks })
