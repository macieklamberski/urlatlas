import { isAnyOf } from 'trousse'
import { defineFeedUrls, withFeedBuildHooks } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { digitsRegex, dropMalformedHost, wordOrHyphenRegex } from '../utils/urls.js'

const hosts = { tenant: ['substack.com'] }

// The apex runs Substack itself, the app host names a publication in the path and the API host
// serves podcast feeds, so none is a publication and `/feed` answers 404 on each.
const appHosts = ['substack.com', 'open.substack.com', 'api.substack.com']

const isPublicationHost = (host: string): boolean => {
  return !isAnyOf(host, appHosts)
}

const checks = { publication: digitsRegex, section: digitsRegex }
const newsletterChecks = { host: isPublicationHost }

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
  { key: 'newsletter', main: 'https://{username}.substack.com/feed', isBuildOnly: true },
  // A profile names its custom domain only in the page, and Substack serves every custom domain
  // over https.
  { key: 'newsletter', main: 'https://{customDomain}/feed', isBuildOnly: true },
  // A publication's podcast, mostly linked on api.substack.com, and one section of it, under ids
  // no page URL gives. A private or Spotify feed adds a listener token.
  {
    key: 'podcast',
    main: 'https://api.substack.com/feed/podcast/{publication}.rss',
    aliases: ['{scheme}://{host}/feed/podcast/{publication}.rss'],
  },
  {
    key: 'podcast-section',
    main: 'https://api.substack.com/feed/podcast/{publication}/s/{section}.rss',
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

// A profile on the apex names its user, and a section page its section by slug.
const pages = urlRows([
  {
    key: 'profile',
    main: 'https://substack.com/@{username}{/tail*}',
    checks: { username: wordOrHyphenRegex },
  },
  { key: 'section', main: '{scheme}://{host}/s/{slug}{/tail*}', checks: newsletterChecks },
  { key: 'newsletter', main: '{scheme}://{host}{/tail*}', checks: newsletterChecks },
])

export const substack = definePlatform({
  hosts,
  feeds: withFeedBuildHooks(
    defineFeedUrls('substack', feeds, { hosts, checks, lenient: { trailingSlash: true } }),
    { values: dropMalformedHost('customDomain') },
  ),
  pages: definePageUrls(pages, { hosts, checks, lenient: { textCase: true } }),
})
