import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['dev.cmsmadesimple.org'] }

// The file, bug and code pages of a project name it by a number, which no feed takes.
const pages = urlRows([
  {
    key: 'project',
    main: '{scheme}://dev.cmsmadesimple.org/projects/{project}',
    aliases: ['{scheme}://dev.cmsmadesimple.org/projects/{project}.rss'],
  },
  {
    key: 'latest-files',
    main: '{scheme}://dev.cmsmadesimple.org/project/latest_files',
    aliases: ['{scheme}://dev.cmsmadesimple.org/project/latest_files.rss'],
  },
  {
    key: 'latest-projects',
    main: '{scheme}://dev.cmsmadesimple.org/project/latest_registrations',
    aliases: ['{scheme}://dev.cmsmadesimple.org/project/latest_registrations.rss'],
  },
  { key: 'home', main: '{scheme}://dev.cmsmadesimple.org/' },
])

export const cmsMadeSimpleForge = definePageUrls(pages, { lenient: { trailingSlash: true } })
