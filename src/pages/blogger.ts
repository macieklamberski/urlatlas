import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { defineTable } from '../utils/tables.js'

export const hosts = { exact: ['www.blogger.com', 'blogger.com', 'beta.blogger.com'] }

const sites = urlRows([
  {
    key: 'site',
    main: 'https://www.blogger.com/{+rest}',
    aliases: ['https://beta.blogger.com/{+rest}'],
  },
  { key: 'site', main: 'https://www.blogger.com', aliases: ['https://beta.blogger.com'] },
])

const pages = urlRows([])

export const bloggerSites = defineTable(sites, { lenient: { hostWww: true } })

export const blogger = definePageUrls(pages)
