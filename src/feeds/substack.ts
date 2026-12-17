import { checks, hosts, newsletterChecks } from '../pages/substack.js'
import { defineFeedUrls, withFeedBuildHooks } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'
import { dropMalformedHost } from '../utils/urls.js'

// A custom domain is read only from a profile page, so its feed is built here but not claimed.
// The same feed answers at feed.xml and feed.rss.
const feeds = feedRows([
  // One section of the newsletter, which holds only that section's posts.
  {
    key: 'newsletter-section',
    main: '{scheme}://{host}/feed?sectionId={section}',
    checks: newsletterChecks,
  },
  {
    key: 'newsletter',
    main: '{scheme}://{host}/feed',
    aliases: ['{scheme}://{host}/feed.xml', '{scheme}://{host}/feed.rss'],
    checks: newsletterChecks,
  },
  // A profile names its publication by the label of its host, which the row above reads. Substack
  // serves its own domain over https.
  { key: 'newsletter', main: '{scheme}://{username}.substack.com/feed', isBuildOnly: true },
  // A profile names its custom domain only in the page, and Substack serves every custom domain
  // over https.
  { key: 'newsletter', main: '{scheme}://{customDomain}/feed', isBuildOnly: true },
  // A publication's podcast, mostly linked on api.substack.com, and one section of it, under ids
  // no page URL gives. A private or Spotify feed adds a listener token.
  {
    key: 'podcast',
    main: '{scheme}://api.substack.com/feed/podcast/{publication}.rss',
    aliases: ['{scheme}://{host}/feed/podcast/{publication}.rss'],
  },
  {
    key: 'podcast-section',
    main: '{scheme}://api.substack.com/feed/podcast/{publication}/s/{section}.rss',
    aliases: ['{scheme}://{host}/feed/podcast/{publication}/s/{section}.rss'],
  },
  {
    key: 'private-podcast',
    main: '{scheme}://{host}/feed/podcast/{publication}/private/{token}.rss',
  },
  {
    key: 'spotify-podcast',
    main: '{scheme}://{host}/feed/podcast/spotify/{token}/{publication}.rss',
  },
])

export const substack = withFeedBuildHooks(
  defineFeedUrls('substack', feeds, { hosts, checks, lenient: { trailingSlash: true } }),
  { values: dropMalformedHost('customDomain') },
)
