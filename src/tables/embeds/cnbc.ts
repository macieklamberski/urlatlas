import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The player answers 200 for any player name and 404 without `playertype=synd`, and
// `cnbc_global` is the name CNBC's share snippet writes. Another account answers 404, so the
// account stays as written. A trailing slash serves the same player.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://player.cnbc.com/p/{account}/cnbc_global?playertype=synd&byGuid={id}',
    aliases: ['https://player.cnbc.com/p/{account}/{player}?byGuid={id}'],
  },
])

const embedOptions = {
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const cnbc = defineEmbedUrls(embeds, embedOptions)
