import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenants: ['blog.jp', 'doorblog.jp', 'ldblog.jp', 'livedoor.biz'] }

const feeds = defineFeedUrls(
  'livedoor-blog',
  [
    {
      key: 'category',
      main: '{scheme}://{host}/archives/cat_{category}.xml',
      format: 'rdf',
    },
    { key: 'posts', main: '{scheme}://{host}/index.rdf', format: 'rdf' },
    { key: 'posts', main: '{scheme}://{host}/atom.xml', format: 'atom' },
  ],
  // A category id is digits.
  {
    hosts: { tenants: hosts.tenants },
    checks: { category: digitsRegex },
  },
)

export const livedoorBlog = {
  hosts,
  feeds,
} satisfies Platform
