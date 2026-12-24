import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([
  {
    key: 'category',
    main: '{scheme}://blog.jinbo.net/{username}/rss/category/{categoryId}',
    format: 'rss',
  },
  {
    key: 'category',
    main: '{scheme}://blog.jinbo.net/{username}/atom/category/{categoryId}',
    format: 'atom',
  },
  // The tag feed exists only as Atom: the RSS spelling answers 404.
  { key: 'tag', main: '{scheme}://blog.jinbo.net/{username}/atom/tag/{tag}', format: 'atom' },
  { key: 'posts', main: '{scheme}://blog.jinbo.net/{username}/rss', format: 'rss' },
  { key: 'posts', main: '{scheme}://blog.jinbo.net/{username}/atom', format: 'atom' },
  { key: 'responses', main: '{scheme}://blog.jinbo.net/{username}/rss/response', format: 'rss' },
  {
    key: 'responses',
    main: '{scheme}://blog.jinbo.net/{username}/atom/response',
    format: 'atom',
  },
  {
    key: 'post-responses',
    main: '{scheme}://blog.jinbo.net/{username}/rss/response/{postId}',
    format: 'rss',
  },
  {
    key: 'post-responses',
    main: '{scheme}://blog.jinbo.net/{username}/atom/response/{postId}',
    format: 'atom',
  },
  { key: 'comments', main: '{scheme}://blog.jinbo.net/{username}/rss/comment', format: 'rss' },
  { key: 'comments', main: '{scheme}://blog.jinbo.net/{username}/atom/comment', format: 'atom' },
  {
    key: 'trackbacks',
    main: '{scheme}://blog.jinbo.net/{username}/rss/trackback',
    format: 'rss',
  },
  {
    key: 'trackbacks',
    main: '{scheme}://blog.jinbo.net/{username}/atom/trackback',
    format: 'atom',
  },
  { key: 'lines', main: '{scheme}://blog.jinbo.net/{username}/rss/line', format: 'rss' },
  { key: 'lines', main: '{scheme}://blog.jinbo.net/{username}/atom/line', format: 'atom' },
])

export const jinbo = defineFeedUrls('jinbo', feeds, { lenient: { hostWww: false } })
