import { isAnyOf } from 'trousse'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { wordOrHyphenRegex } from '../utils/urls.js'

const hosts = { exact: ['bloggang.com', 'www.bloggang.com'], tenant: ['bloggang.com'] }
// The mobile site is no blog: m.bloggang.com/rss redirects to www.bloggang.com/rss/.
const mobileHosts = ['m.bloggang.com']

const isBlogHost = (host: string): boolean => {
  return !isAnyOf(host, mobileHosts)
}

const isBlogLabel = (username: string): boolean => {
  return isBlogHost(`${username}.bloggang.com`)
}

// A blog name is letters, digits, underscores and hyphens.
const checks = { host: isBlogHost, username: wordOrHyphenRegex }

// A page on www names the blog in its query, so its feed host is built from the blog name.
const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://{username}.bloggang.com/rss',
    checks: { username: isBlogLabel },
  },
  { key: 'posts', main: '{scheme}://{host}/rss' },
])

// On www a script names the blog in its `id` query: the blog itself, one post or one diary entry.
const pages = pageRows([
  { key: 'blog', main: 'https://www.bloggang.com/mainblog.php?id={username}' },
  { key: 'post', main: 'https://www.bloggang.com/viewblog.php?id={username}' },
  { key: 'diary', main: 'https://www.bloggang.com/viewdiary.php?id={username}' },
  {
    key: 'blog',
    main: '{scheme}://{username}.{domain}{/tail*}',
    checks: { username: isBlogLabel },
  },
])

export const bloggangFeeds = defineFeedUrls('bloggang', feeds, {
  hosts: { tenant: hosts.tenant },
  checks,
  lenient: { trailingSlash: true },
})

export const bloggangPages = definePageUrls(pages, { hosts: { tenant: hosts.tenant }, checks })

export const bloggang = definePlatform({
  hosts,
  feeds: bloggangFeeds,
  pages: bloggangPages,
})
