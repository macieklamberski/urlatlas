import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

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
  { hosts: { tenants: hosts.tenants } },
)

export const livedoorBlog = {
  hosts,
  feeds,
} satisfies Platform
