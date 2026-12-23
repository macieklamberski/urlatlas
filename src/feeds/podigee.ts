import { hosts } from '../pages/podigee.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// The aac, opus and vorbis feeds list the mp3 feed's episodes with other enclosures, so each
// encoding is a feed of its own. A show's further feeds live under /feeds/{feed} and can list
// fewer episodes than the main one. No page links either, and a show without an encoding
// answers 302 to /feed/mp3, so they are claimed and never built.
const feeds = feedRows([
  { key: 'podcast', main: '{scheme}://{host}/feed/mp3' },
  { key: 'podcast-encoding', main: '{scheme}://{host}/feed/aac' },
  { key: 'podcast-encoding', main: '{scheme}://{host}/feed/opus' },
  { key: 'podcast-encoding', main: '{scheme}://{host}/feed/vorbis' },
  { key: 'feed', main: '{scheme}://{host}/feeds/{feed}/mp3' },
  { key: 'feed-encoding', main: '{scheme}://{host}/feeds/{feed}/aac' },
  { key: 'feed-encoding', main: '{scheme}://{host}/feeds/{feed}/opus' },
  { key: 'feed-encoding', main: '{scheme}://{host}/feeds/{feed}/vorbis' },
])

// A long feed is served in pages. A private one takes the subscriber's `auth` or `token`.
const queryParamsRegex = /^page$/

export const podigee = defineFeedUrls('podigee', feeds, {
  hosts,
  queryParams: queryParamsRegex,
  lenient: { trailingSlash: true },
})
