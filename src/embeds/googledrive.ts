import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// `docs.google.com` serves the same file frame on the same routes, the spelling Drive wrote before
// it moved to its own host.
const hosts = { exact: ['drive.google.com', 'docs.google.com'] }

// An account index, `/u/{account}/`, only picks the sign-in and serves the same file.
const checks = { account: digitsRegex }

// The resource key a file shared by link before 2021 opens only with.
const fileQuery = '{?resourcekey}'

// `/file/d/{id}/preview` frames the file. Its page, `/view`, and `/edit` refuse framing with
// `x-frame-options: SAMEORIGIN`, and a bare `/file/d/{id}`, with or without its slash, redirects
// to `/edit`. A Workspace prefix, `/a/{workspace}/`, only picks the sign-in and serves the same
// file. The route words answer 404 in capitals and behind a trailing slash. `/open?id={id}`
// answers 307 to the file's page on either host.
const embeds = embedRows([
  {
    key: 'file',
    main: `https://drive.google.com/file/d/{id}/preview${fileQuery}`,
    aliases: [
      `{scheme}://{host}/file/d/{id}/preview${fileQuery}`,
      `{scheme}://{host}/file/d/{id}/view${fileQuery}`,
      `{scheme}://{host}/file/d/{id}/edit${fileQuery}`,
      `{scheme}://{host}/file/d/{id}${fileQuery}`,
      `{scheme}://{host}/file/d/{id}/${fileQuery}`,
      `{scheme}://{host}/a/{workspace}/file/d/{id}/preview${fileQuery}`,
      `{scheme}://{host}/a/{workspace}/file/d/{id}/view${fileQuery}`,
      `{scheme}://{host}/a/{workspace}/file/d/{id}/edit${fileQuery}`,
      `{scheme}://{host}/a/{workspace}/file/d/{id}${fileQuery}`,
      `{scheme}://{host}/a/{workspace}/file/d/{id}/${fileQuery}`,
      `{scheme}://{host}/file/u/{account}/d/{id}/preview${fileQuery}`,
      `{scheme}://{host}/file/u/{account}/d/{id}/view${fileQuery}`,
      `{scheme}://{host}/file/u/{account}/d/{id}/edit${fileQuery}`,
      '{scheme}://{host}/open?id={id}{&resourcekey}',
    ],
    page: 'https://drive.google.com/file/d/{id}/view',
  },
])

// A frame keeps no parameter its rows do not name.
const embedOptions = {
  hosts,
  checks,
  isQueryKept: false,
  isFragmentKept: false,
}

export const googledrive = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
