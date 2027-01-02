import { defineFeedUrls, withFeedBuildHooks } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/ozbargain.js'

// A store is named by its domain, and a marketplace has a feed for each of its sellers too.
const feeds = feedRows([
  { key: 'front-page', main: '{scheme}://{host}/feed' },
  { key: 'deals', main: '{scheme}://{host}/deals/feed' },
  { key: 'popular-deals', main: '{scheme}://{host}/deals/popular/feed' },
  { key: 'freebies', main: '{scheme}://{host}/freebies/feed' },
  { key: 'store', main: '{scheme}://{host}/deals/{store}/feed' },
  { key: 'seller', main: '{scheme}://{host}/deals/{store}/{seller}/feed' },
  { key: 'competitions', main: '{scheme}://{host}/competition/feed' },
  { key: 'competition-group', main: '{scheme}://{host}/competition/{group}/feed' },
  { key: 'tag', main: '{scheme}://{host}/tag/{tag}/feed' },
  { key: 'brand', main: '{scheme}://{host}/brand/{brand}/feed' },
  { key: 'product', main: '{scheme}://{host}/product/{product}/feed' },
  { key: 'category', main: '{scheme}://{host}/cat/{category}/feed' },
  { key: 'location', main: '{scheme}://{host}/location/{location}/feed' },
])

// The bare host of each site redirects to the `www` one.
const writeWww = (url: string): string => {
  return url
    .replace('://ozbargain.', '://www.ozbargain.')
    .replace('://cheapies.', '://www.cheapies.')
}

export const ozbargain = withFeedBuildHooks(
  defineFeedUrls('ozbargain', feeds, {
    hosts,
    defaults: { host: 'www.ozbargain.com.au' },
    lenient: { trailingSlash: true },
    isQueryKept: false,
  }),
  { url: writeWww },
)
