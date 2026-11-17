import type { Platform } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

const tenantDomains = ['gcs-web.com']

// A site on its own domain is known only by its markup, so its feeds are built but not claimed.
// No page URL names a news category or an SEC filing group, so those feeds are claimed only. An
// `items` count stays under the feed it sizes, with its rows last, so a filter decides the key.
const feeds = definePlatformFeeds(
  [
    { key: 'gcs-web:news-releases', template: '{scheme}://{host}/rss/news-releases.xml' },
    {
      key: 'gcs-web:news-releases-category',
      template: '{scheme}://{host}/rss/news-releases.xml?category={category}',
    },
    { key: 'gcs-web:sec-filings', template: '{scheme}://{host}/rss/sec-filings.xml' },
    {
      key: 'gcs-web:sec-filings-group',
      template: '{scheme}://{host}/rss/sec-filings.xml?sub_group={group}',
    },
    { key: 'gcs-web:events', template: '{scheme}://{host}/rss/events.xml' },
    {
      key: 'gcs-web:news-releases',
      template: '{scheme}://{host}/rss/news-releases.xml?items={items}',
    },
    { key: 'gcs-web:sec-filings', template: '{scheme}://{host}/rss/sec-filings.xml?items={items}' },
    { key: 'gcs-web:events', template: '{scheme}://{host}/rss/events.xml?items={items}' },
  ],
  { tenantDomains },
)

export const gcsWeb = {
  tenantDomains,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
