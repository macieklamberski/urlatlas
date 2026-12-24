import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

// The API gives the hash of an app's icon, which fills the image row. The image row comes first,
// since the API row fills from the app id alone. A store page names the same app.
const icons = iconRows([
  {
    key: 'app',
    main: '{scheme}://shared.fastly.steamstatic.com/community_assets/images/apps/{appId}/{icon}.jpg',
    aliases: [
      '{scheme}://shared.akamai.steamstatic.com/community_assets/images/apps/{appId}/{icon}.jpg',
    ],
  },
  {
    key: 'app',
    main: '{scheme}://api.steampowered.com/ICommunityService/GetApps/v1/?appids[0]={appId}',
    isBuildOnly: true,
    pointers: ['/response/apps/0/icon'],
    value: 'icon',
  },
  {
    key: 'storeApp',
    main: '{scheme}://shared.fastly.steamstatic.com/community_assets/images/apps/{appId}/{icon}.jpg',
  },
  {
    key: 'storeApp',
    main: '{scheme}://api.steampowered.com/ICommunityService/GetApps/v1/?appids[0]={appId}',
    isBuildOnly: true,
    pointers: ['/response/apps/0/icon'],
    value: 'icon',
  },
  // The owner's feeds show the owner's image.
  {
    key: 'news',
    main: '{scheme}://shared.fastly.steamstatic.com/community_assets/images/apps/{appId}/{icon}.jpg',
  },
  {
    key: 'news',
    main: '{scheme}://api.steampowered.com/ICommunityService/GetApps/v1/?appids[0]={appId}',
    isBuildOnly: true,
    pointers: ['/response/apps/0/icon'],
    value: 'icon',
  },
])

export const steam = defineIconUrls(icons)
