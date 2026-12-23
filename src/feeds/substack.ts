import { filterQuery, parseUrl } from 'trousse'
import {
  checks,
  customDomainChecks,
  hosts,
  labelChecks,
  newsletterChecks,
} from '../pages/substack.js'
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
  // A profile and a shared link name a publication by the label of its host, which the row above
  // reads.
  {
    key: 'newsletter',
    main: '{scheme}://{username}.substack.com/feed',
    isBuildOnly: true,
    checks: labelChecks,
  },
  // A profile names its custom domain only in the page.
  {
    key: 'newsletter',
    main: '{scheme}://{customDomain}/feed',
    isBuildOnly: true,
    checks: customDomainChecks,
  },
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

// The parameters that narrow a newsletter's feed: a section by its id or its slug, a tag, and
// the posts of one audience.
const queryParams = ['sectionId', 'section', 'tag', 'audience']

// A subscriber's link adds a private `token`, which a main URL leaves out.
const dropPrivateParams = (url: string): string => {
  const parsedUrl = parseUrl(url)

  if (!parsedUrl?.search) {
    return url
  }

  const query = filterQuery(parsedUrl, (name) => queryParams.includes(name))

  if (query === parsedUrl.search) {
    return url
  }

  parsedUrl.search = query

  return parsedUrl.href
}

export const substack = withFeedBuildHooks(
  defineFeedUrls('substack', feeds, { hosts, checks, lenient: { trailingSlash: true } }),
  { values: dropMalformedHost('customDomain'), url: dropPrivateParams },
)
