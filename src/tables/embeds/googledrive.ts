import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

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
// answers 307 to the file's page on either host. `/embeddedfolderview?id={id}` frames a folder's
// listing on either host, and its page, `/drive/folders/{id}`, refuses framing with `SAMEORIGIN`,
// as `/drive/u/{account}/folders/{id}` answers 302 onto it.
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
    page: { main: 'https://drive.google.com/file/d/{id}/view' },
  },
  {
    key: 'folder',
    main: 'https://drive.google.com/embeddedfolderview?id={id}{&resourcekey}',
    aliases: [
      '{scheme}://{host}/embeddedfolderview?id={id}{&resourcekey}',
      `{scheme}://drive.google.com/drive/folders/{id}${fileQuery}`,
      `{scheme}://drive.google.com/drive/u/{account}/folders/{id}${fileQuery}`,
    ],
    page: { main: 'https://drive.google.com/drive/folders/{id}' },
  },
])

const embedOptions = {
  hosts,
  checks,
  isQueryKept: false,
  isFragmentKept: false,
}

export const googledrive = defineEmbedUrls(embeds, embedOptions)
