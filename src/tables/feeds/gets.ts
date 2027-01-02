import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/gets.js'

// The id alone picks the feed. Pages link the address without the agency's code, which a firewall
// answers with 403, while the one behind a code opens.
const feeds = feedRows([
  {
    key: 'agency',
    main: '{scheme}://www.gets.govt.nz/{agency}/ExternalRSSFeed.htm?clientOrganisationID={organisationId}',
  },
  {
    key: 'agency',
    main: '{scheme}://www.gets.govt.nz/ExternalRSSFeed.htm?clientOrganisationID={organisationId}',
  },
  { key: 'tenders', main: '{scheme}://www.gets.govt.nz/ExternalRSSFeed.htm' },
])

export const gets = defineFeedUrls('gets', feeds, { hosts })
