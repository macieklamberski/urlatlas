import { hosts } from '../pages/sakuraBlog.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// A blog on the classic engine answers its feeds over http only: https fails the TLS handshake with
// a certificate that names blog.sakura.ne.jp.
const feeds = feedRows([
  { key: 'posts', main: 'http://{host}/index20.rdf', format: 'rss' },
  // A blog made since the platform's redesign serves its posts at `/rss.xml` alone, and an older
  // blog answers 404 there. A newer blog serves https and redirects http there. No value tells the
  // two engines apart, so a build asks for this row by its variant.
  { key: 'posts', main: '{scheme}://{host}/rss.xml', format: 'rss', variant: 'redesign' },
  { key: 'posts', main: 'http://{host}/index.rdf', format: 'rdf' },
])

export const sakuraBlog = defineFeedUrls('sakura-blog', feeds, {
  hosts,
  lenient: { tenantWww: true },
})
