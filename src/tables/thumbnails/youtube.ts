import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'

// YouTube serves one poster on every image host it runs, the numbered `i1` to `i9` included, with
// its WebP copy under `vi_webp` and the animated preview under `an_webp`. `hqdefault` exists for
// every video, and `maxresdefault` and `sddefault` only for some.
const imageHosts = { exact: [/^i\d?\.ytimg\.com$/, 'img.youtube.com'] }

const thumbnails = urlRows([
  {
    key: 'video',
    main: '{scheme}://i.ytimg.com/vi/{videoId}/hqdefault.jpg',
    aliases: [
      '{scheme}://{host}/vi/{videoId}/{file}',
      '{scheme}://{host}/vi_webp/{videoId}/{file}',
      '{scheme}://{host}/an_webp/{videoId}/{file}',
    ],
  },
])

export const youtube = defineTable(thumbnails, { hosts: imageHosts })
