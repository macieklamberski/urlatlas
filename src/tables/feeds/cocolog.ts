import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/cocolog.js'

const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/{blog}/atom.xml', format: 'atom' },
  { key: 'posts', main: '{scheme}://{host}/{blog}/index.rdf', format: 'rdf' },
  { key: 'posts', main: '{scheme}://{host}/{blog}/rss.xml', format: 'rss' },
  // A blog's newest comments, which its skin names `comment-index.rdf` or `comments.xml`.
  // `resolve` cannot tell which one a blog serves, so it builds both.
  { key: 'comments', main: '{scheme}://{host}/{blog}/comment-index.rdf', format: 'rdf' },
  { key: 'comments', main: '{scheme}://{host}/{blog}/comments.xml', format: 'rss' },
])

export const cocolog = defineFeedUrls('cocolog', feeds, { hosts, checks })
