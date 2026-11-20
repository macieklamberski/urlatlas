import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['noticeable.news'] }

// A comma joins labels on a page, and `/{a},{b}.rss` answers 404.
const labelRegex = /^[^,]+$/

// A newspage serves its feeds on its own host, custom domains too. The `feed.*` rows read before
// the label rows, so a label named feed reads as the newspage feed.
const feeds = defineFeedUrls(
  'noticeable',
  [
    { key: 'posts', main: '{scheme}://{host}/feed.rss', format: 'rss' },
    { key: 'posts', main: '{scheme}://{host}/feed.atom', format: 'atom' },
    { key: 'posts', main: '{scheme}://{host}/feed.json', format: 'json' },
    { key: 'label', main: '{scheme}://{host}/{label}.rss', format: 'rss' },
    { key: 'label', main: '{scheme}://{host}/{label}.atom', format: 'atom' },
    { key: 'label', main: '{scheme}://{host}/{label}.json', format: 'json' },
  ],
  {
    hosts: { tenants: hosts.tenants },
    checks: { label: labelRegex },
  },
)

export const noticeable = {
  hosts,
  feeds,
} satisfies Platform
