import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A repository runs on its own domain and is known only by its marker, so its search feeds are
// built here, under the REST API root, but not claimed. DSpace 6 and older feeds are the links the
// page prints.
const feeds = feedRows([
  {
    key: 'collection',
    main: '{root}/opensearch/search?format=atom&scope={uuid}&query=*',
    format: 'atom',
  },
  {
    key: 'collection',
    main: '{root}/opensearch/search?format=rss&scope={uuid}&query=*',
    format: 'rss',
  },
  {
    key: 'community',
    main: '{root}/opensearch/search?format=atom&scope={uuid}&query=*',
    format: 'atom',
  },
  {
    key: 'community',
    main: '{root}/opensearch/search?format=rss&scope={uuid}&query=*',
    format: 'rss',
  },
  { key: 'site', main: '{root}/opensearch/search?format=atom&query=*', format: 'atom' },
  { key: 'site', main: '{root}/opensearch/search?format=rss&query=*', format: 'rss' },
])

const pages = pageRows([])

export const dspace = {
  feeds: defineFeedUrls('dspace', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
