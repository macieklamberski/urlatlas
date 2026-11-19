import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = {
  tenants: [
    'air-nifty.com',
    'cocolog-nifty.com',
    'cocolog-tnc.com',
    'cocolog-wbs.com',
    'moe-nifty.com',
    'tea-nifty.com',
    'txt-nifty.com',
    'way-nifty.com',
  ],
}

const feeds = defineFeedUrls(
  'cocolog',
  [
    { key: 'posts', main: '{scheme}://{host}/{blog}/atom.xml', format: 'atom' },
    { key: 'posts', main: '{scheme}://{host}/{blog}/index.rdf', format: 'rdf' },
    { key: 'posts', main: '{scheme}://{host}/{blog}/rss.xml', format: 'rss' },
    // A blog's newest comments, which its skin names `comment-index.rdf` or `comments.xml`.
    // `resolve` cannot tell which one a blog serves, so it builds both.
    { key: 'comments', main: '{scheme}://{host}/{blog}/comment-index.rdf', format: 'rdf' },
    { key: 'comments', main: '{scheme}://{host}/{blog}/comments.xml', format: 'rss' },
  ],
  { hosts: { tenants: hosts.tenants } },
)

export const cocolog = {
  hosts,
  feeds,
} satisfies Platform
