import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['kickstarter.com', 'www.kickstarter.com'] }

const pages = urlRows([
  { key: 'project', main: '{scheme}://www.kickstarter.com/projects/{creator}/{project}{/tail*}' },
  {
    key: 'page',
    main: '{scheme}://www.kickstarter.com/pages/{name}{/tail*}',
    aliases: ['{scheme}://www.kickstarter.com/pages/{name}.atom'],
  },
  { key: 'home', main: '{scheme}://www.kickstarter.com{/tail*}' },
])

export const kickstarter = definePageUrls(pages, { lenient: { textCase: true } })
