import { isAnyOf } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// OJS is self-hosted and known only by its page marker, so nothing in a feed URL names it and the
// table only builds, under the journal folder the page names.
const feeds = feedRows([
  {
    key: 'articles',
    main: '{scheme}://{host}{/base*}/gateway/plugin/WebFeedGatewayPlugin/atom',
    format: 'atom',
  },
  {
    key: 'articles',
    main: '{scheme}://{host}{/base*}/gateway/plugin/WebFeedGatewayPlugin/rss',
    format: 'rdf',
  },
  {
    key: 'articles',
    main: '{scheme}://{host}{/base*}/gateway/plugin/WebFeedGatewayPlugin/rss2',
    format: 'rss',
  },
  {
    key: 'announcements',
    main: '{scheme}://{host}{/base*}/gateway/plugin/AnnouncementFeedGatewayPlugin/atom',
    format: 'atom',
  },
  {
    key: 'announcements',
    main: '{scheme}://{host}{/base*}/gateway/plugin/AnnouncementFeedGatewayPlugin/rss',
    format: 'rdf',
  },
  {
    key: 'announcements',
    main: '{scheme}://{host}{/base*}/gateway/plugin/AnnouncementFeedGatewayPlugin/rss2',
    format: 'rss',
  },
])

// The site-wide pages of a multi-journal install sit under the reserved `index` path.
const isJournalBase = (base: string): boolean => {
  return !isAnyOf(base.split('/').at(-1), 'index')
}

// OJS loads its theme stylesheets through the component router under the journal's folder.
const pages = pageRows([
  {
    key: 'component',
    // biome-ignore lint/suspicious/noTemplateCurlyInString: The `$` is OJS's path text before the tail.
    main: '{scheme}://{host}{/base*}/$$$call$$${/tail*}',
    checks: { base: isJournalBase },
  },
])

export const ojs = {
  feeds: defineFeedUrls('ojs', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
