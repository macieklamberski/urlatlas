import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['gist.github.com'] }

// A gist page is read on the host as listed, never with `www` in front of it.
const isListedHost = (value: string): boolean => {
  return hosts.exact.includes(value)
}

// A GitHub name carries no dot, so a dotted segment such as robots.txt is a file of the site.
const checks = { username: dotlessRegex, host: isListedHost }

// GitHub serves `/{username}/forks.atom` as the user's own gists, and the forked gists only at
// `/{username}/forked.atom`.
const feeds = feedRows([
  { key: 'discover', main: 'https://gist.github.com/discover.atom' },
  { key: 'starred', main: 'https://gist.github.com/{username}/starred.atom' },
  { key: 'forks', main: 'https://gist.github.com/{username}/forked.atom' },
  {
    key: 'gists',
    main: 'https://gist.github.com/{username}.atom',
    aliases: ['https://gist.github.com/{username}/forks.atom'],
  },
])

// A gist page and the /public and /secret listings are pages of their user, as is the user's feed.
const pages = pageRows([
  {
    key: 'discover',
    main: '{scheme}://{host}/discover',
    aliases: ['{scheme}://{host}/discover.atom'],
  },
  { key: 'starred', main: '{scheme}://{host}/{username}/starred' },
  {
    key: 'forks',
    main: '{scheme}://{host}/{username}/forks',
    aliases: ['{scheme}://{host}/{username}/forked'],
  },
  { key: 'user', main: '{scheme}://{host}/{username}.atom' },
  { key: 'user', main: '{scheme}://{host}/{username}/{*}' },
])

export const githubGist = {
  hosts,
  feeds: defineFeedUrls('github-gist', feeds, { checks }),
  pages: defineUrls(pages, { hosts, checks, isFallThrough: true }),
} satisfies Platform
