import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { wordOrHyphenRegex } from '../../utils/urls.js'

export const hosts = { exact: ['lobste.rs'] }

// Tags are letters, digits, underscores, hyphens and plus signs, as c++, joined by commas.
const tagsRegex = /^[\w,+-]+$/
// A top period is a count and a unit, as 1d, 2w, 3m or 1y.
const periodRegex = /^\d+[dwmy]$/i

// A comma joins several tags, as /t/{tag1},{tag2}. Each feed URL reads as the page of what it
// follows, and a page the rows above refuse reads as the home page.
const pages = urlRows([
  {
    key: 'tag',
    main: '{scheme}://{host}/t/{tags}{/tail*}',
    aliases: ['{scheme}://{host}/t/{tags}.rss'],
    checks: { tags: tagsRegex },
  },
  {
    key: 'category',
    main: '{scheme}://{host}/categories/{category}',
    aliases: ['{scheme}://{host}/categories/{category}.rss'],
  },
  {
    key: 'domain',
    main: '{scheme}://{host}/domains/{domain}{/tail*}',
    aliases: ['{scheme}://{host}/domains/{domain}.rss'],
  },
  // An origin is an account on a shared domain, with its slash encoded, as github.com%2Falice.
  {
    key: 'origin',
    main: '{scheme}://{host}/origins/{origin}',
    aliases: [
      '{scheme}://{host}/origins/{origin}.rss',
      '{scheme}://{host}/origins/{origin}/page/{pageNumber}',
    ],
  },
  {
    key: 'user',
    main: '{scheme}://{host}/~{username}{/tail*}',
    aliases: ['{scheme}://{host}/~{username}/stories.rss'],
    checks: { username: wordOrHyphenRegex },
  },
  {
    key: 'top',
    main: '{scheme}://{host}/top/{period}',
    aliases: [
      '{scheme}://{host}/top/{period}.rss',
      '{scheme}://{host}/top/{period}/rss',
      '{scheme}://{host}/top/{period}/page/{pageNumber}',
    ],
    checks: { period: periodRegex },
  },
  {
    key: 'top',
    main: '{scheme}://{host}/top',
    aliases: ['{scheme}://{host}/top/rss', '{scheme}://{host}/top.rss'],
  },
  {
    key: 'newest',
    main: '{scheme}://{host}/newest',
    aliases: ['{scheme}://{host}/newest.rss'],
  },
  {
    key: 'comments',
    main: '{scheme}://{host}/comments',
    aliases: ['{scheme}://{host}/comments.rss'],
  },
  { key: 'home', main: '{scheme}://{host}{/tail*}' },
])

export const lobsters = definePageUrls(pages, {
  hosts,
  lenient: { trailingSlash: true, textCase: true },
})
