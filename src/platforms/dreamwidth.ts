import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { tenants: ['dreamwidth.org'] }

// A journal name carries no dot, so a dotted segment such as robots.txt is a file of the site.
const checks = { username: dotlessRegex }

const feeds = feedRows([
  { key: 'posts-tag', main: '{scheme}://{host}/data/rss?tag={tag}', format: 'rss' },
  { key: 'posts-tag', main: '{scheme}://{host}/data/atom?tag={tag}', format: 'atom' },
  { key: 'posts', main: '{scheme}://{host}/data/rss', format: 'rss' },
  { key: 'posts', main: '{scheme}://{host}/data/atom', format: 'atom' },
  { key: 'userpics', main: '{scheme}://{host}/data/userpics', format: 'atom' },
])

// The site's own host names a journal in the path, under /users/ or /~. Any other host is a
// journal's. A tag page names its tag after the journal.
const pages = pageRows([
  {
    key: 'journal',
    main: 'https://www.dreamwidth.org/users/{username}/tag/{tag}/{*}',
    aliases: ['https://www.dreamwidth.org/~{username}/tag/{tag}/{*}'],
  },
  {
    key: 'journal',
    main: 'https://www.dreamwidth.org/users/{username}/{*}',
    aliases: ['https://www.dreamwidth.org/~{username}/{*}'],
  },
  { key: 'journal', main: '{scheme}://{host}/tag/{tag}/{*}' },
  { key: 'journal', main: '{scheme}://{host}/{*}' },
])

export const dreamwidth = {
  hosts,
  feeds: defineFeedUrls('dreamwidth', feeds, { hosts, checks }),
  pages: defineUrls(pages, { hosts, checks, isFallThrough: true }),
} satisfies Platform
