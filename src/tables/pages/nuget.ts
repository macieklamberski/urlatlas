import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { wordDotOrHyphenRegex } from '../../utils/urls.js'

export const checks = { packageId: wordDotOrHyphenRegex }

const pages = urlRows([
  {
    key: 'package',
    main: '{scheme}://www.nuget.org/packages/{packageId}',
    aliases: ['{scheme}://www.nuget.org/packages/{packageId}{/tail*}'],
  },
  { key: 'home', main: '{scheme}://www.nuget.org' },
])

export const nuget = definePageUrls(pages, {
  checks,
  lenient: { valueCase: ['packageId'], textCase: true },
})
