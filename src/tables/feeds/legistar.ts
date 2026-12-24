import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/legistar.js'

// A feed on a client's custom domain carries nothing that names Legistar, so the table claims a
// feed only on a Legistar host and builds it on any.
const feeds = feedRows([
  { key: 'legislation', main: '{scheme}://{host}/Feed.ashx?M=LD&ID={id}&GUID={guid}' },
  {
    key: 'meeting',
    main: '{scheme}://{host}/Feed.ashx?M=CalendarDetail&ID={id}&GUID={guid}',
  },
])

// Legistar's server reads `&amp;` between parameters as `&`, and a GUID in any case.
export const legistar = defineFeedUrls('legistar', feeds, {
  hosts,
  lenient: { valueCase: ['guid'], ampersandEntity: true },
  checks,
})
