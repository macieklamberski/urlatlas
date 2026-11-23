import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['note.com', 'note.mu'] }

// A note name carries no dot, so a dotted segment such as robots.txt is a file of the site.
const checks = { username: dotlessRegex }

// note.mu, the old domain, redirects every feed to the same path on note.com.
const feeds = feedRows([
  { key: 'featured', main: 'https://note.com/rss', aliases: ['https://note.mu/rss'] },
  {
    key: 'hashtag',
    main: 'https://note.com/hashtag/{tag}/rss',
    aliases: ['https://note.mu/hashtag/{tag}/rss'],
  },
  {
    key: 'magazine',
    main: 'https://note.com/{username}/m/{magazine}/rss',
    aliases: ['https://note.mu/{username}/m/{magazine}/rss'],
  },
  {
    key: 'blog',
    main: 'https://note.com/{username}/rss',
    aliases: ['https://note.mu/{username}/rss'],
  },
])

// A hashtag page redirects to /tag/{tag}. A note sits under its author, as /{username}/n/{note}.
const pages = pageRows([
  {
    key: 'hashtag',
    main: '{scheme}://{host}/hashtag/{tag}/{*}',
    aliases: ['{scheme}://{host}/tag/{tag}/{*}'],
  },
  { key: 'magazine', main: '{scheme}://{host}/{username}/m/{magazine}/{*}' },
  { key: 'note', main: '{scheme}://{host}/{username}/n/{note}/{*}' },
  { key: 'home', main: '{scheme}://{host}' },
  { key: 'user', main: '{scheme}://{host}/{username}/{*}' },
])

export const note = {
  hosts,
  feeds: defineFeedUrls('note', feeds, { checks }),
  pages: defineUrls(pages, { hosts, checks, isFallThrough: true }),
} satisfies Platform
