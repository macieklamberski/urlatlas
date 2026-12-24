import { isAnyOf } from 'trousse'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex, wordOrHyphenRegex } from '../../utils/urls.js'

export const hosts = { exact: ['bloggang.com', 'www.bloggang.com'], tenant: ['bloggang.com'] }
// The mobile site is no blog: m.bloggang.com/rss redirects to www.bloggang.com/rss/.
const mobileHosts = ['m.bloggang.com']

const isBlogHost = (host: string): boolean => {
  return !isAnyOf(host, mobileHosts)
}

export const isBlogLabel = (username: string): boolean => {
  return isBlogHost(`${username}.bloggang.com`)
}

// A blog name is letters, digits, underscores and hyphens.
export const checks = { host: isBlogHost, username: wordOrHyphenRegex }

// On www a script names the blog in its `id` query: the blog itself, one post or one diary entry.
const pages = urlRows([
  { key: 'blog', main: '{scheme}://www.bloggang.com/mainblog.php?id={username}' },
  {
    key: 'post',
    main: '{scheme}://www.bloggang.com/viewblog.php?id={username}&date={date}&group={group}&gblog={post}',
    checks: { date: /^[\d-]+$/, group: digitsRegex, post: digitsRegex },
  },
  { key: 'post', main: '{scheme}://www.bloggang.com/viewblog.php?id={username}' },
  { key: 'diary', main: '{scheme}://www.bloggang.com/viewdiary.php?id={username}' },
  {
    key: 'blog',
    main: '{scheme}://{username}.{domain}{/tail*}',
    checks: { username: isBlogLabel },
  },
])

export const bloggang = definePageUrls(pages, {
  hosts: { tenant: hosts.tenant },
  checks,
  lenient: { textCase: true },
})
