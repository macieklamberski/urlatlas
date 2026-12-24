import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts, showChecks } from '../pages/podcloud.js'

const feeds = feedRows([
  {
    key: 'podcast',
    main: '{scheme}://{host}/rss',
    aliases: ['{scheme}://{host}/feed'],
    checks: showChecks,
  },
  // A show page on podcloud.fr gives the label, and the row above reads the feed.
  { key: 'podcast', main: '{scheme}://{show}.lepodcast.fr/rss', isBuildOnly: true },
])

export const podcloud = defineFeedUrls('podcloud', feeds, {
  hosts: { tenant: hosts.tenant },
  lenient: { trailingSlash: true },
})
