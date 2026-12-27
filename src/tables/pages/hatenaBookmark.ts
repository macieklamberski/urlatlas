import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { wordRegex } from '../../utils/urls.js'

export const hosts = { exact: ['b.hatena.ne.jp'] }

// A Hatena ID starts with a letter and holds letters, digits, underscores and hyphens. One letter
// is no ID, so the search page `/q/rss` reads as no user's feed.
const usernameRegex = /^[a-z][\w-]+$/i

// The old search path names a text or a title search, which the search keeps as its `target`.
const searchTargetRegex = /^(?:text|title)$/

// The categories a hot or new entry list serves. The `all` category is the whole list, which has
// rows of its own.
export const categories = [
  'economics',
  'entertainment',
  'fun',
  'game',
  'general',
  'it',
  'knowledge',
  'life',
  'social',
] as const

// A category is one word.
export const checks = { category: wordRegex, username: usernameRegex }

// A hot or new entry list names its category in the path, and an empty search reads as the home
// page. The old search path answers with a redirect to the new one, its type set as `target` for a
// text or a title search, and its `q` is the search's query. Any other first segment is a user,
// and a page no row reads is the home page.
const pages = urlRows([
  {
    key: 'hotentry',
    main: '{scheme}://{host}/hotentry/all',
    aliases: ['{scheme}://{host}/hotentry/all.rss'],
  },
  {
    key: 'hotentry',
    main: '{scheme}://{host}/hotentry/{category}',
    aliases: ['{scheme}://{host}/hotentry/{category}.rss'],
  },
  {
    key: 'hotentry',
    main: '{scheme}://{host}/hotentry',
    aliases: ['{scheme}://{host}/hotentry.rss'],
  },
  {
    key: 'entrylist',
    main: '{scheme}://{host}/entrylist/all',
    aliases: ['{scheme}://{host}/entrylist/all.rss'],
  },
  {
    key: 'entrylist',
    main: '{scheme}://{host}/entrylist/{category}',
    aliases: ['{scheme}://{host}/entrylist/{category}.rss'],
  },
  {
    key: 'entrylist',
    main: '{scheme}://{host}/entrylist',
    aliases: ['{scheme}://{host}/entrylist.rss'],
  },
  // A query can hold a slash, as `/q/rss/atom`, which searches `rss/atom`, so it is read as the
  // list of its segments.
  { key: 'search', main: '{scheme}://{host}/q{/query*}{?target,sort,users,date_range,safe}' },
  { key: 'home', main: '{scheme}://{host}/q' },
  { key: 'search', main: '{scheme}://{host}/search/tag{?q,target,sort,users,date_range,safe}' },
  {
    key: 'search',
    main: '{scheme}://{host}/search/{target}{?q,sort,users,date_range,safe}',
    checks: { target: searchTargetRegex },
  },
  { key: 'site', main: '{scheme}://{host}/site{/site*}{?sort}' },
  {
    key: 'user',
    main: '{scheme}://{host}/{username}{/tail*}{?tag}',
    aliases: ['{scheme}://{host}/{username}.rss{?tag}'],
  },
  { key: 'home', main: '{scheme}://{host}{/tail*}' },
])

export const hatenaBookmark = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { trailingSlash: true, textCase: true },
})
