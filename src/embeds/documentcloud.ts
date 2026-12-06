import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'
import { digitsRegex, dotlessRegex } from '../utils/urls.js'

// A document is its numeric id and its slug. The slug holds no dot, so a file behind the document's
// page, as `.pdf`, names no document. The viewer's fragment names a page as `p` and its number,
// and a note on it as `a` and its id.
const pageFragmentRegex = /^p\d+$/
const noteFragmentRegex = /^a\d+$/

const checks = {
  documentId: digitsRegex,
  slug: dotlessRegex,
  pageFragment: pageFragmentRegex,
  noteFragment: noteFragmentRegex,
}

// The embed host renders every route as an embed. The old viewer's `.html` path redirects to it,
// and the old snippet's `DV.load` script and the document's page name the same document. A page or
// a note of a document has an embed of its own, and the old host wrote a note as `.html` behind
// the document. The viewer opens on the page its fragment names, `#document/p{n}`, and on the note
// behind it, `/a{n}`. The retired `beta.` host serves the same document.
const embeds = urlRows([
  {
    key: 'document',
    main: 'https://embed.documentcloud.org/documents/{documentId}-{slug}/#document/{pageFragment}/{noteFragment}',
    aliases: [
      'https://www.documentcloud.org/documents/{documentId}-{slug}.html#document/{pageFragment}/{noteFragment}',
      'https://www.documentcloud.org/documents/{documentId}-{slug}#document/{pageFragment}/{noteFragment}',
      'https://beta.documentcloud.org/documents/{documentId}-{slug}#document/{pageFragment}/{noteFragment}',
    ],
  },
  {
    key: 'document',
    main: 'https://embed.documentcloud.org/documents/{documentId}-{slug}/#document/{pageFragment}',
    aliases: [
      'https://www.documentcloud.org/documents/{documentId}-{slug}.html#document/{pageFragment}',
      'https://www.documentcloud.org/documents/{documentId}-{slug}#document/{pageFragment}',
      'https://beta.documentcloud.org/documents/{documentId}-{slug}#document/{pageFragment}',
    ],
  },
  {
    key: 'document',
    main: 'https://embed.documentcloud.org/documents/{documentId}-{slug}/',
    aliases: [
      'https://www.documentcloud.org/documents/{documentId}-{slug}.html',
      'https://www.documentcloud.org/documents/{documentId}-{slug}.js',
      'https://www.documentcloud.org/documents/{documentId}-{slug}',
      'https://beta.documentcloud.org/documents/{documentId}-{slug}',
    ],
  },
  {
    key: 'page',
    main: 'https://embed.documentcloud.org/documents/{documentId}/pages/{page}/',
  },
  {
    key: 'note',
    main: 'https://embed.documentcloud.org/documents/{documentId}/annotations/{note}/',
    aliases: [
      'https://www.documentcloud.org/documents/{documentId}-{slug}/annotations/{note}.html',
    ],
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { ampersandEntity: true, trailingSlash: true },
}

export const documentcloud = /* @__PURE__ */ defineTable(embeds, embedOptions)
