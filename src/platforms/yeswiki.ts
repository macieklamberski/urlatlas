import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

// A wiki on any host is known only by its session cookie, which a feed URL does not carry, so the
// feeds are built under the install root and never claimed.
const feeds = defineFeedUrls('yeswiki', [
  { key: 'form-entries', main: '{root}/?BazaR/rss&id={formId}' },
  { key: 'entries', main: '{root}/?BazaR/rss' },
  { key: 'recent-changes', main: '{root}/?DerniersChangementsRSS/xml' },
])

export const yeswiki = {
  feeds,
} satisfies Platform
