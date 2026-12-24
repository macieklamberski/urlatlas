import { stripWww } from 'trousse'
import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'
import { hosts } from '../pages/livedoorBlog.js'

// The shared host serves its blogs by path, so it is no blog of its own. Old feeds write it behind
// `www.`, which no longer resolves.
const isBlogHost = (host: string): boolean => {
  return stripWww(host) !== 'blog.livedoor.jp'
}

const checks = { category: digitsRegex, host: isBlogHost }

const feeds = feedRows([
  {
    key: 'category',
    main: '{scheme}://{host}/archives/cat_{category}.xml',
    format: 'rdf',
  },
  { key: 'posts', main: '{scheme}://{host}/index.rdf', format: 'rdf' },
  { key: 'posts', main: '{scheme}://{host}/atom.xml', format: 'atom' },
  // The shared host answers https with a self-signed certificate.
  {
    key: 'category',
    main: 'http://blog.livedoor.jp/{blog}/archives/cat_{category}.xml',
    format: 'rdf',
  },
  { key: 'posts', main: 'http://blog.livedoor.jp/{blog}/index.rdf', format: 'rdf' },
  { key: 'posts', main: 'http://blog.livedoor.jp/{blog}/atom.xml', format: 'atom' },
])

export const livedoorBlog = defineFeedUrls('livedoor-blog', feeds, { hosts, checks })
