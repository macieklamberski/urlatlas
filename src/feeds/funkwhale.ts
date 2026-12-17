import { defineFeedUrls, withFeedBuildHooks } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'
import { dropMalformedHost } from '../utils/urls.js'

// A pod is self-hosted on any domain, so the table only builds its feed. v2 answers 404 on some
// instances that still serve v1.
const feeds = feedRows([
  { key: 'channel', main: '{scheme}://{host}/api/v1/channels/{channel}/rss' },
  // A remote channel has its feed on its own instance, which the page names by host alone and
  // which serves the feed over https.
  {
    key: 'channel',
    main: '{scheme}://{instance}/api/v1/channels/{channel}/rss',
    isBuildOnly: true,
  },
])

export const funkwhale = withFeedBuildHooks(defineFeedUrls('funkwhale', feeds), {
  values: dropMalformedHost('instance'),
})
