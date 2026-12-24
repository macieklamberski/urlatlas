import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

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

export const dspace = defineFeedUrls('dspace', feeds, { lenient: { textCase: true } })
