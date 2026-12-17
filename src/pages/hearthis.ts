import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { exact: ['hearthis.at', 'www.hearthis.at'] }

const pages = urlRows([{ key: 'profile', main: 'https://hearthis.at/{username}{/tail*}' }])

export const hearthis = definePageUrls(pages)
