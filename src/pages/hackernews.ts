import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { exact: ['news.ycombinator.com'] }

const pages = urlRows([
  {
    key: 'show',
    main: 'https://news.ycombinator.com/show',
    aliases: ['https://news.ycombinator.com/shownew'],
  },
  { key: 'home', main: 'https://news.ycombinator.com{/tail*}' },
])

export const hackernews = definePageUrls(pages, {
  lenient: { textCase: true, trailingSlash: true },
})
