import { isString } from 'trousse'
import type { UrlValues } from 'urlmason'
import { defineFeedUrls, withFeedBuildHooks } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'
import { getHostLabel } from '../utils/values.js'

const hosts = { tenant: ['dreamwidth.org'] }

// A journal name carries no dot, so a dotted segment such as robots.txt is a file of the site.
const checks = { username: dotlessRegex }

// A journal the site's own host names in the path serves its feeds from its own host, which the
// build-only rows write from the journal's name.
const feeds = feedRows([
  {
    key: 'posts-tag',
    main: '{scheme}://{journal}.dreamwidth.org/data/rss?tag={tag}',
    format: 'rss',
    isBuildOnly: true,
  },
  { key: 'posts-tag', main: '{scheme}://{host}/data/rss?tag={tag}', format: 'rss' },
  {
    key: 'posts-tag',
    main: '{scheme}://{journal}.dreamwidth.org/data/atom?tag={tag}',
    format: 'atom',
    isBuildOnly: true,
  },
  { key: 'posts-tag', main: '{scheme}://{host}/data/atom?tag={tag}', format: 'atom' },
  {
    key: 'posts',
    main: '{scheme}://{journal}.dreamwidth.org/data/rss',
    format: 'rss',
    isBuildOnly: true,
  },
  { key: 'posts', main: '{scheme}://{host}/data/rss', format: 'rss' },
  {
    key: 'posts',
    main: '{scheme}://{journal}.dreamwidth.org/data/atom',
    format: 'atom',
    isBuildOnly: true,
  },
  { key: 'posts', main: '{scheme}://{host}/data/atom', format: 'atom' },
  {
    key: 'userpics',
    main: '{scheme}://{journal}.dreamwidth.org/data/userpics',
    format: 'atom',
    isBuildOnly: true,
  },
  { key: 'userpics', main: '{scheme}://{host}/data/userpics', format: 'atom' },
])

// The site's own host names a journal in the path, under /users/ or /~. Any other host is a
// journal's. A tag page names its tag after the journal.
const pages = pageRows([
  {
    key: 'journal',
    main: 'https://www.dreamwidth.org/users/{username}/tag/{tag}{/tail*}',
    aliases: ['https://www.dreamwidth.org/~{username}/tag/{tag}{/tail*}'],
  },
  {
    key: 'journal',
    main: 'https://www.dreamwidth.org/users/{username}{/tail*}',
    aliases: ['https://www.dreamwidth.org/~{username}{/tail*}'],
  },
  { key: 'journal', main: '{scheme}://{host}/tag/{tag}{/tail*}' },
  { key: 'journal', main: '{scheme}://{host}{/tail*}' },
])

const table = defineFeedUrls('dreamwidth', feeds, {
  hosts,
  checks,
  lenient: { trailingSlash: true },
})

// A journal's host writes `_` in its name as `-`: `alice_b` gives
// `https://alice-b.dreamwidth.org/data/rss`.
const getJournalValues = (values: UrlValues): UrlValues => {
  if (!isString(values.journal)) {
    return values
  }

  return { ...values, journal: getHostLabel(values.journal) }
}

export const dreamwidthFeeds = withFeedBuildHooks(table, { values: getJournalValues })

export const dreamwidthPages = definePageUrls(pages, { hosts, checks })

export const dreamwidth = definePlatform({
  hosts,
  feeds: dreamwidthFeeds,
  pages: dreamwidthPages,
})
