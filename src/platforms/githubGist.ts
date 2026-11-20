import { isAnyOf } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['gist.github.com'] }

// A GitHub name carries no dot, so a dotted segment such as robots.txt is a file of the site.
// /discover is the site's page, so /discover/starred.atom names no user.
const isUsername = (value: string): boolean => {
  return dotlessRegex.test(value) && !isAnyOf(value, 'discover')
}

const checks = { username: isUsername }

// GitHub serves `/{username}/forks.atom` as the user's own gists, and the forked gists only at
// `/{username}/forked.atom`.
const feeds = [
  { key: 'discover', main: 'https://gist.github.com/discover.atom' },
  { key: 'starred', main: 'https://gist.github.com/{username}/starred.atom' },
  { key: 'forks', main: 'https://gist.github.com/{username}/forked.atom' },
  {
    key: 'gists',
    main: 'https://gist.github.com/{username}.atom',
    aliases: ['https://gist.github.com/{username}/forks.atom'],
  },
] as const

const pages = [] as const

export const githubGist = {
  hosts,
  feeds: defineFeedUrls('github-gist', feeds, { checks }),
  pages: defineUrls(pages, { checks }),
} satisfies Platform
