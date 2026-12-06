import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// A heading id, which `#heading=` and the bare fragment both carry.
const headingRegex = /^h\.\w+$/

const checks = { heading: headingRegex }

// A doc published to the web is framed on `/pub` by its publish token under `/d/e/`, or by its
// Drive id, and `embedded` drops the published-by header and footer. The retired
// `/document/pub?id=` answers 301 to the Drive id's `/pub`. A doc shared by link is framed on
// `/preview` by its Drive id, and its editor and the bare doc path name the same doc. `tab` picks
// the tab that shows. A Workspace prefix, `/a/{domain}/`, and an account prefix, `/u/{n}/`, only
// pick the sign-in. The server matches route words in lowercase only and answers 404 from a
// trailing slash on `/preview`.
const embeds = embedRows([
  {
    key: 'published',
    main: 'https://docs.google.com/document/d/e/{token}/pub{?embedded}#{heading}',
    aliases: [
      'https://docs.google.com/document/d/e/{token}/pub{?embedded}#heading={heading}',
      'https://docs.google.com/a/{workspace}/document/d/e/{token}/pub{?embedded}#heading={heading}',
    ],
    page: 'https://docs.google.com/document/d/e/{token}/pub',
  },
  {
    key: 'published',
    main: 'https://docs.google.com/document/d/{docId}/pub{?embedded}#{heading}',
    aliases: [
      'https://docs.google.com/document/d/{docId}/pub{?embedded}#heading={heading}',
      'https://docs.google.com/a/{workspace}/document/d/{docId}/pub{?embedded}#heading={heading}',
    ],
    page: 'https://docs.google.com/document/d/{docId}/pub',
  },
  {
    key: 'published',
    main: 'https://docs.google.com/document/d/e/{token}/pub{?embedded}',
    aliases: [
      'https://docs.google.com/a/{workspace}/document/d/e/{token}/pub{?embedded}',
      'https://docs.google.com/document/u/{account}/d/e/{token}/pub{?embedded}',
    ],
    page: 'https://docs.google.com/document/d/e/{token}/pub',
  },
  {
    key: 'published',
    main: 'https://docs.google.com/document/d/{docId}/pub{?embedded}',
    aliases: [
      'https://docs.google.com/a/{workspace}/document/d/{docId}/pub{?embedded}',
      'https://docs.google.com/document/u/{account}/d/{docId}/pub{?embedded}',
      'https://docs.google.com/document/pub?id={docId}{&embedded}',
    ],
    page: 'https://docs.google.com/document/d/{docId}/pub',
  },
  {
    key: 'document',
    main: 'https://docs.google.com/document/d/{docId}/preview{?tab}',
    aliases: [
      'https://docs.google.com/document/d/{docId}/edit{?tab}',
      'https://docs.google.com/document/d/{docId}/{?tab}',
      'https://docs.google.com/document/d/{docId}{?tab}',
      'https://docs.google.com/a/{workspace}/document/d/{docId}/preview{?tab}',
      'https://docs.google.com/a/{workspace}/document/d/{docId}/edit{?tab}',
      'https://docs.google.com/a/{workspace}/document/d/{docId}/{?tab}',
      'https://docs.google.com/a/{workspace}/document/d/{docId}{?tab}',
      'https://docs.google.com/document/u/{account}/d/{docId}/preview{?tab}',
      'https://docs.google.com/document/u/{account}/d/{docId}/edit{?tab}',
      'https://docs.google.com/document/u/{account}/d/{docId}/{?tab}',
      'https://docs.google.com/document/u/{account}/d/{docId}{?tab}',
    ],
    page: 'https://docs.google.com/document/d/{docId}/edit',
  },
])

// An embed keeps no parameter its rows do not name. A fragment names a heading or a bookmark the
// doc opens at. A published doc scrolls to a heading named `#h.{id}`, framed too, and stays at the
// top on the editor's `#heading=h.{id}`.
const embedOptions = {
  checks,
  isQueryKept: false,
}

export const googledocs = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
