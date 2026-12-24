import { audioExtensions, isAnyOf } from 'trousse'
import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'
import { extensionFileNameRegex } from '../../utils/urls.js'

const isAudioFileName = (value: string): boolean => {
  const extension = extensionFileNameRegex.exec(value)?.groups?.extension

  return isAnyOf(extension, audioExtensions)
}

const checks = { name: isAudioFileName }

// Any MediaWiki serves a file on `Special:FilePath`, on the file's own wiki. A width there serves
// the file type's icon. A file page names it under `File:` or a local namespace name.
const audios = urlRows([
  {
    key: 'file',
    main: '{scheme}://{host}/wiki/Special:FilePath/{name}',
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

export const wikimedia = defineTable(audios, options)
