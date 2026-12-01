import { defineTable } from 'urlmason'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { uuidRegex } from '../utils/urls.js'

const hosts = { tenant: ['captivate.fm'] }

// The feed URL without the trailing slash answers 301.
const feeds = feedRows([
  {
    key: 'podcast',
    main: 'https://feeds.captivate.fm/{slug}/',
    aliases: [
      // `/feed` on a show's own host answers 302 to its feed on feeds.captivate.fm under the same
      // slug, 6 of 6 shows probed.
      '{scheme}://{slug}.captivate.fm/feed',
    ],
  },
  // Every show serves its newest episode alone at `latest`. A network's feed sits under `n`, and
  // a collection of a show's episodes under its own name, so the collection row comes last.
  { key: 'latest', main: 'https://feeds.captivate.fm/{slug}/latest/' },
  { key: 'network', main: 'https://feeds.captivate.fm/n/{network}/' },
  { key: 'collection', main: 'https://feeds.captivate.fm/{slug}/{collection}/' },
  // A private feed for one listener, under tokens no page gives, is claimed and never built.
  { key: 'private', main: 'https://private.captivate.fm/{show}/{listener}' },
])

const pages = pageRows([{ key: 'show', main: 'https://{slug}.captivate.fm{/tail*}' }])

const embedChecks = { id: uuidRegex }

// The player lives on player.captivate.fm, which is no show, by a route word and a uuid.
const embeds = pageRows([
  { key: 'episode', main: 'https://player.captivate.fm/episode/{id}' },
  { key: 'show', main: 'https://player.captivate.fm/show/{id}' },
])

export const captivateFeeds = defineFeedUrls('captivate', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})

export const captivatePages = definePageUrls(pages, { hosts })

export const captivate = definePlatform({
  hosts,
  feeds: captivateFeeds,
  pages: captivatePages,
  embeds: /* @__PURE__ */ defineTable(embeds, { checks: embedChecks }),
})
