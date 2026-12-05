import { isLocaleOrRegion } from 'trousse'
import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// `komoot.de` and its language hosts, as `en.komoot.de`, answer 301 onto `www.komoot.com`, and the
// apex onto www.
const embedHosts = { subdomain: ['komoot.com', 'komoot.de'] }

// The locale tells a localized route from a bare one, as `de-de` in `/de-de/tour/{tourId}`.
const checks = { locale: isLocaleOrRegion }

// The tour map is `/tour/{tourId}/embed`, and the collection map writes its slug in front of
// `/embed` and plays without it too. A locale in front sets the map's language and units, and the
// item's page names the same item. `share_token` opens a tour its owner has not made
// public, which without it answers 302 to `/is-private`. The route words answer in capitals, and
// a locale in capitals answers 404.
const embeds = pageRows([
  {
    key: 'tour',
    main: 'https://www.komoot.com/{locale}/tour/{tourId}/embed{?share_token}',
    aliases: [
      '{scheme}://{host}/{locale}/tour/{tourId}/embed{?share_token}',
      '{scheme}://{host}/{locale}/tour/{tourId}{?share_token}',
    ],
  },
  {
    key: 'tour',
    main: 'https://www.komoot.com/tour/{tourId}/embed{?share_token}',
    aliases: [
      '{scheme}://{host}/tour/{tourId}/embed{?share_token}',
      '{scheme}://{host}/tour/{tourId}{?share_token}',
    ],
  },
  {
    key: 'collection',
    main: 'https://www.komoot.com/{locale}/collection/{collectionId}/{slug}/embed',
    aliases: [
      '{scheme}://{host}/{locale}/collection/{collectionId}/{slug}/embed',
      '{scheme}://{host}/{locale}/collection/{collectionId}/{slug}',
    ],
  },
  {
    key: 'collection',
    main: 'https://www.komoot.com/collection/{collectionId}/{slug}/embed',
    aliases: [
      '{scheme}://{host}/collection/{collectionId}/{slug}/embed',
      '{scheme}://{host}/collection/{collectionId}/{slug}',
    ],
  },
  {
    key: 'collection',
    main: 'https://www.komoot.com/{locale}/collection/{collectionId}/embed',
    aliases: ['{scheme}://{host}/{locale}/collection/{collectionId}/embed'],
  },
  {
    key: 'collection',
    main: 'https://www.komoot.com/collection/{collectionId}/embed',
    aliases: ['{scheme}://{host}/collection/{collectionId}/embed'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const komoot = /* @__PURE__ */ defineTable(embeds, embedOptions)
