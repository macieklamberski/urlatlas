import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['gravatar.com', 'www.gravatar.com', 'secure.gravatar.com'] }

const feeds = feedRows([])

const pages = pageRows([])

// `default=404` answers 404 for an address with no Gravatar, where the default is a generic image.
// An avatar rated above G shows only when the URL names its rating.
const favicons = faviconRows([
  {
    key: 'icon',
    main: 'https://secure.gravatar.com/avatar/{hash}?size=500&default=404{&rating}',
    aliases: [
      'https://secure.gravatar.com/avatar/{hash}{?s,size,d,default,rating}',
      'https://gravatar.com/avatar/{hash}{?s,size,d,default,rating}',
    ],
  },
])

export const gravatarFeeds = defineFeedUrls('gravatar', feeds)

export const gravatarPages = definePageUrls(pages, { hosts })

export const gravatarFavicons = defineFaviconUrls('gravatar', favicons)

export const gravatar = definePlatform({
  hosts,
  feeds: gravatarFeeds,
  pages: gravatarPages,
  favicons: gravatarFavicons,
})
