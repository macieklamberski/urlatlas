import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { exact: ['sourceforge.net', 'www.sourceforge.net'] }

// A project page sits under `/projects/{project}` or `/p/{project}`. A files page names its folder
// path, which the folder feed takes whole, a discussion page its forum and thread, and a tool page
// its tool and the page one segment below it. A deeper path, as a code tree, names the tool alone.
const pages = urlRows([
  { key: 'files', main: '{scheme}://{host}/projects/{project}/files/{+path}/' },
  { key: 'project', main: '{scheme}://{host}/projects/{project}{/tail*}' },
  {
    key: 'thread',
    main: '{scheme}://{host}/p/{project}/discussion/{forum}/thread/{thread}{/tail*}',
  },
  { key: 'forum', main: '{scheme}://{host}/p/{project}/discussion/{forum}{/tail*}' },
  { key: 'tool-page', main: '{scheme}://{host}/p/{project}/{tool}/{page}' },
  { key: 'tool', main: '{scheme}://{host}/p/{project}/{tool}{/tail*}' },
  { key: 'project', main: '{scheme}://{host}/p/{project}' },
])

export const sourceforge = definePageUrls(pages, {
  hosts,
  lenient: { trailingSlash: true, textCase: true },
})
