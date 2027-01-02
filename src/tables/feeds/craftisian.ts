import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/craftisian.js'

const feeds = feedRows([
  {
    key: 'user-blog',
    main: '{scheme}://craftisian.com/feed/blogs/{username}',
    aliases: ['{scheme}://{host}/feed/blogs/{username}'],
  },
  {
    key: 'blogs',
    main: '{scheme}://craftisian.com/feed/blogs',
    aliases: ['{scheme}://{host}/feed/blogs'],
  },
  {
    key: 'projects',
    main: '{scheme}://craftisian.com/feed/projects',
    aliases: ['{scheme}://{host}/feed/projects'],
  },
  {
    key: 'topics',
    main: '{scheme}://craftisian.com/feed/topics',
    aliases: ['{scheme}://{host}/feed/topics'],
  },
  {
    key: 'questions',
    main: '{scheme}://craftisian.com/feed/questions',
    aliases: ['{scheme}://{host}/feed/questions'],
  },
])

// The server reads a username in any letter case.
export const craftisian = defineFeedUrls('craftisian', feeds, {
  hosts,
  lenient: { valueCase: ['username'], trailingSlash: true },
})
