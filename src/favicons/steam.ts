import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'

// The API gives the hash of an app's icon, which fills the icon row.
const favicons = faviconRows([
  {
    key: 'api',
    main: '{scheme}://api.steampowered.com/ICommunityService/GetApps/v1/?appids[0]={appId}',
    isBuildOnly: true,
    pointers: ['/response/apps/0/icon'],
    value: 'icon',
  },
  {
    key: 'icon',
    main: '{scheme}://shared.fastly.steamstatic.com/community_assets/images/apps/{appId}/{icon}.jpg',
  },
])

/** @deprecated Use the `steam` table of `urlatlas/icons`. */
export const steam = defineFaviconUrls('steam', favicons)
