import { urlRows } from '../utils/rows.js'
import { defineTable } from '../utils/tables.js'

// The apex redirects to `www` with the path kept.
const hosts = { exact: ['www.dailymotion.com', 'dailymotion.com'] }

// A playlist has no thumbnail: `/thumbnail/playlist/{id}` answers 404. A size before `video`, as
// `/thumbnail/160x120/video/{id}`, serves the same still at that size.
const thumbnails = urlRows([
  {
    key: 'video',
    main: '{scheme}://www.dailymotion.com/thumbnail/video/{id}',
    aliases: [
      '{scheme}://{host}/thumbnail/video/{id}',
      '{scheme}://{host}/thumbnail/{size}/video/{id}',
    ],
  },
])

export const dailymotion = defineTable(thumbnails, { hosts })
