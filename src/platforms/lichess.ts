import { isLocale } from 'trousse'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { wordOrHyphenRegex } from '../utils/urls.js'

const hosts = { exact: ['lichess.org'] }

const checks = { language: isLocale }

const feeds = feedRows([
  {
    key: 'blog',
    main: 'https://lichess.org/@/{username}/blog.atom',
    aliases: ['https://lichess.org/blog.atom'],
  },
  // The official blog is the blog of the user Lichess, built for a page that names no user.
  {
    key: 'blog',
    main: 'https://lichess.org/@/Lichess/blog.atom',
    variant: 'official',
    isBuildOnly: true,
  },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'community', main: 'https://lichess.org/blog/community.atom?lang={language}' },
  { key: 'community', main: 'https://lichess.org/blog/community.atom' },
])

// Lichess redirects `/blog` and its old `/blog/{id}/{slug}` posts to the blog of the user Lichess.
// A topic page lists posts of every user.
const pages = pageRows([
  {
    key: 'blog',
    main: 'https://lichess.org/@/{username}/blog{/tail*}',
    checks: { username: wordOrHyphenRegex },
  },
  { key: 'community', main: 'https://lichess.org/blog/community' },
  { key: 'community', main: 'https://lichess.org/{language}/blog/community' },
  { key: 'topic', main: 'https://lichess.org/blog/topic/{topic}{/tail*}' },
  { key: 'officialBlog', main: 'https://lichess.org/blog/{id}/{slug}' },
  { key: 'officialBlog', main: 'https://lichess.org/blog' },
])

export const lichessFeeds = defineFeedUrls('lichess', feeds, { checks })

export const lichessPages = definePageUrls(pages, { checks, lenient: { trailingSlash: true } })

export const lichess = definePlatform({
  hosts,
  feeds: lichessFeeds,
  pages: lichessPages,
})
