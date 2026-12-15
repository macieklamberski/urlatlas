import { imageExtensions, isAnyOf } from 'trousse'
import { urlRows } from '../utils/rows.js'
import { defineTable } from '../utils/tables.js'
import { extensionFileNameRegex } from '../utils/urls.js'

const isImageFileName = (value: string): boolean => {
  const extension = extensionFileNameRegex.exec(value)?.groups?.extension

  return isAnyOf(extension, imageExtensions)
}

const checks = { name: isImageFileName }

// Any MediaWiki serves a file at its full size on `Special:FilePath`, on the file's own wiki. A
// file page names it under `File:` or a local namespace name, such as `Datei:`.
const images = urlRows([
  {
    key: 'file',
    main: 'https://{host}/wiki/Special:FilePath/{name}',
    aliases: [
      '{scheme}://{host}/wiki/{namespace}:{name}',
      '{scheme}://{host}/w/index.php?title={namespace}:{name}',
    ],
  },
])

// A file page is read on any host.
const options = {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { ampersandEntity: true },
}

export const wikimedia = defineTable(images, options)
