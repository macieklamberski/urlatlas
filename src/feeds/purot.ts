import { hosts } from '../pages/purot.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// The wiki's changes come first, so its feeds are not read as the feeds of a page named all.
const feeds = feedRows([
  { key: 'recent-changes', main: '{scheme}://{host}/changes/all?mode=rss' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'recent-page-changes', main: '{scheme}://{host}/changes/all?mode=rss&messages=0' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'recent-discussions', main: '{scheme}://{host}/changes/all?mode=rss&pages=0' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'page-changes', main: '{scheme}://{host}/changes/{page}?mode=rss&messages=0' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'page-discussions', main: '{scheme}://{host}/changes/{page}?mode=rss&pages=0' },
  { key: 'page-activity', main: '{scheme}://{host}/changes/{page}?mode=rss' },
  // A real user's profile feeds hold that user's own changes. Only a missing user's feeds list
  // every user's profile changes.
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'user-changes',
    main: '{scheme}://{host}/changes/profile/{user}?mode=rss&messages=0',
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'user-discussions',
    main: '{scheme}://{host}/changes/profile/{user}?mode=rss&pages=0',
  },
  { key: 'user-activity', main: '{scheme}://{host}/changes/profile/{user}?mode=rss' },
])

export const purot = defineFeedUrls('purot', feeds, { hosts })
