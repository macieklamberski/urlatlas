import { getAnyOf, isString } from 'trousse'
import type { UrlValues } from 'urlmason'
import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls, withFeedBuildHooks } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'

// Lemmy is self-hosted, so nothing in a feed URL names it and the table only builds. A sort and a
// limit from the page carry into the feed, and the row with the most of them filled is built.
const feeds = feedRows([
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'community',
    main: '{scheme}://{host}{/base*}/feeds/c/{community}.xml?sort={sort}&limit={limit}',
  },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'community', main: '{scheme}://{host}{/base*}/feeds/c/{community}.xml?sort={sort}' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'community', main: '{scheme}://{host}{/base*}/feeds/c/{community}.xml?limit={limit}' },
  { key: 'community', main: '{scheme}://{host}{/base*}/feeds/c/{community}.xml' },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'user',
    main: '{scheme}://{host}{/base*}/feeds/u/{username}.xml?sort={sort}&limit={limit}',
  },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'user', main: '{scheme}://{host}{/base*}/feeds/u/{username}.xml?sort={sort}' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'user', main: '{scheme}://{host}{/base*}/feeds/u/{username}.xml?limit={limit}' },
  { key: 'user', main: '{scheme}://{host}{/base*}/feeds/u/{username}.xml' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'all', main: '{scheme}://{host}{/base*}/feeds/all.xml?sort={sort}&limit={limit}' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'all', main: '{scheme}://{host}{/base*}/feeds/all.xml?sort={sort}' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'all', main: '{scheme}://{host}{/base*}/feeds/all.xml?limit={limit}' },
  { key: 'all', main: '{scheme}://{host}{/base*}/feeds/all.xml' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'local', main: '{scheme}://{host}{/base*}/feeds/local.xml?sort={sort}&limit={limit}' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'local', main: '{scheme}://{host}{/base*}/feeds/local.xml?sort={sort}' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'local', main: '{scheme}://{host}{/base*}/feeds/local.xml?limit={limit}' },
  { key: 'local', main: '{scheme}://{host}{/base*}/feeds/local.xml' },
])

// A community and a user page carry their sort and limit in the query, as the home page does.
// A feed URL names the community or the user its feed is built from.
const pages = pageRows([
  { key: 'community', main: '{scheme}://{host}{/base*}/feeds/c/{community}.xml{?sort,limit}' },
  { key: 'user', main: '{scheme}://{host}{/base*}/feeds/u/{username}.xml{?sort,limit}' },
  { key: 'community', main: '{scheme}://{host}{/base*}/c/{community}{/tail*}{?sort,limit}' },
  { key: 'user', main: '{scheme}://{host}{/base*}/u/{username}{/tail*}{?sort,limit}' },
  { key: 'home', main: '{scheme}://{host}{/base*}{/tail*}{?sort,limit}' },
])

const favicons = faviconRows([
  {
    key: 'api',
    main: '{scheme}://{host}/api/v3/community?name={community}',
    isBuildOnly: true,
    pointers: ['/community_view/community/icon'],
  },
  {
    key: 'api',
    main: '{scheme}://{host}/api/v3/user?username={username}&limit=1',
    isBuildOnly: true,
    pointers: ['/person_view/person/avatar'],
  },
])

const table = defineFeedUrls('lemmy', feeds)

// The sorts Lemmy serves, in the one letter case it accepts: `sort=TopWeek` answers the feed and
// `sort=topweek` a 400.
const sorts = [
  'Active',
  'Hot',
  'New',
  'Old',
  'TopHour',
  'TopSixHour',
  'TopTwelveHour',
  'TopDay',
  'TopWeek',
  'TopMonth',
  'TopThreeMonths',
  'TopSixMonths',
  'TopNineMonths',
  'TopYear',
  'TopAll',
  'Controversial',
  'Scaled',
  'MostComments',
  'NewComments',
]

// A sort in any letter case is built in Lemmy's, and a word that is no sort is left out, so the
// row without a sort is built.
const getSortValues = (values: UrlValues): UrlValues => {
  if (!isString(values.sort)) {
    return values
  }

  return { ...values, sort: getAnyOf(values.sort, sorts) }
}

export const lemmy = definePlatform({
  feeds: withFeedBuildHooks(table, { values: getSortValues }),
  pages: definePageUrls(pages, { lenient: { fixedCase: true } }),
  favicons: defineFaviconUrls('lemmy', favicons),
})
