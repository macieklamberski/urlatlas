import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { wordOrHyphenRegex } from '../../utils/urls.js'

export const hosts = { exact: ['ch.nicovideo.jp'] }

// A channel name is letters, digits, underscores and hyphens.
const pages = urlRows([
  {
    key: 'live',
    main: '{scheme}://ch.nicovideo.jp/{channel}/live{/tail*}',
    checks: { channel: wordOrHyphenRegex },
  },
  {
    key: 'blomaga',
    main: '{scheme}://ch.nicovideo.jp/{channel}/blomaga{/tail*}',
    checks: { channel: wordOrHyphenRegex },
  },
  {
    key: 'channel',
    main: '{scheme}://ch.nicovideo.jp/{channel}{/tail*}',
    checks: { channel: wordOrHyphenRegex },
  },
])

export const niconico = definePageUrls(pages, { lenient: { textCase: true } })
