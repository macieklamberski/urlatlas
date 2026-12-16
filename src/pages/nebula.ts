import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { exact: ['nebula.tv', 'www.nebula.tv'] }

// The root and /videos redirect to /explore, the videos of every channel, which a `category` query
// narrows. Any other first segment names a channel.
const pages = urlRows([
  {
    key: 'explore',
    main: 'https://nebula.tv/explore{/tail*}?category={category}',
    aliases: [
      'https://nebula.tv/videos{/tail*}?category={category}',
      'https://nebula.tv?category={category}',
    ],
  },
  {
    key: 'explore',
    main: 'https://nebula.tv/explore{/tail*}',
    aliases: ['https://nebula.tv/videos{/tail*}', 'https://nebula.tv'],
  },
  { key: 'channel', main: 'https://nebula.tv/{slug}{/tail*}' },
])

export const nebula = definePageUrls(pages, { lenient: { textCase: true } })
