import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// OzBargain and its New Zealand sister run one program.
export const hosts = { exact: ['www.ozbargain.com.au', 'www.cheapies.nz'] }

const pages = urlRows([
  {
    key: 'front-page',
    main: '{scheme}://{host}/',
    aliases: ['{scheme}://{host}/feed'],
  },
  { key: 'deals', main: '{scheme}://{host}/deals', aliases: ['{scheme}://{host}/deals/feed'] },
  {
    key: 'popular-deals',
    main: '{scheme}://{host}/deals/popular',
    aliases: ['{scheme}://{host}/deals/popular/feed'],
  },
  {
    key: 'freebies',
    main: '{scheme}://{host}/freebies',
    aliases: ['{scheme}://{host}/freebies/feed'],
  },
  {
    key: 'store',
    main: '{scheme}://{host}/deals/{store}',
    aliases: ['{scheme}://{host}/deals/{store}/feed'],
  },
  {
    key: 'seller',
    main: '{scheme}://{host}/deals/{store}/{seller}',
    aliases: ['{scheme}://{host}/deals/{store}/{seller}/feed'],
  },
  {
    key: 'competitions',
    main: '{scheme}://{host}/competition',
    aliases: ['{scheme}://{host}/competition/feed'],
  },
  {
    key: 'competition-group',
    main: '{scheme}://{host}/competition/{group}',
    aliases: ['{scheme}://{host}/competition/{group}/feed'],
  },
  {
    key: 'tag',
    main: '{scheme}://{host}/tag/{tag}',
    aliases: ['{scheme}://{host}/tag/{tag}{/tail*}'],
  },
  {
    key: 'brand',
    main: '{scheme}://{host}/brand/{brand}',
    aliases: ['{scheme}://{host}/brand/{brand}{/tail*}'],
  },
  {
    key: 'product',
    main: '{scheme}://{host}/product/{product}',
    aliases: ['{scheme}://{host}/product/{product}{/tail*}'],
  },
  {
    key: 'category',
    main: '{scheme}://{host}/cat/{category}',
    aliases: ['{scheme}://{host}/cat/{category}{/tail*}'],
  },
  {
    key: 'location',
    main: '{scheme}://{host}/location/{location}',
    aliases: ['{scheme}://{host}/location/{location}{/tail*}'],
  },
])

export const ozbargain = definePageUrls(pages, { hosts, lenient: { trailingSlash: true } })
