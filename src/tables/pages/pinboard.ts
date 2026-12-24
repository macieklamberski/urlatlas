import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['pinboard.in', 'www.pinboard.in'] }

// A tag feed repeats `t:{tag}` once per tag, so `tags` holds each segment with its prefix, as
// `['t:js', 't:css']`.
const tagRegex = /^t:[^/]+$/

const isTags = (value: string): boolean => {
  return value.split('/').every((segment) => tagRegex.test(segment))
}

export const checks = { tags: isTags }

// A page answers the same with or without its trailing slash. A user page narrows by tags and a
// source, as the user's feeds do. A site-wide tag page is tags alone, `/recent` is the recent
// list, and every other page reads as the popular list.
const pages = urlRows([
  { key: 'source', main: '{scheme}://pinboard.in/u:{username}{/tags*}/from:{source}' },
  { key: 'source', main: '{scheme}://pinboard.in/u:{username}/from:{source}' },
  { key: 'user-tag', main: '{scheme}://pinboard.in/u:{username}{/tags*}' },
  { key: 'user', main: '{scheme}://pinboard.in/u:{username}{/tail*}' },
  { key: 'tag', main: '{scheme}://pinboard.in{/tags*}' },
  { key: 'recent', main: '{scheme}://pinboard.in/recent' },
  { key: 'popular', main: '{scheme}://pinboard.in{/tail*}' },
])

export const pinboard = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { trailingSlash: true, textCase: true },
})
