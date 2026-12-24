import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/naverBlog.js'

// The feed host serves feeds only, so it stays out of `hosts` and its pages are not read as blogs.
// The bare path and the old `blogRss.nhn` script serve the same items as `.xml`, and each serves
// RSS 1.0 under `rss=1.0` and Atom under `atom=0.3`. The `.xml` path is the one blog pages link.
// A URL that names a format reads by its own row first, and a build with no format named writes
// RSS, from the build-only copy of its row on top.
const feeds = feedRows([
  {
    key: 'blog',
    main: '{scheme}://rss.blog.naver.com/{blogId}.xml',
    format: 'rss',
    isBuildOnly: true,
    aliases: [
      '{scheme}://rss.blog.naver.com/{blogId}',
      '{scheme}://rss.blog.naver.com/rss/blogRss.nhn?blogId={blogId}',
    ],
  },
  {
    key: 'blog',
    main: '{scheme}://rss.blog.naver.com/{blogId}.xml?rss=1.0',
    format: 'rdf',
    aliases: [
      '{scheme}://rss.blog.naver.com/{blogId}?rss=1.0',
      '{scheme}://rss.blog.naver.com/rss/blogRss.nhn?blogId={blogId}&rss=1.0',
    ],
  },
  {
    key: 'blog',
    main: '{scheme}://rss.blog.naver.com/{blogId}.xml?atom=0.3',
    format: 'atom',
    aliases: [
      '{scheme}://rss.blog.naver.com/{blogId}?atom=0.3',
      '{scheme}://rss.blog.naver.com/rss/blogRss.nhn?atom=0.3&blogId={blogId}',
    ],
  },
  {
    key: 'blog',
    main: '{scheme}://rss.blog.naver.com/{blogId}.xml',
    format: 'rss',
    aliases: [
      '{scheme}://rss.blog.naver.com/{blogId}',
      '{scheme}://rss.blog.naver.com/rss/blogRss.nhn?blogId={blogId}',
    ],
  },
])

export const naverBlog = defineFeedUrls('naver-blog', feeds, { checks })
