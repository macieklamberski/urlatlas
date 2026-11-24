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
    main: '{root}/tags/{tag}.rss/{*}',
    aliases: ['{root}/tags/{tag}.atom/{*}', '{root}/tags/{tag}.json/{*}'],
  },
  { key: 'tag', main: '{root}/tags/{tag}/{*}' },
  {
    key: 'profile',
    main: '{root}/users/{username}.rss/{*}',
    aliases: ['{root}/users/{username}.atom/{*}', '{root}/users/{username}.json/{*}'],
  },
  { key: 'profile', main: '{root}/users/{username}/{*}' },
  {
    key: 'replies',
    main: '{root}/@{username}/with_replies/{*}',
    aliases: [
      '{root}/@{username}/with_replies.rss/{*}',
      '{root}/@{username}/with_replies.atom/{*}',
      '{root}/@{username}/with_replies.json/{*}',
    ],
  },
  {
    key: 'media',
    main: '{root}/@{username}/media/{*}',
    aliases: [
      '{root}/@{username}/media.rss/{*}',
      '{root}/@{username}/media.atom/{*}',
      '{root}/@{username}/media.json/{*}',
    ],
  },
  {
    key: 'tagged',
    main: '{root}/@{username}/tagged/{tag}.rss/{*}',
    aliases: [
      '{root}/@{username}/tagged/{tag}.atom/{*}',
      '{root}/@{username}/tagged/{tag}.json/{*}',
    ],
  },
  { key: 'tagged', main: '{root}/@{username}/tagged/{tag}/{*}' },
  {
    key: 'profile',
    main: '{root}/@{username}.rss/{*}',
    aliases: ['{root}/@{username}.atom/{*}', '{root}/@{username}.json/{*}'],
  },
  { key: 'profile', main: '{root}/@{username}/{*}' },
])

export const mastodon = {
  feeds: defineFeedUrls('mastodon', feeds),
  pages: definePageUrls(pages, { isRootAtOrigin: true }),
} satisfies Platform
