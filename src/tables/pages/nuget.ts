import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

const pages = urlRows([
  {
    key: 'package',
    main: '{scheme}://www.nuget.org/packages/{packageId}',
    aliases: ['{scheme}://www.nuget.org/packages/{packageId}{/tail*}'],
  },
  { key: 'home', main: '{scheme}://www.nuget.org' },
])

export const nuget = definePageUrls(pages, {
  lenient: { valueCase: ['packageId'], textCase: true },
})
