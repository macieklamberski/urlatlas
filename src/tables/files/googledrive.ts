import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'
import { digitsRegex } from '../../utils/urls.js'

// `docs.google.com` serves Drive's routes too, and the content host serves the file itself.
const hosts = {
  exact: ['drive.google.com', 'docs.google.com', 'drive.usercontent.google.com'],
}

// An account index, `/u/{account}/`, only picks the sign-in and serves the same file.
const checks = { account: digitsRegex }

// `uc?export=download` answers a virus scan warning page for a file too big to scan, as a 1.4 GB
// zip, and the content host's `confirm=t` serves the file at any size. A file's page, editor and
// frame read as the file, behind a Workspace prefix or an account index too. The resource key opens
// a file shared by link before 2021. Every route answers 403 to a media element's request, so the
// file is a download.
const files = urlRows([
  {
    key: 'file',
    main: '{scheme}://drive.usercontent.google.com/download?id={id}&export=download&confirm=t{&resourcekey}',
    aliases: [
      '{scheme}://{host}/download?id={id}{&resourcekey}',
      '{scheme}://{host}/uc?id={id}{&resourcekey}',
      '{scheme}://{host}/file/d/{id}/view{?resourcekey}',
      '{scheme}://{host}/file/d/{id}/preview{?resourcekey}',
      '{scheme}://{host}/file/d/{id}/edit{?resourcekey}',
      '{scheme}://{host}/file/d/{id}{?resourcekey}',
      '{scheme}://{host}/file/d/{id}/{?resourcekey}',
      '{scheme}://{host}/a/{workspace}/file/d/{id}/view{?resourcekey}',
      '{scheme}://{host}/a/{workspace}/file/d/{id}/preview{?resourcekey}',
      '{scheme}://{host}/a/{workspace}/file/d/{id}/edit{?resourcekey}',
      '{scheme}://{host}/a/{workspace}/file/d/{id}{?resourcekey}',
      '{scheme}://{host}/a/{workspace}/file/d/{id}/{?resourcekey}',
      '{scheme}://{host}/file/u/{account}/d/{id}/view{?resourcekey}',
      '{scheme}://{host}/file/u/{account}/d/{id}/preview{?resourcekey}',
      '{scheme}://{host}/file/u/{account}/d/{id}/edit{?resourcekey}',
      '{scheme}://{host}/file/u/{account}/d/{id}{?resourcekey}',
      '{scheme}://{host}/open?id={id}{&resourcekey}',
    ],
  },
])

const options = {
  hosts,
  checks,
  isQueryKept: false,
  isFragmentKept: false,
}

export const googledrive = defineTable(files, options)
