import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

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

export const joomla = defineFeedUrls('joomla', feeds)
