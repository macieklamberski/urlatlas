import { getAnyOf, isString } from 'trousse'
import type { UrlValues } from 'urlmason'
import { defineFeedUrls, withFeedBuildHooks } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { sorts } from '../pages/lemmy.js'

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

const table = defineFeedUrls('lemmy', feeds)

// A sort in any letter case is built in Lemmy's, and a word that is no sort is left out, so the
// row without a sort is built.
const getSortValues = (values: UrlValues): UrlValues => {
  if (!isString(values.sort)) {
    return values
  }

  return { ...values, sort: getAnyOf(values.sort, sorts) }
}

export const lemmy = withFeedBuildHooks(table, { values: getSortValues })
