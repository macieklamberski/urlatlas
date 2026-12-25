import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['sourceforge.net', 'www.sourceforge.net'] }

// A project page sits under `/projects/{project}` or `/p/{project}`. A files page names its folder
// path, which the folder feed takes whole, a discussion page its forum and thread, and a tool page
// its tool and the page one segment below it. A deeper path, as a code tree, names the tool alone.
const pages = urlRows([
  {
    key: 'files',
    main: '{scheme}://{host}/projects/{project}/files/{+path}/',
    aliases: [
      '{scheme}://{host}/projects/{project}/rss?path=/{path}',
      '{scheme}://{host}/projects/{project}/rss?path=/{path}/',
      '{scheme}://{host}/projects/{project}/rss?path=/{path}&limit={limit}',
      '{scheme}://{host}/projects/{project}/rss?path=/{path}/&limit={limit}',
    ],
  },
  {
    key: 'project',
    main: '{scheme}://{host}/projects/{project}{/tail*}',
    aliases: [
      '{scheme}://{host}/projects/{project}/rss',
      '{scheme}://{host}/projects/{project}/rss?path={path}',
      '{scheme}://{host}/projects/{project}/rss?limit={limit}',
      '{scheme}://{host}/projects/{project}/rss?path={path}&limit={limit}',
    ],
  },
  {
    key: 'project',
    main: '{scheme}://{host}/p/{project}',
    aliases: [
      '{scheme}://{host}/p/{project}/feed',
      '{scheme}://{host}/p/{project}/feed.rss',
      '{scheme}://{host}/p/{project}/feed.atom',
    ],
  },
  {
    key: 'tool',
    main: '{scheme}://{host}/p/{project}/{tool}',
    aliases: [
      '{scheme}://{host}/p/{project}/{tool}/feed',
      '{scheme}://{host}/p/{project}/{tool}/feed.rss',
      '{scheme}://{host}/p/{project}/{tool}/feed.atom',
      '{scheme}://{host}/p/{project}/{tool}/feed/',
      '{scheme}://{host}/p/{project}/{tool}/feed.rss/',
      '{scheme}://{host}/p/{project}/{tool}/feed.atom/',
    ],
    lenient: { trailingSlash: false },
  },
  {
    key: 'thread',
    main: '{scheme}://{host}/p/{project}/discussion/{forum}/thread/{thread}{/tail*}',
    aliases: [
      '{scheme}://{host}/p/{project}/discussion/{forum}/thread/{thread}/feed',
      '{scheme}://{host}/p/{project}/discussion/{forum}/thread/{thread}/feed.rss',
      '{scheme}://{host}/p/{project}/discussion/{forum}/thread/{thread}/feed.atom',
    ],
  },
  {
    key: 'forum',
    main: '{scheme}://{host}/p/{project}/discussion/{forum}{/tail*}',
    aliases: [
      '{scheme}://{host}/p/{project}/discussion/{forum}/feed',
      '{scheme}://{host}/p/{project}/discussion/{forum}/feed.rss',
      '{scheme}://{host}/p/{project}/discussion/{forum}/feed.atom',
    ],
  },
  {
    key: 'tool-page',
    main: '{scheme}://{host}/p/{project}/{tool}/{page}',
    aliases: [
      '{scheme}://{host}/p/{project}/{tool}/{page}/feed',
      '{scheme}://{host}/p/{project}/{tool}/{page}/feed.rss',
      '{scheme}://{host}/p/{project}/{tool}/{page}/feed.atom',
    ],
  },
  { key: 'tool', main: '{scheme}://{host}/p/{project}/{tool}{/tail*}' },
  // A user's space holds tools as a project does, as `profile`, `wiki` and `blog`.
  {
    key: 'user',
    main: '{scheme}://{host}/u/{user}',
    aliases: [
      '{scheme}://{host}/u/{user}/feed',
      '{scheme}://{host}/u/{user}/feed.rss',
      '{scheme}://{host}/u/{user}/feed.atom',
    ],
  },
  {
    key: 'user-tool',
    main: '{scheme}://{host}/u/{user}/{tool}',
    aliases: [
      '{scheme}://{host}/u/{user}/{tool}/feed',
      '{scheme}://{host}/u/{user}/{tool}/feed.rss',
      '{scheme}://{host}/u/{user}/{tool}/feed.atom',
    ],
  },
  { key: 'user-tool', main: '{scheme}://{host}/u/{user}/{tool}{/tail*}' },
])

const table = definePageUrls(pages, {
  hosts,
  lenient: { trailingSlash: true, textCase: true },
})

// The folder feed names a nested folder in one query value, which a rewrite does not split into
// the segments of the files page, so its main URL is built from the values.
const getMainUrl: typeof table.getMainUrl = (url, options) => {
  const mainUrl = table.getMainUrl(url, options)
  const match = mainUrl ? undefined : table.readUrl(url, options)

  if (match?.key !== 'files') {
    return mainUrl
  }

  return table.buildUrl('files', match.values)
}

export const sourceforge = { ...table, getMainUrl } as const
