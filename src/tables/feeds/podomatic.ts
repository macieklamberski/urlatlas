import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/podomatic.js'

const feeds = feedRows([
  {
    key: 'show',
    main: '{scheme}://{host}/rss2.xml',
    aliases: ['{scheme}://{host}/archive/rss2.xml'],
  },
  // A directory page names its show by the label of the show's host, which the row above reads.
  { key: 'show', main: '{scheme}://{show}.podomatic.com/rss2.xml', isBuildOnly: true },
])

export const podomatic = defineFeedUrls('podomatic', feeds, { hosts: { tenant: hosts.tenant } })
