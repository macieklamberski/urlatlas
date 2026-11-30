import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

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
const pages = pageRows([
  { key: 'community', main: '{scheme}://{host}{/base*}/c/{community}{/tail*}{?sort,limit}' },
  { key: 'user', main: '{scheme}://{host}{/base*}/u/{username}{/tail*}{?sort,limit}' },
  { key: 'home', main: '{scheme}://{host}{/base*}{/tail*}{?sort,limit}' },
])

export const lemmy = {
  feeds: defineFeedUrls('lemmy', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
