import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenants: ['substack.com'] }

// A publication id or section id is digits.
const checks = { publication: digitsRegex, section: digitsRegex }

// A custom domain is read only from a profile page, so its feed is built here but not claimed.
// The same feed answers at feed.xml and feed.rss.
const feeds = [
  {
    key: 'newsletter',
    main: '{scheme}://{host}/feed',
    aliases: ['{scheme}://{host}/feed.xml', '{scheme}://{host}/feed.rss'],
  },
  // One section of the newsletter, which holds only that section's posts.
  { key: 'newsletter-section', main: '{scheme}://{host}/feed?sectionId={section}' },
  // A publication's podcast, mostly linked on api.substack.com, and one section of it, under ids
  // no page URL gives. A private or Spotify feed adds a listener token.
  {
    key: 'podcast',
    main: 'https://api.substack.com/feed/podcast/{publication}.rss',
    aliases: ['{scheme}://{host}/feed/podcast/{publication}.rss'],
  },
  {
    key: 'podcast-section',
    main: 'https://api.substack.com/feed/podcast/{publication}/s/{section}.rss',
    aliases: ['{scheme}://{host}/feed/podcast/{publication}/s/{section}.rss'],
  },
  {
    key: 'private-podcast',
    main: '{scheme}://{host}/feed/podcast/{publication}/private/{token}.rss',
  },
  {
    key: 'spotify-podcast',
    main: '{scheme}://{host}/feed/podcast/spotify/{token}/{publication}.rss',
  },
] as const

const pages = [] as const

export const substack = {
  hosts,
  feeds: defineFeedUrls('substack', feeds, { hosts, checks }),
  pages: defineUrls(pages, { hosts, checks }),
} satisfies Platform
