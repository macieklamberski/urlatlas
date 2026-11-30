import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// An install runs on its own domain and is known only by its marker, so its feeds are built here
// but not claimed. A feed is the blog's feed link with another skin: the base holds the folder of
// the link, the script its file when the link names one, and the query the pairs that name the
// blog, as `blog=2`.
const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://{host}{/base*}/{script}?tempskin=_rss2{&query*}',
    format: 'rss',
  },
  { key: 'posts', main: '{scheme}://{host}{/base*}/?tempskin=_rss2{&query*}', format: 'rss' },
  {
    key: 'posts',
    main: '{scheme}://{host}{/base*}/{script}?tempskin=_atom{&query*}',
    format: 'atom',
  },
  { key: 'posts', main: '{scheme}://{host}{/base*}/?tempskin=_atom{&query*}', format: 'atom' },
  {
    key: 'comments',
    main: '{scheme}://{host}{/base*}/{script}?tempskin=_rss2&disp=comments{&query*}',
    format: 'rss',
  },
  {
    key: 'comments',
    main: '{scheme}://{host}{/base*}/?tempskin=_rss2&disp=comments{&query*}',
    format: 'rss',
  },
  {
    key: 'comments',
    main: '{scheme}://{host}{/base*}/{script}?tempskin=_atom&disp=comments{&query*}',
    format: 'atom',
  },
  {
    key: 'comments',
    main: '{scheme}://{host}{/base*}/?tempskin=_atom&disp=comments{&query*}',
    format: 'atom',
  },
])

const pages = pageRows([])

export const b2evolution = {
  feeds: defineFeedUrls('b2evolution', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
