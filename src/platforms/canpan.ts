import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['blog.canpan.info'] }

const feeds = defineFeedUrls('canpan', [
  { key: 'posts', main: 'https://blog.canpan.info/{blog}/index2_0.xml', format: 'rss' },
  { key: 'posts', main: 'https://blog.canpan.info/{blog}/index1_0.rdf', format: 'rdf' },
])

export const canpan = {
  hosts,
  feeds,
} satisfies Platform
