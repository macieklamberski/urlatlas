import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { wordRegex } from '../utils/urls.js'

export const hosts = {
  exact: [
    'ascelibrary.org',
    'dl.acm.org',
    'epubs.siam.org',
    'journals.sagepub.com',
    'onlinelibrary.wiley.com',
    'pubsonline.informs.org',
    'www.healthaffairs.org',
    'www.journals.uchicago.edu',
    'www.liebertpub.com', // Redirects every journal path to journals.sagepub.com
    'www.nejm.org',
    'www.science.org',
    'www.tandfonline.com',
  ],
}

// A journal code is letters, digits and underscores, as `tprs20` and `15406261`.
export const checks = { code: wordRegex }

// Wiley serves a most cited feed beside the feeds of every host.
const pages = urlRows([
  {
    key: 'wiley-journal',
    main: '{scheme}://onlinelibrary.wiley.com/toc/{code}{/tail*}',
    aliases: [
      '{scheme}://onlinelibrary.wiley.com/journal/{code}{/tail*}',
      '{scheme}://onlinelibrary.wiley.com/journals/{code}{/tail*}',
      '{scheme}://onlinelibrary.wiley.com/loi/{code}{/tail*}',
      '{scheme}://onlinelibrary.wiley.com/home/{code}{/tail*}',
    ],
  },
  {
    key: 'journal',
    main: '{scheme}://{host}/toc/{code}{/tail*}',
    aliases: [
      '{scheme}://{host}/journal/{code}{/tail*}',
      '{scheme}://{host}/journals/{code}{/tail*}',
      '{scheme}://{host}/loi/{code}{/tail*}',
      '{scheme}://{host}/home/{code}{/tail*}',
    ],
  },
])

export const atypon = definePageUrls(pages, { hosts, checks, lenient: { textCase: true } })
