import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenant: ['sportsregions.fr'] }

// The apex, its www host and a host nested under it are the platform's own.
const portalHostRegex = /^(?:www\.|(?:[a-z0-9-]+\.){2,})?sportsregions\.fr$/

const pageHosts = { exact: [portalHostRegex], tenant: hosts.tenant }

// An event type id and a group id are digits.
const checks = { typeId: digitsRegex, groupId: digitsRegex }

// Sportsregions serves its own domain over https and redirects http there. A club on its own
// domain is known only by its markers, so its feeds are built but not claimed.
const feeds = feedRows([
  {
    key: 'news',
    main: 'https://{club}.sportsregions.fr/rss/news',
    aliases: ['{scheme}://{club}.sportsregions.fr/rss/news'],
  },
  {
    key: 'events',
    main: 'https://{club}.sportsregions.fr/rss/evenement',
    aliases: ['{scheme}://{club}.sportsregions.fr/rss/evenement'],
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'filtered-events',
    main: 'https://{club}.sportsregions.fr/rss/evenement?type_id={typeId}&groupe_id={groupId}',
    aliases: [
      '{scheme}://{club}.sportsregions.fr/rss/evenement?type_id={typeId}&groupe_id={groupId}',
    ],
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'filtered-events',
    main: 'https://{club}.sportsregions.fr/rss/evenement?type_id={typeId}',
    aliases: ['{scheme}://{club}.sportsregions.fr/rss/evenement?type_id={typeId}'],
  },
  {
    key: 'filtered-events',
    main: 'https://{club}.sportsregions.fr/rss/evenement?groupe_id={groupId}',
    aliases: ['{scheme}://{club}.sportsregions.fr/rss/evenement?groupe_id={groupId}'],
  },
  { key: 'news', main: '{scheme}://{host}/rss/news', isBuildOnly: true },
  { key: 'events', main: '{scheme}://{host}/rss/evenement', isBuildOnly: true },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'filtered-events',
    main: '{scheme}://{host}/rss/evenement?type_id={typeId}&groupe_id={groupId}',
    isBuildOnly: true,
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'filtered-events',
    main: '{scheme}://{host}/rss/evenement?type_id={typeId}',
    isBuildOnly: true,
  },
  {
    key: 'filtered-events',
    main: '{scheme}://{host}/rss/evenement?groupe_id={groupId}',
    isBuildOnly: true,
  },
])

// The events page of a club, on its own domain too, filters
// by event type or group as its feed does. Any other page is a club's only on Sportsregions' own
// domain, so a read on any host takes no page the filters refuse.
const pages = pageRows([
  { key: 'portal', main: '{scheme}://{host}{/tail*}', checks: { host: portalHostRegex } },
  {
    key: 'filtered-events',
    main: '{scheme}://{host}/evenements?type_id={typeId}&groupe_id={groupId}',
  },
  { key: 'filtered-events', main: '{scheme}://{host}/evenements?type_id={typeId}' },
  { key: 'filtered-events', main: '{scheme}://{host}/evenements?groupe_id={groupId}' },
  { key: 'club', main: '{scheme}://{club}.{domain}{/tail*}' },
])

export const sportsregionsFeeds = defineFeedUrls('sportsregions', feeds, { hosts, checks })

export const sportsregionsPages = definePageUrls(pages, {
  hosts: pageHosts,
  checks,
  lenient: { trailingSlash: true },
})

export const sportsregions = definePlatform({
  hosts,
  feeds: sportsregionsFeeds,
  pages: sportsregionsPages,
})
