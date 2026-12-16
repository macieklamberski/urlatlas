import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

// A view names its component in `option`, and only then do the routing pairs name the view.
const pages = urlRows([
  {
    key: 'view',
    main: '{scheme}://{host}{/base*}/{page}?option={option}{&view,layout,id,catid,Itemid,lang}',
  },
  {
    key: 'view',
    main: '{scheme}://{host}{/base*}/?option={option}{&view,layout,id,catid,Itemid,lang}',
  },
  { key: 'view', main: '{scheme}://{host}{/base*}/{page}' },
  { key: 'view', main: '{scheme}://{host}{/base*}/' },
])

export const joomla = definePageUrls(pages, { lenient: { textCase: true } })
