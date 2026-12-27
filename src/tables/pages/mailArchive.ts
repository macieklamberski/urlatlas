import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['mail-archive.com', 'www.mail-archive.com'] }

// A list is archived under its posting address, which holds an `@`, written so or as `%40`.
const listRegex = /^.*(?:@|%40)[\s\S]*$/i

export const checks = { list: listRegex }

const pages = urlRows([{ key: 'list', main: '{scheme}://{host}/{list}{/tail*}' }])

export const mailArchive = definePageUrls(pages, { hosts, checks })
