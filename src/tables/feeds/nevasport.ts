import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/nevasport.js'

const feeds = feedRows([
  { key: 'blog', main: '{scheme}://www.nevasport.com/feeds.php?from=blogs&id_blogs={blogId}' },
  { key: 'blogs', main: '{scheme}://www.nevasport.com/feeds.php?from=blogs' },
])

export const nevasport = defineFeedUrls('nevasport', feeds, { hosts })
