import type { UrlValues } from 'urlmason'
import { defineFeedUrls, withFeedBuildHooks } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/aps.js'

// The code of a journal, former codes included. `physics` is the magazine of the society itself.
const journalFeedRegex = /^(?:apsos|pr[a-z]+|rmp)$/

const feeds = feedRows([
  { key: 'all-suggestions', main: '{scheme}://feeds.aps.org/rss/allsuggestions.xml' },
  {
    key: 'suggestions',
    main: '{scheme}://feeds.aps.org/rss/{journal}suggestions.xml',
    aliases: ['{scheme}://feeds.aps.org/rss/recent/{journal}suggestions.xml'],
  },
  { key: 'journal', main: '{scheme}://feeds.aps.org/rss/recent/{journal}.xml' },
  { key: 'accepted', main: '{scheme}://feeds.aps.org/rss/accepted/{journal}.xml' },
  // One section of a journal's table of contents, as `PRL-NuclearPhysics`.
  { key: 'section', main: '{scheme}://feeds.aps.org/rss/tocsec/{section}.xml' },
])

// The two journals whose feeds keep the code they had before they were renamed.
const writeFeedCode = (values: UrlValues): UrlValues => {
  switch (values.journal) {
    case 'prab':
      return { ...values, journal: 'prstab' }
    case 'prper':
      return { ...values, journal: 'prstper' }
    default:
      return values
  }
}

export const aps = withFeedBuildHooks(
  defineFeedUrls('aps', feeds, { hosts, checks: { journal: journalFeedRegex } }),
  { values: writeFeedCode },
)
