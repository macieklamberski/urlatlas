import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['gist.github.com'] }

// A GitHub name carries no dot, so a dotted segment such as robots.txt is a file of the site.
const checks = { username: dotlessRegex }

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
  { key: 'user', main: '{scheme}://{host}/{username}{/tail*}' },
])

const favicons = faviconRows([{ key: 'icon', main: 'https://github.com/{username}.png' }])

export const githubGistFeeds = defineFeedUrls('github-gist', feeds, { checks })

export const githubGistPages = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { trailingSlash: true },
})

export const githubGistFavicons = defineFaviconUrls('github-gist', favicons)

export const githubGist = definePlatform({
  hosts,
  feeds: githubGistFeeds,
  pages: githubGistPages,
  favicons: githubGistFavicons,
})
