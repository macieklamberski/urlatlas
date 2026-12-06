import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// A file name ends in its extension, which tells a file page from any other page of a wiki.
const fileNameRegex = /^[^/:]+\.\w+$/

const checks = { name: fileNameRegex }

// Any MediaWiki frames its player at the file page with `embedplayer=yes`, as Commons' embed dialog
// writes it. Every wiki answers to `File:`, and a local namespace name such as `Datei:` names the
// same file. The player keeps the interface language.
const embeds = embedRows([
  {
    key: 'file',
    main: '{scheme}://{host}/wiki/File:{name}?embedplayer=yes{&uselang}',
    aliases: [
      '{scheme}://{host}/wiki/{namespace}:{name}?embedplayer=true{&uselang}',
      '{scheme}://{host}/wiki/{namespace}:{name}{?uselang}',
      '{scheme}://{host}/w/index.php?title={namespace}:{name}{&uselang}',
    ],
    page: 'https://{host}/wiki/File:{name}',
  },
])

// A file page is read on any host. An embed keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { ampersandEntity: true, textCase: true },
}

export const wikimedia = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
