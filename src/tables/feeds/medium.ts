import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/medium.js'

// The `@` row comes before the publication row, which would read `@{username}` as a publication.
// A user feed names `/@{username}/feed` as its own URL and is also served at `/feed/@{username}`.
// A user subdomain serves its feeds on its own host, since medium.com/feed/{subdomain} answers 404.
const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://medium.com/@{username}/feed',
    aliases: ['{scheme}://medium.com/feed/@{username}'],
  },
  { key: 'tag', main: '{scheme}://medium.com/feed/tag/{tag}' },
  { key: 'tagged', main: '{scheme}://medium.com/feed/{publication}/tagged/{tag}' },
  { key: 'tagged', main: '{scheme}://{host}/feed/tagged/{tag}' },
  { key: 'publication', main: '{scheme}://medium.com/feed/{publication}' },
  { key: 'publication', main: '{scheme}://{host}/feed' },
])

export const medium = defineFeedUrls('medium', feeds, { hosts: { tenant: hosts.tenant } })
