import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// A board page names its board in `bo_table`. A Gnuboard 5 short URL, as `/{board}/{post}`, names
// it nowhere, so any other page is read under the install root the page gives.
const pages = urlRows([
  {
    key: 'board',
    main: '{scheme}://{host}{/base*}/bbs/board.php?bo_table={board}&wr_id={postId}',
    checks: { postId: digitsRegex },
  },
  { key: 'board', main: '{scheme}://{host}{/base*}/bbs/board.php?bo_table={board}' },
  { key: 'boardScript', main: '{scheme}://{host}{/base*}/bbs/board.php' },
  { key: 'page', main: '{scheme}://{host}{/base*}{/tail*}' },
])

export const gnuboard = definePageUrls(pages, { lenient: { textCase: true } })
