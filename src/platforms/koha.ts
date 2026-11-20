import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenants: ['kohacatalog.com'] }

// A search feed takes its query from the page, which no template holds, so a caller builds it by
// hand. The list and comments feeds build through `{root}`, the install root with its base path.
// A feed is claimed only on kohacatalog.com: an install elsewhere is known by its page markup.
const feeds = defineFeedUrls(
  'koha',
  [
    // Removal candidate: a feed of the reader's own search.
    {
      key: 'search',
      main: '{scheme}://{host}/cgi-bin/koha/opac-search.pl?format=rss',
      aliases: ['{scheme}://{host}/cgi-bin/koha/opac-search.pl?format=rss2'],
    },
    {
      key: 'list',
      main: '{root}/cgi-bin/koha/opac-shelves.pl?rss=1&op=view&shelfnumber={shelfNumber}',
    },
    { key: 'comments', main: '{root}/cgi-bin/koha/opac-showreviews.pl?format=rss' },
    { key: 'news', main: '{root}/cgi-bin/koha/opac-news-rss.pl' },
  ],
  // A list is named by its shelf number, which is digits.
  { hosts, checks: { shelfNumber: digitsRegex } },
)

export const koha = {
  hosts,
  feeds,
} satisfies Platform
