import { hosts } from '../pages/sapoBlogs.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([
  { key: 'tag', main: '{scheme}://{host}/data/rss?tag={tag}' },
  { key: 'posts', main: '{scheme}://{host}/data/rss', format: 'rss' },
  { key: 'posts', main: '{scheme}://{host}/data/atom', format: 'atom' },
  {
    key: 'post-comments',
    main: '{scheme}://blogs.sapo.pt/commentsrss.bml?blog={blog}&ditemid={postId}',
  },
  { key: 'comments', main: '{scheme}://blogs.sapo.pt/commentsrss.bml?blog={blog}' },
])

export const sapoBlogs = defineFeedUrls('sapo-blogs', feeds, {
  hosts,
  lenient: { tenantWww: true, trailingSlash: true },
})
