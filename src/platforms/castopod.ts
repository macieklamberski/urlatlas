import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { wordRegex } from '../utils/urls.js'

// An install runs on its own domain, in the folder its stylesheet names, and is known only by its
// marker, so its feed is built here but not claimed.
const feeds = feedRows([{ key: 'podcast', main: '{scheme}://{host}{/base*}/@{handle}/feed.xml' }])

// Every page under `/@{handle}` belongs to that podcast, and a remote actor's `@user@domain` has
// no feed here. Core prints the theme colors stylesheet in every page head, in the install's
// folder.
const pages = pageRows([
  {
    key: 'podcast',
    main: '{scheme}://{host}{/base*}/@{handle}{/tail*}',
    checks: { handle: wordRegex },
  },
  { key: 'colors', main: '{scheme}://{host}{/base*}/themes/colors' },
])

export const castopodFeeds = defineFeedUrls('castopod', feeds)

export const castopodPages = definePageUrls(pages)

export const castopod = definePlatform({
  feeds: castopodFeeds,
  pages: castopodPages,
})
