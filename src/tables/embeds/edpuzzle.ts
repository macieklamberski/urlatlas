import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// A public lesson is framed on `/embed/media/{mediaId}`, and Edpuzzle's app still routes the older
// `/embed/m/{mediaId}`. A lesson given to a class is an assignment with an id of its own, framed
// on `/embed/assignments/{assignmentId}/watch`.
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
  {
    key: 'assignment',
    main: 'https://edpuzzle.com/embed/assignments/{assignmentId}/watch',
    aliases: ['https://edpuzzle.com/embed/assignments/{assignmentId}{/tail*}'],
    page: {
      main: 'https://edpuzzle.com/assignments/{assignmentId}/watch',
      aliases: ['https://edpuzzle.com/assignments/{assignmentId}{/tail*}'],
    },
  },
])

const embedOptions = {
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const edpuzzle = defineEmbedUrls(embeds, embedOptions)
