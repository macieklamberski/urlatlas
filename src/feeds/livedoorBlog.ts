import { hosts } from '../pages/livedoorBlog.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const checks = { category: digitsRegex }

const feeds = feedRows([
  {
    key: 'category',
    main: '{scheme}://{host}/archives/cat_{category}.xml',
    format: 'rdf',
  },
  { key: 'posts', main: '{scheme}://{host}/index.rdf', format: 'rdf' },
  { key: 'posts', main: '{scheme}://{host}/atom.xml', format: 'atom' },
])

export const livedoorBlog = defineFeedUrls('livedoor-blog', feeds, { hosts, checks })
