import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The viewer fetches the document from Microsoft's servers, so it needs a URL with a scheme or a
// protocol-relative one. A path with no host loads nothing.
const documentUrlRegex = /^(?:[a-z][\da-z+.-]*:|\/\/).*$/i

const checks = { src: documentUrlRegex }

// The viewer renders somebody else's document, named whole by `src`. The embed snippet writes
// `embed.aspx` and the share link `view.aspx`, and both render the same document. The viewer
// answers 200 for any document and shows the failure inside the frame.
const embeds = embedRows([
  {
    key: 'document',
    main: 'https://view.officeapps.live.com/op/embed.aspx?src={src}',
    aliases: ['https://view.officeapps.live.com/op/view.aspx?src={src}'],
    carriedUrl: 'src',
  },
])

// The viewer ignores the start slide and the aspect ratio a link names, so an embed keeps no
// parameter its rows do not name, and no fragment.
const embedOptions = {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { textCase: true },
}

export const office = defineEmbedUrls(embeds, embedOptions)
