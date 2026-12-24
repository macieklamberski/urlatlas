import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { exact: ['buzzsprout.com', 'www.buzzsprout.com'] }

export const checks = { podcastId: digitsRegex }

const pages = urlRows([
  { key: 'podcast', main: '{scheme}://www.buzzsprout.com/{podcastId}{/tail*}' },
])

export const buzzsprout = definePageUrls(pages, { checks })
