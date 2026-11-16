import { definePlatformFeeds } from '../feeds.js'

const hosts = ['laget.se', 'www.laget.se']
const tenantDomains = ['laget.se']

const teamFeeds = definePlatformFeeds([
  { key: 'laget:news', template: 'https://www.laget.se/{team}/Home/NewsRss' },
])

// A club on its own domain is known only by its markers, so its feed is built but not claimed.
const clubFeeds = definePlatformFeeds(
  [{ key: 'laget:news', template: '{scheme}://{host}/Home/NewsRss' }],
  { hosts },
)

export const laget = {
  hosts,
  tenantDomains,
  teamFeeds,
  clubFeeds,
  getFeedHint: teamFeeds.getFeedHint,
}
