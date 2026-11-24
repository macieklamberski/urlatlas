import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['medium.com', 'www.medium.com'], tenants: ['medium.com'] }

// A publication is named in two or more characters and never opens with `@`, which names a user.
const publicationRegex = /^[^@].+$/

// The `@` row comes before the publication row, which would read `@{username}` as a publication.
// A user feed names `/@{username}/feed` as its own URL and is also served at `/feed/@{username}`.
// A user subdomain serves its feeds on its own host, since medium.com/feed/{subdomain} answers 404.
const feeds = feedRows([
  {
    key: 'posts',
    main: 'https://medium.com/@{username}/feed',
    aliases: ['https://medium.com/feed/@{username}'],
  },
  { key: 'tag', main: 'https://medium.com/feed/tag/{tag}' },
  { key: 'tagged', main: 'https://medium.com/feed/{publication}/tagged/{tag}' },
  { key: 'tagged', main: '{scheme}://{host}/feed/tagged/{tag}' },
  { key: 'publication', main: 'https://medium.com/feed/{publication}' },
  { key: 'publication', main: '{scheme}://{host}/feed' },
])

// A subdomain is a user's or a publication's own host. A tagged page narrows a publication or a
// subdomain to one tag.
const pages = pageRows([
  { key: 'user', main: 'https://medium.com/@{username}{/tail*}' },
  { key: 'tag', main: 'https://medium.com/tag/{tag}{/tail*}' },
  {
    key: 'publication',
    main: 'https://medium.com/{publication}/tagged/{tag}{/tail*}',
    checks: { publication: publicationRegex },
  },
  {
    key: 'publication',
    main: 'https://medium.com/{publication}{/tail*}',
    checks: { publication: publicationRegex },
  },
  { key: 'subdomain', main: '{scheme}://{subdomain}.{domain}/tagged/{tag}{/tail*}' },
  { key: 'subdomain', main: '{scheme}://{subdomain}.{domain}{/tail*}' },
])

export const medium = {
  hosts,
  feeds: defineFeedUrls('medium', feeds, { hosts: { tenants: hosts.tenants } }),
  pages: definePageUrls(pages, {
    hosts: { tenants: hosts.tenants },
  }),
} satisfies Platform
