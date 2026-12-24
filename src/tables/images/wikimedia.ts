import { imageExtensions, isAnyOf, webImageExtensions } from 'trousse'
import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'
import { extensionFileNameRegex } from '../../utils/urls.js'

const getExtension = (value: string): string | undefined => {
  return extensionFileNameRegex.exec(value)?.groups?.extension
}

const isWebImageFileName = (value: string): boolean => {
  return isAnyOf(getExtension(value), webImageExtensions)
}

const isOtherImageFileName = (value: string): boolean => {
  const extension = getExtension(value)

  return isAnyOf(extension, imageExtensions) && !isAnyOf(extension, webImageExtensions)
}

// Any MediaWiki serves a file at its full size on `Special:FilePath`, on the file's own wiki. A
// file page names it under `File:` or a local namespace name, such as `Datei:`. A browser shows no
// TIFF or HEIC, so such a file is written as the 960-pixel JPEG its file page shows.
const images = urlRows([
  {
    key: 'file',
    main: '{scheme}://{host}/wiki/Special:FilePath/{name}',
    aliases: [
      '{scheme}://{host}/wiki/{namespace}:{name}',
      '{scheme}://{host}/w/index.php?title={namespace}:{name}',
    ],
    checks: { name: isWebImageFileName },
  },
  {
    key: 'file',
    main: '{scheme}://{host}/wiki/Special:FilePath/{name}?width=960',
    aliases: [
      '{scheme}://{host}/wiki/Special:FilePath/{name}',
      '{scheme}://{host}/wiki/{namespace}:{name}',
      '{scheme}://{host}/w/index.php?title={namespace}:{name}',
    ],
    checks: { name: isOtherImageFileName },
  },
])

// A file page is read on any host.
const options = {
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { ampersandEntity: true },
}

export const wikimedia = defineTable(images, options)
