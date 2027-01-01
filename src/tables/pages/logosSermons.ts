import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { exact: ['sermons.logos.com', 'sermons.faithlife.com'] }

export const checks = { channelId: digitsRegex }

// A profile under a name has the id of its channel only on its page.
const pages = urlRows([
  {
    key: 'channel',
    main: '{scheme}://sermons.logos.com/profile/{channelId}',
    aliases: [
      '{scheme}://sermons.faithlife.com/profile/{channelId}',
      '{scheme}://sermons.logos.com/api/channels/{channelId}/feed',
      '{scheme}://sermons.faithlife.com/api/channels/{channelId}/feed',
    ],
  },
  {
    key: 'named-channel',
    main: '{scheme}://sermons.logos.com/profile/{name}',
    aliases: ['{scheme}://sermons.faithlife.com/profile/{name}'],
  },
])

export const logosSermons = definePageUrls(pages, { checks, lenient: { trailingSlash: true } })
