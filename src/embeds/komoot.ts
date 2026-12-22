import { isAnyOf, isLocaleOrRegion } from 'trousse'
import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// `komoot.de` and its language hosts, as `en.komoot.de`, answer 301 onto `www.komoot.com`, and the
// apex onto www.
const embedHosts = { subdomain: ['komoot.com', 'komoot.de'] }

// The locale tells a localized route from a bare one, as `de-de` in `/de-de/tour/{tourId}`. `embed`
// is no slug: the page alias of a collection row with a slug reads first, and would read
// `/collection/{id}/embed` as the page of a collection with the slug `embed`.
const checks = {
  locale: isLocaleOrRegion,
  slug: (value: string) => !isAnyOf(value, 'embed'),
}

// The tour map is `/tour/{tourId}/embed`, and the collection map writes its slug in front of
// `/embed` and plays without it too. A locale in front sets the map's language and units, and the
// item's page names the same item. `share_token` opens a tour its owner has not made public, which
// without it answers 302 to `/is-private`, so a row with it names no page. A tour's page is its
// path without the locale. The route words answer in capitals, and a locale in capitals answers
// 404.
const embeds = embedRows([
  {
    key: 'tour',
    main: 'https://www.komoot.com/{locale}/tour/{tourId}/embed?share_token={share_token}',
    aliases: [
      '{scheme}://{host}/{locale}/tour/{tourId}/embed?share_token={share_token}',
      '{scheme}://{host}/{locale}/tour/{tourId}?share_token={share_token}',
    ],
  },
  {
    key: 'tour',
    main: 'https://www.komoot.com/{locale}/tour/{tourId}/embed',
    aliases: [
      '{scheme}://{host}/{locale}/tour/{tourId}/embed',
      '{scheme}://{host}/{locale}/tour/{tourId}',
    ],
    page: { main: 'https://www.komoot.com/tour/{tourId}' },
  },
  {
    key: 'tour',
    main: 'https://www.komoot.com/tour/{tourId}/embed?share_token={share_token}',
    aliases: [
      '{scheme}://{host}/tour/{tourId}/embed?share_token={share_token}',
      '{scheme}://{host}/tour/{tourId}?share_token={share_token}',
    ],
  },
  {
    key: 'tour',
    main: 'https://www.komoot.com/tour/{tourId}/embed',
    aliases: ['{scheme}://{host}/tour/{tourId}/embed', '{scheme}://{host}/tour/{tourId}'],
    page: { main: 'https://www.komoot.com/tour/{tourId}' },
  },
  {
    key: 'collection',
    main: 'https://www.komoot.com/{locale}/collection/{collectionId}/{slug}/embed',
    aliases: [
      '{scheme}://{host}/{locale}/collection/{collectionId}/{slug}/embed',
      '{scheme}://{host}/{locale}/collection/{collectionId}/{slug}',
    ],
    page: { main: 'https://www.komoot.com/collection/{collectionId}/{slug}' },
  },
  {
    key: 'collection',
    main: 'https://www.komoot.com/collection/{collectionId}/{slug}/embed',
    aliases: [
      '{scheme}://{host}/collection/{collectionId}/{slug}/embed',
      '{scheme}://{host}/collection/{collectionId}/{slug}',
    ],
    page: { main: 'https://www.komoot.com/collection/{collectionId}/{slug}' },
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

// A URL a row refuses goes on to the next row.
const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  isFallThrough: true,
  lenient: { textCase: true, trailingSlash: true },
}

export const komoot = defineEmbedUrls(embeds, embedOptions)
