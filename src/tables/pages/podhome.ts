import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { hexOrHyphenRegex } from '../../utils/urls.js'

export const hosts = { exact: ['serve.podhome.fm'] }

// A feed id is a GUID's characters, so `xslsheet`, the stylesheet every feed links under /rss/, is
// no feed.
export const checks = { feedId: hexOrHyphenRegex }

const pages = urlRows([])

export const podhome = definePageUrls(pages, { checks })
