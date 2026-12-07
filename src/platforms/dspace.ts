import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { hexOrHyphenRegex } from '../utils/urls.js'

// A repository runs on its own domain and is known only by its marker, so its feeds are built
// here but not claimed.
const feeds = feedRows([
  {
    key: 'collection',
    main: '{scheme}://{host}{/base*}/opensearch/search?format=atom&scope={uuid}&query=*',
    format: 'atom',
  },
  {
    key: 'collection',
    main: '{scheme}://{host}{/base*}/opensearch/search?format=rss&scope={uuid}&query=*',
    format: 'rss',
  },
  {
    key: 'community',
    main: '{scheme}://{host}{/base*}/opensearch/search?format=atom&scope={uuid}&query=*',
    format: 'atom',
  },
  {
    key: 'community',
    main: '{scheme}://{host}{/base*}/opensearch/search?format=rss&scope={uuid}&query=*',
    format: 'rss',
  },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/opensearch/search?format=atom&query=*',
    format: 'atom',
  },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/opensearch/search?format=rss&query=*',
    format: 'rss',
  },
  // A page that names no REST API root has it at the default `/server` under the site root. The
  // rows above read these URLs, under the REST API root.
  {
    key: 'collection',
    main: '{scheme}://{host}{/base*}/server/opensearch/search?format=atom&scope={uuid}&query=*',
    format: 'atom',
    variant: 'server',
    isBuildOnly: true,
  },
  {
    key: 'collection',
    main: '{scheme}://{host}{/base*}/server/opensearch/search?format=rss&scope={uuid}&query=*',
    format: 'rss',
    variant: 'server',
    isBuildOnly: true,
  },
  {
    key: 'community',
    main: '{scheme}://{host}{/base*}/server/opensearch/search?format=atom&scope={uuid}&query=*',
    format: 'atom',
    variant: 'server',
    isBuildOnly: true,
  },
  {
    key: 'community',
    main: '{scheme}://{host}{/base*}/server/opensearch/search?format=rss&scope={uuid}&query=*',
    format: 'rss',
    variant: 'server',
    isBuildOnly: true,
  },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/server/opensearch/search?format=atom&query=*',
    format: 'atom',
    variant: 'server',
    isBuildOnly: true,
  },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/server/opensearch/search?format=rss&query=*',
    format: 'rss',
    variant: 'server',
    isBuildOnly: true,
  },
  // DSpace 6 and older names a collection or community by the prefix and suffix of its handle,
  // and the URL does not tell the two apart. A page may print the path capitalised, as
  // `/Feed/RSS_2.0/Site`, which answers 404 where the lowercase path serves the feed.
  {
    key: 'collection',
    main: '{scheme}://{host}{/base*}/feed/atom_1.0/{prefix}/{suffix}',
    format: 'atom',
    variant: 'legacy',
  },
  {
    key: 'collection',
    main: '{scheme}://{host}{/base*}/feed/rss_2.0/{prefix}/{suffix}',
    format: 'rss',
    variant: 'legacy',
  },
  {
    key: 'collection',
    main: '{scheme}://{host}{/base*}/feed/rss_1.0/{prefix}/{suffix}',
    format: 'rdf',
    variant: 'legacy',
  },
  {
    key: 'community',
    main: '{scheme}://{host}{/base*}/feed/atom_1.0/{prefix}/{suffix}',
    format: 'atom',
    variant: 'legacy',
  },
  {
    key: 'community',
    main: '{scheme}://{host}{/base*}/feed/rss_2.0/{prefix}/{suffix}',
    format: 'rss',
    variant: 'legacy',
  },
  {
    key: 'community',
    main: '{scheme}://{host}{/base*}/feed/rss_1.0/{prefix}/{suffix}',
    format: 'rdf',
    variant: 'legacy',
  },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/feed/atom_1.0/site',
    format: 'atom',
    variant: 'legacy',
  },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/feed/rss_2.0/site',
    format: 'rss',
    variant: 'legacy',
  },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/feed/rss_1.0/site',
    format: 'rdf',
    variant: 'legacy',
  },
])

// The Angular UI names a collection or community by its id, which is hex digits and hyphens.
// Every other page is the site's.
const pages = urlRows([
  // The JSPUI of DSpace 4 to 6 links this stylesheet under its install path from every page.
  { key: 'asset', main: '{scheme}://{host}{/base*}/static/css/bootstrap/dspace-theme.css' },
  {
    key: 'collection',
    main: '{scheme}://{host}{/base*}/collections/{uuid}{/tail*}',
    checks: { uuid: hexOrHyphenRegex },
  },
  {
    key: 'community',
    main: '{scheme}://{host}{/base*}/communities/{uuid}{/tail*}',
    checks: { uuid: hexOrHyphenRegex },
  },
  { key: 'home', main: '{scheme}://{host}{/base*}{/tail*}' },
])

export const dspace = definePlatform({
  feeds: defineFeedUrls('dspace', feeds, { lenient: { textCase: true } }),
  pages: definePageUrls(pages, { lenient: { textCase: true } }),
})
