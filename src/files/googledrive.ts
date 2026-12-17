import { urlRows } from '../utils/rows.js'
import { defineTable } from '../utils/tables.js'

// `docs.google.com` serves Drive's routes too, and the content host serves the file itself.
const hosts = {
  exact: ['drive.google.com', 'docs.google.com', 'drive.usercontent.google.com'],
}

// `uc?export=download` answers a virus scan warning page for a file too big to scan, as a 1.4 GB
// zip, and the content host's `confirm=t` serves the file at any size. A file's page and frame read
// as the file. The resource key opens a file shared by link before 2021. Every route answers 403 to
// a media element's request, so the file is a download.
const files = urlRows([
  {
    key: 'file',
    main: '{scheme}://drive.usercontent.google.com/download?id={id}&export=download&confirm=t{&resourcekey}',
    aliases: [
      '{scheme}://{host}/download?id={id}{&resourcekey}',
      '{scheme}://{host}/uc?id={id}{&resourcekey}',
      '{scheme}://{host}/file/d/{id}/view{?resourcekey}',
      '{scheme}://{host}/file/d/{id}/preview{?resourcekey}',
      '{scheme}://{host}/open?id={id}{&resourcekey}',
    ],
  },
])

const options = {
  hosts,
  isQueryKept: false,
  isFragmentKept: false,
}

export const googledrive = defineTable(files, options)
