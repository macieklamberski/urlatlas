import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenant: ['kohacatalog.com'] }

// A search names its terms in a non-empty `q` or `limit`, in any case as the table reads its other
// query names, and a search page with neither is a catalog page. A check sees the query as its
// names and values joined by commas.
const searchTermsRegex = /(?:^|,)(?:q|limit),(?!,|$)/i

const hasSearchTerms = (_host: string, values: Record<string, string | undefined>): boolean => {
  return searchTermsRegex.test(values.query ?? '')
}

// A list is named by its shelf number, which is digits.
const checks = { shelfNumber: digitsRegex }

// The feeds build under the install's host and the folder it sits in. A feed is claimed only on
// kohacatalog.com: an install elsewhere is known by its page markup.
const feeds = feedRows([
  // Removal candidate: a feed of the reader's own search.
  // The search page's own query, with the 50 newest acquisitions Koha prints in its feed link:
  // 50 is the default of numSearchRSSResults. Koha 18.05 and older serve it only as
  // `format=rss2`. The row below claims every search feed, whatever its count and sort.
  {
    key: 'search',
    main: '{scheme}://{host}{/base*}/cgi-bin/koha/opac-search.pl?format=rss&count=50&sort_by=acqdate_dsc{&query*}',
    aliases: [
      '{scheme}://{host}{/base*}/cgi-bin/koha/opac-search.pl?format=rss2&count=50&sort_by=acqdate_dsc{&query*}',
    ],
    isBuildOnly: true,
  },
  // Removal candidate: a feed of the reader's own search.
  {
    key: 'search',
    main: '{scheme}://{host}/cgi-bin/koha/opac-search.pl?format=rss{&count,sort_by,query*}',
    aliases: ['{scheme}://{host}/cgi-bin/koha/opac-search.pl?format=rss2{&count,sort_by,query*}'],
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

// Every OPAC page is a script under `/cgi-bin/koha/`, as `opac-main.pl` or `opac-detail.pl`. A
// search page's paging, sort and format stay out of its query, as Koha's feed link drops them.
const pages = pageRows([
  {
    key: 'search',
    main: '{scheme}://{host}{/base*}/cgi-bin/koha/opac-search.pl{?count,format,offset,sort_by,query*}',
    checks: { host: hasSearchTerms },
  },
  {
    key: 'list',
    main: '{scheme}://{host}{/base*}/cgi-bin/koha/opac-shelves.pl?shelfnumber={shelfNumber}',
  },
  { key: 'comments', main: '{scheme}://{host}{/base*}/cgi-bin/koha/opac-showreviews.pl' },
  { key: 'opac', main: '{scheme}://{host}{/base*}/cgi-bin/koha/opac-{script}.pl' },
])

export const koha = definePlatform({
  hosts,
  feeds: defineFeedUrls('koha', feeds, {
    hosts,
    checks,
    lenient: { tenantWww: true },
  }),
  pages: definePageUrls(pages, {
    hosts,
    checks,
    lenient: { textCase: true, tenantWww: true },
  }),
})
