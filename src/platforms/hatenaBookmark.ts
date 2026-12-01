import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'
import { wordRegex } from '../utils/urls.js'

const hosts = { exact: ['b.hatena.ne.jp'] }

// A Hatena ID starts with a letter and holds letters, digits, underscores and hyphens.
const usernameRegex = /^[a-z][\w-]*$/i

// The old search path names a text or a title search, which the search keeps as its `target`.
const searchTargetRegex = /^(?:text|title)$/

// A category is one word. The `all` category is the whole list, which has rows of its own.
const checks = { category: wordRegex, username: usernameRegex }

// A search feed carries the filters its page carries into its own feed link, and drops `page` and
// anything else.
// A site feed carries the site's whole path, and answers the same with or without a trailing slash.
const feeds = feedRows([
  {
    key: 'hot',
    main: 'https://b.hatena.ne.jp/hotentry.rss',
    aliases: ['https://b.hatena.ne.jp/hotentry/all.rss'],
  },
  { key: 'hot-category', main: 'https://b.hatena.ne.jp/hotentry/{category}.rss' },
  {
    key: 'new',
    main: 'https://b.hatena.ne.jp/entrylist.rss',
    aliases: ['https://b.hatena.ne.jp/entrylist/all.rss'],
  },
  { key: 'new-category', main: 'https://b.hatena.ne.jp/entrylist/{category}.rss' },
  // Removal candidate: a feed of the reader's own search.
  {
    key: 'search',
    main: 'https://b.hatena.ne.jp/q/{query}?mode=rss{&target,sort,users,date_range,safe}',
  },
  { key: 'bookmarks', main: 'https://b.hatena.ne.jp/{username}/bookmark.rss' },
  { key: 'user-tag', main: 'https://b.hatena.ne.jp/{username}/bookmark.rss?tag={tag}' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'site', main: 'https://b.hatena.ne.jp/site{/site*}?mode=rss&sort={sort}' },
  { key: 'site', main: 'https://b.hatena.ne.jp/site{/site*}?mode=rss' },
])

// A hot or new entry list names its category in the path, and an empty search reads as the home
// page. The old search path answers with a redirect to the new one, its type set as `target` for a
// text or a title search, and its `q` is the search's query. Any other first segment is a user,
// and a page no row reads is the home page.
const pages = pageRows([
  { key: 'hotentry', main: '{scheme}://{host}/hotentry/all' },
  { key: 'hotentry', main: '{scheme}://{host}/hotentry/{category}' },
  { key: 'hotentry', main: '{scheme}://{host}/hotentry' },
  { key: 'entrylist', main: '{scheme}://{host}/entrylist/all' },
  { key: 'entrylist', main: '{scheme}://{host}/entrylist/{category}' },
  { key: 'entrylist', main: '{scheme}://{host}/entrylist' },
  { key: 'search', main: '{scheme}://{host}/q/{query}{?target,sort,users,date_range,safe}' },
  { key: 'home', main: '{scheme}://{host}/q' },
  { key: 'search', main: '{scheme}://{host}/search/tag{?q,target,sort,users,date_range,safe}' },
  {
    key: 'search',
    main: '{scheme}://{host}/search/{target}{?q,sort,users,date_range,safe}',
    checks: { target: searchTargetRegex },
  },
  { key: 'site', main: '{scheme}://{host}/site{/site*}{?sort}' },
  { key: 'user', main: '{scheme}://{host}/{username}.rss{?tag}' },
  { key: 'user', main: '{scheme}://{host}/{username}{/tail*}{?tag}' },
  { key: 'home', main: '{scheme}://{host}{/tail*}' },
])

// The CDN redirects a user without an icon, or an unknown name, to a generic image.
const favicons = faviconRows([
  {
    key: 'placeholder',
    main: 'https://cdn.profile-image.st-hatena.com/default_profile_images/{file}',
  },
  {
    key: 'icon',
    main: 'https://cdn.profile-image.st-hatena.com/users/{username}/profile_256x256.png',
  },
])

export const hatenaBookmarkFeeds = defineFeedUrls('hatena-bookmark', feeds, {
  checks,
  lenient: { trailingSlash: true },
})

export const hatenaBookmarkPages = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { trailingSlash: true },
})

export const hatenaBookmarkFavicons = defineFaviconUrls('hatena-bookmark', favicons)

export const hatenaBookmark = definePlatform({
  hosts,
  feeds: hatenaBookmarkFeeds,
  pages: hatenaBookmarkPages,
  favicons: hatenaBookmarkFavicons,
})
