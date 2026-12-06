import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// The retired Flash reader, under a style, a version and a viewer file of its own.
const flashReaderUrl = 'https://static.issuu.com/webembed/viewers/{style}/{version}/{viewer}'

// Issuu's oEmbed writes the reader as `embed.html?u={publisher}&d={document}`, and `p` opens it
// on a page. The reader also takes a config id pair in its fragment, which the snippet of an
// older widget wrote. `anonymous-embed.html` answers 403 for every document. The document's page
// names the same document, with a page number behind it, and a story under it names the
// document. The retired Flash reader named a document by `username` and `docName`, or by
// `documentUsername` and `documentName` in an older snippet, and its page as `pageNumber`.
const embeds = embedRows([
  {
    key: 'document',
    main: 'https://e.issuu.com/embed.html?u={publisher}&d={document}{&p}',
    aliases: [
      'https://e.issuu.com/anonymous-embed.html?u={publisher}&d={document}{&p}',
      'https://issuu.com/{publisher}/docs/{document}/s/{story}',
      'https://issuu.com/{publisher}/docs/{document}/{p}',
      `${flashReaderUrl}?username={publisher}&docName={document}&pageNumber={p}`,
      `${flashReaderUrl}?username={publisher}&docName={document}`,
      `${flashReaderUrl}?documentUsername={publisher}&documentName={document}&pageNumber={p}`,
      `${flashReaderUrl}?documentUsername={publisher}&documentName={document}`,
    ],
    page: 'https://issuu.com/{publisher}/docs/{document}',
  },
  {
    key: 'config',
    main: 'https://e.issuu.com/embed.html{#configId}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const issuu = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
