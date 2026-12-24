import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/huffduffer.js'

// `/new/{format}` and `/popular/{format}` read before `/{username}/{format}`, so the site-wide
// feeds keep their own keys.
const feeds = feedRows([
  { key: 'new', main: '{scheme}://huffduffer.com/new/rss', format: 'rss' },
  { key: 'new', main: '{scheme}://huffduffer.com/new/atom', format: 'atom' },
  { key: 'new', main: '{scheme}://huffduffer.com/new/json', format: 'json' },
  { key: 'popular', main: '{scheme}://huffduffer.com/popular/rss', format: 'rss' },
  { key: 'popular', main: '{scheme}://huffduffer.com/popular/atom', format: 'atom' },
  { key: 'popular', main: '{scheme}://huffduffer.com/popular/json', format: 'json' },
  // Removal candidate: a feed of the reader's own search.
  { key: 'search', main: '{scheme}://huffduffer.com/search/rss?q={query}', format: 'rss' },
  // Removal candidate: a feed of the reader's own search.
  {
    key: 'search',
    main: '{scheme}://huffduffer.com/search/atom?q={query}',
    format: 'atom',
  },
  // Removal candidate: a feed of the reader's own search.
  {
    key: 'search',
    main: '{scheme}://huffduffer.com/search/json?q={query}',
    format: 'json',
  },
  { key: 'huffduffs', main: '{scheme}://huffduffer.com/{username}/rss', format: 'rss' },
  { key: 'huffduffs', main: '{scheme}://huffduffer.com/{username}/atom', format: 'atom' },
  { key: 'huffduffs', main: '{scheme}://huffduffer.com/{username}/json', format: 'json' },
  {
    key: 'related',
    main: '{scheme}://huffduffer.com/{username}/{id}/related/rss',
    format: 'rss',
  },
  {
    key: 'related',
    main: '{scheme}://huffduffer.com/{username}/{id}/related/atom',
    format: 'atom',
  },
  {
    key: 'related',
    main: '{scheme}://huffduffer.com/{username}/{id}/related/json',
    format: 'json',
  },
  {
    key: 'collective',
    main: '{scheme}://huffduffer.com/{username}/collective/rss',
    format: 'rss',
  },
  {
    key: 'collective',
    main: '{scheme}://huffduffer.com/{username}/collective/atom',
    format: 'atom',
  },
  {
    key: 'collective',
    main: '{scheme}://huffduffer.com/{username}/collective/json',
    format: 'json',
  },
])

export const huffduffer = defineFeedUrls('huffduffer', feeds, {
  // `/BlueTyson/rss` and `/bluetyson/rss` serve the same feed.
  lenient: { valueCase: ['username'] },
  checks,
})
