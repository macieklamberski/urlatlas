import { isPlainObject, omit } from 'trousse'
import type { UrlRawValues, UrlValues } from 'urlmason'
import { checks, hosts } from '../pages/koha.js'
import { defineFeedUrls, withFeedBuildHooks } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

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

// The format, order and paging of a search page. Its feed has its own, and a search page that names
// one of them twice keeps it in its query.
const feedParams = ['count', 'format', 'offset', 'sort_by']

const dropFeedParams = <Values extends UrlValues | UrlRawValues>(values: Values): Values => {
  const { query } = values

  if (!isPlainObject(query)) {
    return values
  }

  return { ...values, query: omit(query, feedParams) }
}

export const koha = withFeedBuildHooks(
  defineFeedUrls('koha', feeds, {
    hosts,
    checks,
    lenient: { tenantWww: true },
  }),
  { values: dropFeedParams, rawValues: dropFeedParams },
)
