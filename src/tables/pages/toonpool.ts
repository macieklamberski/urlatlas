import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// Each language has a host of its own, and every host serves every artist and collection.
export const hosts = {
  exact: [
    'www.toonpool.com',
    'toonpool.com',
    'de.toonpool.com',
    'el.toonpool.com',
    'es.toonpool.com',
    'fr.toonpool.com',
    'it.toonpool.com',
    'nl.toonpool.com',
    'tr.toonpool.com',
  ],
}

// The id decides which artist a page shows. The feed takes the name.
const pages = urlRows([
  {
    key: 'artist',
    main: '{scheme}://www.toonpool.com/artists/{artist}_{artistId}{/tail*}',
    aliases: ['{scheme}://{host}/artists/{artist}_{artistId}{/tail*}'],
    checks: { artistId: digitsRegex },
  },
  // A feed names an artist without the id.
  {
    key: 'artist',
    main: '{scheme}://www.toonpool.com/feeds/artists/{artist}',
    aliases: ['{scheme}://{host}/feeds/artists/{artist}'],
  },
  {
    key: 'collection',
    main: '{scheme}://www.toonpool.com/collection?page=gallery&cid={collectionId}',
    aliases: [
      '{scheme}://{host}/collection?page=gallery&cid={collectionId}',
      '{scheme}://www.toonpool.com/feeds/collections/{collectionId}',
      '{scheme}://{host}/feeds/collections/{collectionId}',
    ],
  },
  {
    key: 'home',
    main: '{scheme}://www.toonpool.com/collection?page={page}',
    aliases: ['{scheme}://{host}/collection?page={page}'],
  },
  {
    key: 'home',
    main: '{scheme}://www.toonpool.com{/tail*}',
    aliases: ['{scheme}://{host}{/tail*}'],
  },
])

export const toonpool = definePageUrls(pages, { hosts, lenient: { textCase: true } })
