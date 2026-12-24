import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'

// The API answers an upload's id with a redirect to its signed file, which expires. Its
// `/video/upload/` route serves an audio upload too.
const audios = urlRows([
  {
    key: 'audio',
    main: '{scheme}://api.substack.com/api/v1/video/upload/{mediaUploadId}/src',
  },
])

const options = {
  isQueryKept: false,
}

export const substack = defineTable(audios, options)
