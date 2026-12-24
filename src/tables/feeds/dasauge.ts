import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/dasauge.js'

// The 2026-10-26 relaunch removed the profile feed: `/-{username}?rss` serves the profile page.
// Its row stays so a stored profile feed is still claimed.
const feeds = feedRows([
  { key: 'jobs', main: '{scheme}://{host}/jobs/feed', format: 'atom' },
  { key: 'workspaces', main: '{scheme}://{host}/workspaces/feed', format: 'atom' },
  { key: 'profile', main: '{scheme}://{host}/-{username}/?rss' },
])

export const dasauge = defineFeedUrls('dasauge', feeds, { hosts })
