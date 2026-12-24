import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = {
  exact: [
    'douban.com',
    'www.douban.com',
    'book.douban.com',
    'm.douban.com',
    'movie.douban.com',
    'music.douban.com',
  ],
}

export const checks = { subjectId: digitsRegex }

const pages = urlRows([
  { key: 'user', main: '{scheme}://{host}/people/{username}{/tail*}' },
  { key: 'subject', main: '{scheme}://{host}/subject/{subjectId}{/tail*}' },
  { key: 'home', main: '{scheme}://{host}' },
])

export const douban = definePageUrls(pages, { hosts, checks, lenient: { textCase: true } })
