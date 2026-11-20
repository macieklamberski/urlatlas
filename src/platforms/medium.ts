import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['medium.com', 'www.medium.com'], tenants: ['medium.com'] }

// The `@` row comes before the publication row, which would read `@{username}` as a publication.
// A user feed names `/@{username}/feed` as its own URL and is also served at `/feed/@{username}`.
// A user subdomain serves its feeds on its own host, since medium.com/feed/{subdomain} answers 404.
const feeds = defineFeedUrls(
  'medium',
  [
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
  ],
  {
    hosts: { tenants: hosts.tenants },
  },
)

export const medium = {
  hosts,
  feeds,
} satisfies Platform
