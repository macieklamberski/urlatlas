import { isAnyOf, videoExtensions } from 'trousse'
import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'
import { extensionFileNameRegex } from '../../utils/urls.js'

// Only a video file has a poster: the route serves an image file itself.
const isVideoFileName = (value: string): boolean => {
  const extension = extensionFileNameRegex.exec(value)?.groups?.extension

  return isAnyOf(extension, videoExtensions)
}

// Any MediaWiki serves a video's poster at the width it is asked for, on the file's own wiki.
const thumbnails = urlRows([
  {
    key: 'file',
    main: '{scheme}://{host}/wiki/Special:FilePath/{name}?width=960',
    checks: { name: isVideoFileName },
  },
])

export const wikimedia = defineTable(thumbnails)
