import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'

// Mastodon is self-hosted and known only by its page marker, so nothing in a feed URL names it and
// the table only builds.
const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/@{username}.rss' },
  { key: 'replies', main: '{scheme}://{host}/@{username}/with_replies.rss' },
  { key: 'media', main: '{scheme}://{host}/@{username}/media.rss' },
  { key: 'tagged', main: '{scheme}://{host}/@{username}/tagged/{tag}.rss' },
  { key: 'tag', main: '{scheme}://{host}/tags/{tag}.rss' },
])

// Mastodon serves a page's feed at the page path plus `.rss`, the legacy `.atom` or the ActivityPub
// `.json`, so each spelling reads as the page. A remote handle, `@user@host.tld`, holds dots, so
// only these suffixes are cut. `/users/{username}` serves the profile too.
const pages = pageRows([
  {
    key: 'tag',
    main: '{scheme}://{host}/tags/{tag}.rss{/tail*}',
    aliases: [
      '{scheme}://{host}/tags/{tag}.atom{/tail*}',
      '{scheme}://{host}/tags/{tag}.json{/tail*}',
    ],
  },
  { key: 'tag', main: '{scheme}://{host}/tags/{tag}{/tail*}' },
  {
    key: 'profile',
    main: '{scheme}://{host}/users/{username}.rss{/tail*}',
    aliases: [
      '{scheme}://{host}/users/{username}.atom{/tail*}',
      '{scheme}://{host}/users/{username}.json{/tail*}',
    ],
  },
  { key: 'profile', main: '{scheme}://{host}/users/{username}{/tail*}' },
  {
    key: 'replies',
    main: '{scheme}://{host}/@{username}/with_replies{/tail*}',
    aliases: [
      '{scheme}://{host}/@{username}/with_replies.rss{/tail*}',
      '{scheme}://{host}/@{username}/with_replies.atom{/tail*}',
      '{scheme}://{host}/@{username}/with_replies.json{/tail*}',
    ],
  },
  {
    key: 'media',
    main: '{scheme}://{host}/@{username}/media{/tail*}',
    aliases: [
      '{scheme}://{host}/@{username}/media.rss{/tail*}',
      '{scheme}://{host}/@{username}/media.atom{/tail*}',
      '{scheme}://{host}/@{username}/media.json{/tail*}',
    ],
  },
  {
    key: 'tagged',
    main: '{scheme}://{host}/@{username}/tagged/{tag}.rss{/tail*}',
    aliases: [
      '{scheme}://{host}/@{username}/tagged/{tag}.atom{/tail*}',
      '{scheme}://{host}/@{username}/tagged/{tag}.json{/tail*}',
    ],
  },
  { key: 'tagged', main: '{scheme}://{host}/@{username}/tagged/{tag}{/tail*}' },
  {
    key: 'profile',
    main: '{scheme}://{host}/@{username}.rss{/tail*}',
    aliases: [
      '{scheme}://{host}/@{username}.atom{/tail*}',
      '{scheme}://{host}/@{username}.json{/tail*}',
    ],
  },
  { key: 'profile', main: '{scheme}://{host}/@{username}{/tail*}' },
])

const favicons = faviconRows([
  {
    key: 'api',
    main: '{scheme}://{host}/api/v1/accounts/lookup?acct={username}',
    isBuildOnly: true,
    pointers: ['/avatar'],
  },
])

export const mastodonFeeds = defineFeedUrls('mastodon', feeds)

export const mastodonPages = definePageUrls(pages)

export const mastodonFavicons = defineFaviconUrls('mastodon', favicons)

export const mastodon = definePlatform({
  feeds: mastodonFeeds,
  pages: mastodonPages,
  favicons: mastodonFavicons,
})
