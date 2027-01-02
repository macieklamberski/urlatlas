import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/gets.js'

// The id alone picks the agency. A firewall answers every feed address without a code with 403, and
// the links on the pages have none, so those build behind `GETS`, the code of the site itself.
const feeds = feedRows([
  {
    key: 'agency',
    main: '{scheme}://www.gets.govt.nz/{agency}/ExternalRSSFeed.htm?clientOrganisationID={organisationId}',
  },
  {
    key: 'agency',
    main: '{scheme}://www.gets.govt.nz/GETS/ExternalRSSFeed.htm?clientOrganisationID={organisationId}',
    aliases: [
      '{scheme}://www.gets.govt.nz/ExternalRSSFeed.htm?clientOrganisationID={organisationId}',
    ],
  },
  {
    key: 'tenders',
    main: '{scheme}://www.gets.govt.nz/GETS/ExternalRSSFeed.htm',
    aliases: [
      '{scheme}://www.gets.govt.nz/ExternalRSSFeed.htm',
      '{scheme}://www.gets.govt.nz/{agency}/ExternalRSSFeed.htm',
    ],
  },
])

export const gets = defineFeedUrls('gets', feeds, { hosts })
