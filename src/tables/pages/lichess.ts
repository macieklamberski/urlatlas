import { isLocale } from 'trousse'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { wordOrHyphenRegex } from '../../utils/urls.js'

export const hosts = { exact: ['lichess.org'] }

export const checks = { language: isLocale }

// Lichess redirects `/blog` and its old `/blog/{id}/{slug}` posts to the blog of the user Lichess.
// A topic page lists posts of every user.
const pages = urlRows([
  {
    key: 'blog',
    main: '{scheme}://lichess.org/@/{username}/blog{/tail*}',
    checks: { username: wordOrHyphenRegex },
  },
  // The profile of a user, whose one feed is the user's blog.
  {
    key: 'blog',
    main: '{scheme}://lichess.org/@/{username}',
    aliases: [
      '{scheme}://lichess.org/@/{username}/blog.atom',
      '{scheme}://lichess.org/@/{username}{/tail*}',
    ],
    checks: { username: wordOrHyphenRegex },
  },
  { key: 'community', main: '{scheme}://lichess.org/blog/community' },
  { key: 'community', main: '{scheme}://lichess.org/{language}/blog/community' },
  { key: 'topic', main: '{scheme}://lichess.org/blog/topic/{topic}{/tail*}' },
  { key: 'officialBlog', main: '{scheme}://lichess.org/blog/{id}/{slug}' },
  { key: 'officialBlog', main: '{scheme}://lichess.org/blog' },
])

export const lichess = definePageUrls(pages, {
  checks,
  lenient: { trailingSlash: true, textCase: true },
})
