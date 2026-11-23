import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { positiveIntegerRegex } from '../utils/urls.js'

const hosts = { tenants: ['mybigcommerce.com'] }

// A category id is a number above zero: rss.php answers a made-up one with an empty feed.
const checks = { categoryId: positiveIntegerRegex }

// A store on a custom domain is known only by its session cookie, so its feeds are built here but
// claimed only on BigCommerce's own domain.
const feeds = feedRows([
  // Without `type`, each feed answers its RSS twin.
  {
    key: 'category-new-products',
    main: '{scheme}://{host}/rss.php?categoryid={categoryId}&type=rss',
    format: 'rss',
    aliases: ['{scheme}://{host}/rss.php?categoryid={categoryId}'],
  },
  {
    key: 'category-new-products',
    main: '{scheme}://{host}/rss.php?categoryid={categoryId}&type=atom',
    format: 'atom',
  },
  {
    key: 'category-popular-products',
    main: '{scheme}://{host}/rss.php?action=popularproducts&categoryid={categoryId}&type=rss',
    format: 'rss',
    aliases: ['{scheme}://{host}/rss.php?action=popularproducts&categoryid={categoryId}'],
  },
  {
    key: 'category-popular-products',
    main: '{scheme}://{host}/rss.php?action=popularproducts&categoryid={categoryId}&type=atom',
    format: 'atom',
  },
  // Removal candidate: a feed of the reader's own search.
  {
    key: 'search',
    main: '{scheme}://{host}/rss.php?action=searchproducts&search_query={query}&type=rss',
    format: 'rss',
    aliases: ['{scheme}://{host}/rss.php?action=searchproducts&search_query={query}'],
  },
  // Removal candidate: a feed of the reader's own search.
  {
    key: 'search',
    main: '{scheme}://{host}/rss.php?action=searchproducts&search_query={query}&type=atom',
    format: 'atom',
  },
  {
    key: 'new-products',
    main: '{scheme}://{host}/rss.php?type=rss',
    format: 'rss',
    aliases: ['{scheme}://{host}/rss.php'],
  },
  {
    key: 'new-products',
    main: '{scheme}://{host}/rss.php?type=atom',
    format: 'atom',
  },
  {
    key: 'popular-products',
    main: '{scheme}://{host}/rss.php?action=popularproducts&type=rss',
    format: 'rss',
    aliases: ['{scheme}://{host}/rss.php?action=popularproducts'],
  },
  {
    key: 'popular-products',
    main: '{scheme}://{host}/rss.php?action=popularproducts&type=atom',
    format: 'atom',
  },
  {
    key: 'featured-products',
    main: '{scheme}://{host}/rss.php?action=featuredproducts&type=rss',
    format: 'rss',
    aliases: ['{scheme}://{host}/rss.php?action=featuredproducts'],
  },
  {
    key: 'featured-products',
    main: '{scheme}://{host}/rss.php?action=featuredproducts&type=atom',
    format: 'atom',
  },
  {
    key: 'blog',
    main: '{scheme}://{host}/rss.php?action=newblogs&type=rss',
    format: 'rss',
    aliases: ['{scheme}://{host}/rss.php?action=newblogs'],
  },
  {
    key: 'blog',
    main: '{scheme}://{host}/rss.php?action=newblogs&type=atom',
    format: 'atom',
  },
  // A category page links its feeds on the store's own domain, so they are read under its root.
  {
    key: 'category-new-products',
    main: '{root}/rss.php?categoryid={categoryId}&type=rss',
    format: 'rss',
    aliases: ['{root}/rss.php?categoryid={categoryId}'],
  },
  {
    key: 'category-new-products',
    main: '{root}/rss.php?categoryid={categoryId}&type=atom',
    format: 'atom',
  },
  {
    key: 'category-popular-products',
    main: '{root}/rss.php?action=popularproducts&categoryid={categoryId}&type=rss',
    format: 'rss',
    aliases: ['{root}/rss.php?action=popularproducts&categoryid={categoryId}'],
  },
  {
    key: 'category-popular-products',
    main: '{root}/rss.php?action=popularproducts&categoryid={categoryId}&type=atom',
    format: 'atom',
  },
])

// A store runs on its own domain, and its search page names the query.
const pages = pageRows([{ key: 'search', main: '{root}/search.php?search_query={query}' }])

export const bigcommerce = {
  hosts,
  feeds: defineFeedUrls('bigcommerce', feeds, { hosts, checks }),
  pages: definePageUrls(pages, { hosts, checks }),
} satisfies Platform
