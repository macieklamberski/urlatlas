import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenant: ['kohacatalog.com'] }

// A list is named by its shelf number, which is digits.
const checks = { shelfNumber: digitsRegex }

// A search feed takes its query from the page, which no template holds, so a caller builds it by
// hand. The list and comments feeds build under the install's host and the folder it sits in.
// A feed is claimed only on kohacatalog.com: an install elsewhere is known by its page markup.
const feeds = feedRows([
  // Removal candidate: a feed of the reader's own search.
  {
    key: 'search',
    main: '{scheme}://{host}/cgi-bin/koha/opac-search.pl?format=rss',
    aliases: ['{scheme}://{host}/cgi-bin/koha/opac-search.pl?format=rss2'],
  },
  {
    key: 'list',
    main: '{scheme}://{host}{/base*}/cgi-bin/koha/opac-shelves.pl?rss=1&op=view&shelfnumber={shelfNumber}',
  },
  {
    key: 'comments',
    main: '{scheme}://{host}{/base*}/cgi-bin/koha/opac-showreviews.pl?format=rss',
  },
  { key: 'news', main: '{scheme}://{host}{/base*}/cgi-bin/koha/opac-news-rss.pl' },
])

const pages = pageRows([])

export const koha = {
  hosts,
  feeds: defineFeedUrls('koha', feeds, { hosts, checks }),
  pages: definePageUrls(pages, { hosts, checks }),
} satisfies Platform
