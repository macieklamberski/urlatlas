import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// A public lesson is framed on `/embed/media/{mediaId}`, and Edpuzzle's app still routes the older
// `/embed/m/{mediaId}`. An assignment belongs to a class and shows an outside reader an error, so
// it has no row.
const embeds = embedRows([
  {
    key: 'lesson',
    main: 'https://edpuzzle.com/embed/media/{mediaId}',
    aliases: [
      'https://edpuzzle.com/embed/media/{mediaId}{/tail*}',
      'https://edpuzzle.com/embed/m/{mediaId}{/tail*}',
    ],
    page: {
      main: 'https://edpuzzle.com/media/{mediaId}',
      aliases: ['https://edpuzzle.com/media/{mediaId}{/tail*}'],
    },
  },
])

const embedOptions = {
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const edpuzzle = defineEmbedUrls(embeds, embedOptions)
