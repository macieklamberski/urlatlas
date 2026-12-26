import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/bangumi.js'

const feeds = feedRows([
  {
    key: 'collections',
    main: '{scheme}://bgm.tv/feed/user/{username}/interests',
    aliases: ['{scheme}://{host}/feed/user/{username}/interests'],
  },
  {
    key: 'timeline',
    main: '{scheme}://bgm.tv/feed/user/{username}/timeline',
    aliases: ['{scheme}://{host}/feed/user/{username}/timeline'],
  },
  {
    key: 'blog',
    main: '{scheme}://bgm.tv/feed/blog/all',
    aliases: ['{scheme}://{host}/feed/blog/all'],
  },
  {
    key: 'blog-category',
    main: '{scheme}://bgm.tv/feed/blog/{category}',
    aliases: ['{scheme}://{host}/feed/blog/{category}'],
  },
])

export const bangumi = defineFeedUrls('bangumi', feeds, { hosts })
