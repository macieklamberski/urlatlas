import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// OJS loads its theme stylesheets through the component router under the journal's folder.
const pages = urlRows([
  {
    key: 'component',
    // biome-ignore lint/suspicious/noTemplateCurlyInString: The `$` is OJS's path text before the tail.
    main: '{scheme}://{host}{/base*}/$$$call$$${/tail*}',
  },
])

export const ojs = definePageUrls(pages, { lenient: { textCase: true } })
