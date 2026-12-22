import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { htmlFileRegex, isInstallFolder, phpFileRegex } from '../utils/urls.js'

// Shaarli 0.12 and later print the mount path in the page. An older install routes every page
// through one `index.php`, so the directory of a script is the mount path. The routes of 0.12, as
// `/shaare/{hash}` and the feeds, sit in the mount path and never name a folder.
const pages = urlRows([
  { key: 'site', main: '{scheme}://{host}{/base*}' },
  { key: 'site', main: '{scheme}://{host}{/base*}/shaare/{hash}' },
  { key: 'site', main: '{scheme}://{host}{/base*}/tags/cloud' },
  { key: 'site', main: '{scheme}://{host}{/base*}/tags/list' },
  { key: 'site', main: '{scheme}://{host}{/base*}/picture-wall' },
  { key: 'site', main: '{scheme}://{host}{/base*}/daily' },
  { key: 'site', main: '{scheme}://{host}{/base*}/daily-rss' },
  { key: 'site', main: '{scheme}://{host}{/base*}/feed/rss' },
  { key: 'site', main: '{scheme}://{host}{/base*}/feed/atom' },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/{script}{/tail*}',
    checks: { script: phpFileRegex },
  },
  { key: 'site', main: '{scheme}://{host}{/base*}/{page}', checks: { page: htmlFileRegex } },
])

export const shaarli = definePageUrls(pages, { checks: { base: isInstallFolder } })
