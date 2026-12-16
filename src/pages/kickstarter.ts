import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { exact: ['kickstarter.com', 'www.kickstarter.com'] }

const pages = urlRows([
  { key: 'project', main: 'https://www.kickstarter.com/projects/{creator}/{project}{/tail*}' },
  { key: 'page', main: 'https://www.kickstarter.com/pages/{name}{/tail*}' },
  { key: 'home', main: 'https://www.kickstarter.com{/tail*}' },
])

export const kickstarter = definePageUrls(pages, { lenient: { textCase: true } })
