import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { htmlFileRegex, isInstallFolder, phpFileRegex } from '../../utils/urls.js'

// Shaarli 0.12 and later print the mount path in the page. An older install routes every page
// through one `index.php`, so the directory of a script is the mount path. The routes of 0.12, as
// `/shaare/{hash}` and the feeds, sit in the mount path and never name a folder.
// A search names its tags or its text in the query, and a link's own page is its short hash alone,
// as `?AbC12_`.
const shortHashRegex = /^[\w@-]{6}$/

const pages = urlRows([
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}?searchtags={searchtags}',
    aliases: [
      '{scheme}://{host}{/base*}/feed/rss?searchtags={searchtags}',
      '{scheme}://{host}{/base*}/feed/atom?searchtags={searchtags}',
    ],
  },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}?searchterm={searchterm}',
    aliases: [
      '{scheme}://{host}{/base*}/feed/rss?searchterm={searchterm}',
      '{scheme}://{host}{/base*}/feed/atom?searchterm={searchterm}',
    ],
  },
  { key: 'site', main: '{scheme}://{host}{/base*}?{hash}', checks: { hash: shortHashRegex } },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}',
    aliases: ['{scheme}://{host}{/base*}/feed/rss', '{scheme}://{host}{/base*}/feed/atom'],
  },
  { key: 'site', main: '{scheme}://{host}{/base*}/shaare/{hash}' },
  { key: 'site', main: '{scheme}://{host}{/base*}/tags/cloud' },
  { key: 'site', main: '{scheme}://{host}{/base*}/tags/list' },
  { key: 'site', main: '{scheme}://{host}{/base*}/picture-wall' },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/daily',
    aliases: ['{scheme}://{host}{/base*}/daily-rss'],
  },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/{script}{/tail*}',
    checks: { script: phpFileRegex },
  },
  { key: 'site', main: '{scheme}://{host}{/base*}/{page}', checks: { page: htmlFileRegex } },
])

export const shaarli = definePageUrls(pages, { checks: { base: isInstallFolder } })
