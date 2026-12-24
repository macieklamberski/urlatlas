import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['bsky.app', 'deer.social', 'main.bsky.dev'] }

const pages = urlRows([{ key: 'profile', main: '{scheme}://{host}/profile/{handle}{/tail*}' }])

export const bluesky = definePageUrls(pages, { hosts, lenient: { textCase: true, hostWww: false } })
