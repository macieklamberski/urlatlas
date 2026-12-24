import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'
import { videoIdRegex } from '../pages/dailymotion.js'

// The apex redirects to `www` with the path kept.
const hosts = { exact: ['www.dailymotion.com', 'dailymotion.com'] }

const checks = { id: videoIdRegex }

// A playlist has no thumbnail: `/thumbnail/playlist/{id}` answers 404. A size before `video`, as
// `/thumbnail/160x120/video/{id}`, serves the same still at that size, and without one the still
// is 240 pixels high. An id with a title slug glued on by `_` serves the still of the id.
const thumbnails = urlRows([
  {
    key: 'video',
    main: '{scheme}://www.dailymotion.com/thumbnail/{size}/video/{id}',
    aliases: [
      '{scheme}://{host}/thumbnail/{size}/video/{id}',
      '{scheme}://{host}/thumbnail/{size}/video/{id}_{slug}',
    ],
  },
  {
    key: 'video',
    main: '{scheme}://www.dailymotion.com/thumbnail/video/{id}',
    aliases: [
      '{scheme}://{host}/thumbnail/video/{id}',
      '{scheme}://{host}/thumbnail/video/{id}_{slug}',
    ],
  },
])

export const dailymotion = defineTable(thumbnails, { hosts, checks })
