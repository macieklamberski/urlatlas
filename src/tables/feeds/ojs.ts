import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// OJS is self-hosted and known only by its page marker, so nothing in a feed URL names it and the
// table only builds, under the journal folder the page names.
const feeds = feedRows([
  {
    key: 'articles',
    main: '{scheme}://{host}{/base*}/gateway/plugin/WebFeedGatewayPlugin/atom',
    format: 'atom',
  },
  {
    key: 'articles',
    main: '{scheme}://{host}{/base*}/gateway/plugin/WebFeedGatewayPlugin/rss',
    format: 'rdf',
  },
  {
    key: 'articles',
    main: '{scheme}://{host}{/base*}/gateway/plugin/WebFeedGatewayPlugin/rss2',
    format: 'rss',
  },
  {
    key: 'announcements',
    main: '{scheme}://{host}{/base*}/gateway/plugin/AnnouncementFeedGatewayPlugin/atom',
    format: 'atom',
  },
  {
    key: 'announcements',
    main: '{scheme}://{host}{/base*}/gateway/plugin/AnnouncementFeedGatewayPlugin/rss',
    format: 'rdf',
  },
  {
    key: 'announcements',
    main: '{scheme}://{host}{/base*}/gateway/plugin/AnnouncementFeedGatewayPlugin/rss2',
    format: 'rss',
  },
])

export const ojs = defineFeedUrls('ojs', feeds)
