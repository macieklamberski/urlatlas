import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A site runs on its own domain and is known only by its marker, so its feeds are built here but
// not claimed. The feed is the view's own URL with the feed format in its query: the base holds
// the folder of the view's path, the page its last segment when the path does not end in a slash,
// and the query the routing pairs a view without search-engine friendly URLs passes to name it, as
// `index.php?option=com_content&view=category&id=8`.
const feeds = feedRows([
  {
    key: 'view',
    main: '{scheme}://{host}{/base*}/{page}?format=feed&type=rss{&option,view,layout,id,catid,Itemid,lang}',
    format: 'rss',
  },
  {
    key: 'view',
    main: '{scheme}://{host}{/base*}/?format=feed&type=rss{&option,view,layout,id,catid,Itemid,lang}',
    format: 'rss',
  },
  {
    key: 'view',
    main: '{scheme}://{host}{/base*}/{page}?format=feed&type=atom{&option,view,layout,id,catid,Itemid,lang}',
    format: 'atom',
  },
  {
    key: 'view',
    main: '{scheme}://{host}{/base*}/?format=feed&type=atom{&option,view,layout,id,catid,Itemid,lang}',
    format: 'atom',
  },
])

// A view names its component in `option`, and only then do the routing pairs name the view.
const pages = pageRows([
  {
    key: 'view',
    main: '{scheme}://{host}{/base*}/{page}?option={option}{&view,layout,id,catid,Itemid,lang}',
  },
  {
    key: 'view',
    main: '{scheme}://{host}{/base*}/?option={option}{&view,layout,id,catid,Itemid,lang}',
  },
  { key: 'view', main: '{scheme}://{host}{/base*}/{page}' },
  { key: 'view', main: '{scheme}://{host}{/base*}/' },
])

export const joomlaFeeds = defineFeedUrls('joomla', feeds)

export const joomlaPages = definePageUrls(pages)

export const joomla = definePlatform({
  feeds: joomlaFeeds,
  pages: joomlaPages,
})
