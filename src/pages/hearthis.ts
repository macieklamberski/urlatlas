import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { exact: ['hearthis.at', 'www.hearthis.at'] }

// The feed of new tracks follows the whole site, and a set's feed names the set by an id its
// `/set/{setId}` page redirects from.
const pages = urlRows([
  {
    key: 'home',
    main: '{scheme}://hearthis.at',
    aliases: ['{scheme}://hearthis.at/new_tracks.rss', '{scheme}://hearthis.at/new_tracks.rss/'],
  },
  {
    key: 'set',
    main: '{scheme}://hearthis.at/set/{setId}{/tail*}',
    aliases: [
      '{scheme}://hearthis.at/set/{setId}/podcast/',
      '{scheme}://hearthis.at/set/{setId}/podcast/{spelling}/',
    ],
    lenient: { trailingSlash: true },
  },
  {
    key: 'profile',
    main: '{scheme}://hearthis.at/{username}{/tail*}',
    aliases: [
      '{scheme}://hearthis.at/{username}/podcast/',
      '{scheme}://hearthis.at/{username}/podcast.xml',
      '{scheme}://hearthis.at/{username}/rss/',
    ],
    lenient: { trailingSlash: true },
  },
])

export const hearthis = definePageUrls(pages, { feedParams: ['limit'] })
