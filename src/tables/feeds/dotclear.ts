import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// A language code, as `fr` or `pt-br`.
const languageRegex = /^[a-z]{2}(?:-[a-z]{2})?$/i

const checks = { postId: digitsRegex, language: languageRegex }

// A blog runs on its own domain and is known only by its markup, so its feeds are built here but
// not claimed.
const feeds = feedRows([
  {
    key: 'category',
    main: '{scheme}://{host}{/base*}/feed/category{/category*}/atom',
    format: 'atom',
  },
  {
    key: 'category',
    main: '{scheme}://{host}{/base*}/feed/category{/category*}/rss2',
    format: 'rss',
  },
  {
    key: 'category-comments',
    main: '{scheme}://{host}{/base*}/feed/category{/category*}/atom/comments',
    format: 'atom',
  },
  {
    key: 'category-comments',
    main: '{scheme}://{host}{/base*}/feed/category{/category*}/rss2/comments',
    format: 'rss',
  },
  { key: 'tag', main: '{scheme}://{host}{/base*}/feed/tag/{tag}/atom', format: 'atom' },
  { key: 'tag', main: '{scheme}://{host}{/base*}/feed/tag/{tag}/rss2', format: 'rss' },
  {
    key: 'tag-comments',
    main: '{scheme}://{host}{/base*}/feed/tag/{tag}/atom/comments',
    format: 'atom',
  },
  {
    key: 'tag-comments',
    main: '{scheme}://{host}{/base*}/feed/tag/{tag}/rss2/comments',
    format: 'rss',
  },
  { key: 'series', main: '{scheme}://{host}{/base*}/feed/serie/{series}/atom', format: 'atom' },
  { key: 'series', main: '{scheme}://{host}{/base*}/feed/serie/{series}/rss2', format: 'rss' },
  {
    key: 'series-comments',
    main: '{scheme}://{host}{/base*}/feed/serie/{series}/atom/comments',
    format: 'atom',
  },
  {
    key: 'series-comments',
    main: '{scheme}://{host}{/base*}/feed/serie/{series}/rss2/comments',
    format: 'rss',
  },
  {
    key: 'post-comments',
    main: '{scheme}://{host}{/base*}/feed/atom/comments/{postId}',
    format: 'atom',
  },
  {
    key: 'post-comments',
    main: '{scheme}://{host}{/base*}/feed/rss2/comments/{postId}',
    format: 'rss',
  },
  { key: 'comments', main: '{scheme}://{host}{/base*}/feed/atom/comments', format: 'atom' },
  { key: 'comments', main: '{scheme}://{host}{/base*}/feed/rss2/comments', format: 'rss' },
  { key: 'posts', main: '{scheme}://{host}{/base*}/feed/atom', format: 'atom' },
  { key: 'posts', main: '{scheme}://{host}{/base*}/feed/rss2', format: 'rss' },
  { key: 'language', main: '{scheme}://{host}{/base*}/feed/{language}/atom', format: 'atom' },
  { key: 'language', main: '{scheme}://{host}{/base*}/feed/{language}/rss2', format: 'rss' },
])

export const dotclear = defineFeedUrls('dotclear', feeds, {
  checks,
  lenient: { trailingSlash: true },
})
