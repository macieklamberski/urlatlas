import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { exact: ['tildes.net', 'www.tildes.net'] }

// A group's topics and the topics of every group each narrow to a tag by the `tag` query.
const pages = urlRows([
  { key: 'group', main: 'https://tildes.net/~{group}{/tail*}?tag={tag}' },
  { key: 'group', main: 'https://tildes.net/~{group}{/tail*}' },
  { key: 'home', main: 'https://tildes.net{/tail*}?tag={tag}' },
  { key: 'home', main: 'https://tildes.net{/tail*}' },
])

export const tildes = definePageUrls(pages, { lenient: { textCase: true } })
