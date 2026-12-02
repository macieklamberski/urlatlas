import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { positiveIntegerRegex } from '../utils/urls.js'

const hosts = { tenant: ['mybigcommerce.com'] }

// A category id is a number above zero: rss.php answers a made-up one with an empty feed.
const checks = { categoryId: positiveIntegerRegex }

// BigCommerce serves its own domain over https and redirects http there.
const feeds = feedRows([
  // Without `type`, each feed answers its RSS twin.
  {
    key: 'category-new-products',
    main: 'https://{store}.mybigcommerce.com/rss.php?categoryid={categoryId}&type=rss',
    format: 'rss',
    aliases: [
      '{scheme}://{store}.mybigcommerce.com/rss.php?categoryid={categoryId}&type=rss',
      '{scheme}://{store}.mybigcommerce.com/rss.php?categoryid={categoryId}',
    ],
  },
  {
    key: 'category-new-products',
    main: 'https://{store}.mybigcommerce.com/rss.php?categoryid={categoryId}&type=atom',
    format: 'atom',
    aliases: ['{scheme}://{store}.mybigcommerce.com/rss.php?categoryid={categoryId}&type=atom'],
  },
  {
    key: 'category-popular-products',
    main: 'https://{store}.mybigcommerce.com/rss.php?action=popularproducts&categoryid={categoryId}&type=rss',
    format: 'rss',
    aliases: [
      '{scheme}://{store}.mybigcommerce.com/rss.php?action=popularproducts&categoryid={categoryId}&type=rss',
      '{scheme}://{store}.mybigcommerce.com/rss.php?action=popularproducts&categoryid={categoryId}',
    ],
  },
  {
    key: 'category-popular-products',
    main: 'https://{store}.mybigcommerce.com/rss.php?action=popularproducts&categoryid={categoryId}&type=atom',
    format: 'atom',
    aliases: [
      '{scheme}://{store}.mybigcommerce.com/rss.php?action=popularproducts&categoryid={categoryId}&type=atom',
    ],
  },
  // Removal candidate: a feed of the reader's own search.
  {
    key: 'search',
    main: 'https://{store}.mybigcommerce.com/rss.php?action=searchproducts&search_query={query}&type=rss',
    format: 'rss',
    aliases: [
      '{scheme}://{store}.mybigcommerce.com/rss.php?action=searchproducts&search_query={query}&type=rss',
      '{scheme}://{store}.mybigcommerce.com/rss.php?action=searchproducts&search_query={query}',
    ],
  },
  // Removal candidate: a feed of the reader's own search.
  {
    key: 'search',
    main: 'https://{store}.mybigcommerce.com/rss.php?action=searchproducts&search_query={query}&type=atom',
    format: 'atom',
    aliases: [
      '{scheme}://{store}.mybigcommerce.com/rss.php?action=searchproducts&search_query={query}&type=atom',
    ],
  },
  {
    key: 'new-products',
    main: 'https://{store}.mybigcommerce.com/rss.php?type=rss',
    format: 'rss',
    aliases: [
      '{scheme}://{store}.mybigcommerce.com/rss.php?type=rss',
      '{scheme}://{store}.mybigcommerce.com/rss.php',
    ],
  },
  {
    key: 'new-products',
    main: 'https://{store}.mybigcommerce.com/rss.php?type=atom',
    format: 'atom',
    aliases: ['{scheme}://{store}.mybigcommerce.com/rss.php?type=atom'],
  },
  {
    key: 'popular-products',
    main: 'https://{store}.mybigcommerce.com/rss.php?action=popularproducts&type=rss',
    format: 'rss',
    aliases: [
      '{scheme}://{store}.mybigcommerce.com/rss.php?action=popularproducts&type=rss',
      '{scheme}://{store}.mybigcommerce.com/rss.php?action=popularproducts',
    ],
  },
  {
    key: 'popular-products',
    main: 'https://{store}.mybigcommerce.com/rss.php?action=popularproducts&type=atom',
    format: 'atom',
    aliases: ['{scheme}://{store}.mybigcommerce.com/rss.php?action=popularproducts&type=atom'],
  },
  {
    key: 'featured-products',
    main: 'https://{store}.mybigcommerce.com/rss.php?action=featuredproducts&type=rss',
    format: 'rss',
    aliases: [
      '{scheme}://{store}.mybigcommerce.com/rss.php?action=featuredproducts&type=rss',
      '{scheme}://{store}.mybigcommerce.com/rss.php?action=featuredproducts',
    ],
  },
  {
    key: 'featured-products',
    main: 'https://{store}.mybigcommerce.com/rss.php?action=featuredproducts&type=atom',
    format: 'atom',
    aliases: ['{scheme}://{store}.mybigcommerce.com/rss.php?action=featuredproducts&type=atom'],
  },
  {
    key: 'blog',
    main: 'https://{store}.mybigcommerce.com/rss.php?action=newblogs&type=rss',
    format: 'rss',
    aliases: [
      '{scheme}://{store}.mybigcommerce.com/rss.php?action=newblogs&type=rss',
      '{scheme}://{store}.mybigcommerce.com/rss.php?action=newblogs',
    ],
  },
  {
    key: 'blog',
    main: 'https://{store}.mybigcommerce.com/rss.php?action=newblogs&type=atom',
    format: 'atom',
    aliases: ['{scheme}://{store}.mybigcommerce.com/rss.php?action=newblogs&type=atom'],
  },
  // A store on a custom domain is known only by its session cookie, so its feeds are built here
  // but not claimed. A category page links its feeds on the store's own domain, so those are read
  // on any host.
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
    isBuildOnly: true,
    aliases: ['{scheme}://{host}/rss.php?action=searchproducts&search_query={query}'],
  },
  // Removal candidate: a feed of the reader's own search.
  {
    key: 'search',
    main: '{scheme}://{host}/rss.php?action=searchproducts&search_query={query}&type=atom',
    format: 'atom',
    isBuildOnly: true,
  },
  {
    key: 'new-products',
    main: '{scheme}://{host}/rss.php?type=rss',
    format: 'rss',
    isBuildOnly: true,
    aliases: ['{scheme}://{host}/rss.php'],
  },
  {
    key: 'new-products',
    main: '{scheme}://{host}/rss.php?type=atom',
    format: 'atom',
    isBuildOnly: true,
  },
  {
    key: 'popular-products',
    main: '{scheme}://{host}/rss.php?action=popularproducts&type=rss',
    format: 'rss',
    isBuildOnly: true,
    aliases: ['{scheme}://{host}/rss.php?action=popularproducts'],
  },
  {
    key: 'popular-products',
    main: '{scheme}://{host}/rss.php?action=popularproducts&type=atom',
    format: 'atom',
    isBuildOnly: true,
  },
  {
    key: 'featured-products',
    main: '{scheme}://{host}/rss.php?action=featuredproducts&type=rss',
    format: 'rss',
    isBuildOnly: true,
    aliases: ['{scheme}://{host}/rss.php?action=featuredproducts'],
  },
  {
    key: 'featured-products',
    main: '{scheme}://{host}/rss.php?action=featuredproducts&type=atom',
    format: 'atom',
    isBuildOnly: true,
  },
  {
    key: 'blog',
    main: '{scheme}://{host}/rss.php?action=newblogs&type=rss',
    format: 'rss',
    isBuildOnly: true,
    aliases: ['{scheme}://{host}/rss.php?action=newblogs'],
  },
  {
    key: 'blog',
    main: '{scheme}://{host}/rss.php?action=newblogs&type=atom',
    format: 'atom',
    isBuildOnly: true,
  },
])

// A store runs on its own domain, and its search page names the query.
const pages = pageRows([
  { key: 'search', main: '{scheme}://{host}/search.php?search_query={query}' },
])

export const bigcommerce = definePlatform({
  hosts,
  feeds: defineFeedUrls('bigcommerce', feeds, {
    hosts,
    checks,
    lenient: { tenantWww: true },
  }),
  pages: definePageUrls(pages, {
    hosts,
    checks,
    lenient: { textCase: true, tenantWww: true },
  }),
})
