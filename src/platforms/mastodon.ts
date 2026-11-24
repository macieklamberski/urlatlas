import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// Mastodon is self-hosted and known only by its page marker, so nothing in a feed URL names it and
// the table only builds.
const feeds = feedRows([
  { key: 'posts', main: '{root}/@{username}.rss' },
  { key: 'replies', main: '{root}/@{username}/with_replies.rss' },
  { key: 'media', main: '{root}/@{username}/media.rss' },
  { key: 'tagged', main: '{root}/@{username}/tagged/{tag}.rss' },
  { key: 'tag', main: '{root}/tags/{tag}.rss' },
])

// Mastodon serves a page's feed at the page path plus `.rss`, the legacy `.atom` or the ActivityPub
// `.json`, so each spelling reads as the page. A remote handle, `@user@host.tld`, holds dots, so
// only these suffixes are cut. `/users/{username}` serves the profile too.
const pages = pageRows([
  {
    key: 'tag',
    main: '{root}/tags/{tag}.rss{/tail*}',
    aliases: ['{root}/tags/{tag}.atom{/tail*}', '{root}/tags/{tag}.json{/tail*}'],
  },
  { key: 'tag', main: '{root}/tags/{tag}{/tail*}' },
  {
    key: 'profile',
    main: '{root}/users/{username}.rss{/tail*}',
    aliases: ['{root}/users/{username}.atom{/tail*}', '{root}/users/{username}.json{/tail*}'],
  },
  { key: 'profile', main: '{root}/users/{username}{/tail*}' },
  {
    key: 'replies',
    main: '{root}/@{username}/with_replies{/tail*}',
    aliases: [
      '{root}/@{username}/with_replies.rss{/tail*}',
      '{root}/@{username}/with_replies.atom{/tail*}',
      '{root}/@{username}/with_replies.json{/tail*}',
    ],
  },
  {
    key: 'media',
    main: '{root}/@{username}/media{/tail*}',
    aliases: [
      '{root}/@{username}/media.rss{/tail*}',
      '{root}/@{username}/media.atom{/tail*}',
      '{root}/@{username}/media.json{/tail*}',
    ],
  },
  {
    key: 'tagged',
    main: '{root}/@{username}/tagged/{tag}.rss{/tail*}',
    aliases: [
      '{root}/@{username}/tagged/{tag}.atom{/tail*}',
      '{root}/@{username}/tagged/{tag}.json{/tail*}',
    ],
  },
  { key: 'tagged', main: '{root}/@{username}/tagged/{tag}{/tail*}' },
  {
    key: 'profile',
    main: '{root}/@{username}.rss{/tail*}',
    aliases: ['{root}/@{username}.atom{/tail*}', '{root}/@{username}.json{/tail*}'],
  },
  { key: 'profile', main: '{root}/@{username}{/tail*}' },
])

export const mastodon = {
  feeds: defineFeedUrls('mastodon', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
