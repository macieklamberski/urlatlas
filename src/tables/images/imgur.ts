import { isAnyOf, webImageExtensions } from 'trousse'
import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'
import { wordRegex } from '../../utils/urls.js'

const checks = {
  id: wordRegex,
  extension: (value: string) => isAnyOf(value, webImageExtensions),
}

// i.imgur.com serves an image in its own format on any image extension.
const images = urlRows([
  {
    key: 'image',
    main: '{scheme}://i.imgur.com/{id}.jpg',
    aliases: ['{scheme}://i.imgur.com/{id}.{extension}'],
  },
])

const options = {
  checks,
  isQueryKept: false,
}

export const imgur = defineTable(images, options)
