import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'
import { hosts } from '../pages/gitlab.js'

// A file's page, `/-/blob/`, answers with the file itself on `/-/raw/`, on any GitLab instance.
const files = urlRows([
  {
    key: 'branch',
    main: '{scheme}://{host}{/project*}/-/raw/{branch}{/file*}',
    aliases: [
      '{scheme}://{host}{/project*}/-/raw/{branch}{/file*}',
      '{scheme}://{host}{/project*}/-/blob/{branch}{/file*}',
    ],
  },
])

const options = {
  hosts,
  isQueryKept: false,
  isFragmentKept: false,
}

export const gitlab = defineTable(files, options)
