import { audioExtensions, isAnyOf, videoExtensions } from 'trousse'
import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { extensionFileNameRegex } from '../../utils/urls.js'

// The embed player plays an audio or a video file, and frames an image file as the image.
const mediaExtensions = [...audioExtensions, ...videoExtensions]

// A file name ends in its extension, which tells a file page from any other page of a wiki.
const isMediaFileName = (value: string): boolean => {
  const extension = extensionFileNameRegex.exec(value)?.groups?.extension

  return isAnyOf(extension, mediaExtensions)
}

const checks = { name: isMediaFileName }

// Any MediaWiki frames its player at the file page with `embedplayer=yes`, as Commons' embed dialog
// writes it. Every wiki answers to `File:`, and a local namespace name such as `Datei:` names the
// same file. The player keeps the interface language.
const embeds = embedRows([
  {
    key: 'file',
    main: 'https://{host}/wiki/File:{name}?embedplayer=yes{&uselang}',
    aliases: [
      '{scheme}://{host}/wiki/{namespace}:{name}?embedplayer=true{&uselang}',
      '{scheme}://{host}/wiki/{namespace}:{name}{?uselang}',
      '{scheme}://{host}/w/index.php?title={namespace}:{name}{&uselang}',
    ],
    page: { main: 'https://{host}/wiki/File:{name}' },
  },
])

// A file page is read on any host.
const embedOptions = {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { ampersandEntity: true, textCase: true },
}

export const wikimedia = defineEmbedUrls(embeds, embedOptions)
