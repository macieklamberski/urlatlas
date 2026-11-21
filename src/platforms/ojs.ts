import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// OJS is self-hosted and known only by its page marker, so nothing in a feed URL names it and the
// table only builds, under the journal root the page names.
const feeds = feedRows([
  { key: 'articles', main: '{root}/gateway/plugin/WebFeedGatewayPlugin/atom', format: 'atom' },
  { key: 'articles', main: '{root}/gateway/plugin/WebFeedGatewayPlugin/rss', format: 'rdf' },
  { key: 'articles', main: '{root}/gateway/plugin/WebFeedGatewayPlugin/rss2', format: 'rss' },
  {
    key: 'announcements',
    main: '{root}/gateway/plugin/AnnouncementFeedGatewayPlugin/atom',
    format: 'atom',
  },
  {
    key: 'announcements',
    main: '{root}/gateway/plugin/AnnouncementFeedGatewayPlugin/rss',
    format: 'rdf',
  },
  {
    key: 'announcements',
    main: '{root}/gateway/plugin/AnnouncementFeedGatewayPlugin/rss2',
    format: 'rss',
  },
])

const pages = pageRows([])

export const ojs = {
  feeds: defineFeedUrls('ojs', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
