import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { wordRegex } from '../../utils/urls.js'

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

// Wiley serves a most cited feed beside the feeds of every host. Every feed of a journal names its
// code, so it reads as the journal, and a search feed names none.
const pages = urlRows([
  {
    key: 'wiley-journal',
    main: '{scheme}://onlinelibrary.wiley.com/toc/{code}{/tail*}',
    aliases: [
      '{scheme}://onlinelibrary.wiley.com/journal/{code}{/tail*}',
      '{scheme}://onlinelibrary.wiley.com/journals/{code}{/tail*}',
      '{scheme}://onlinelibrary.wiley.com/loi/{code}{/tail*}',
      '{scheme}://onlinelibrary.wiley.com/home/{code}{/tail*}',
      '{scheme}://onlinelibrary.wiley.com/feed/{code}/most-recent',
      '{scheme}://onlinelibrary.wiley.com/feed/{code}/most-cited',
      '{scheme}://onlinelibrary.wiley.com/action/showFeed?type=etoc&feed=rss&jc={code}',
      '{scheme}://onlinelibrary.wiley.com/action/showFeed/feed?type=etoc&jc={code}',
      '{scheme}://onlinelibrary.wiley.com/action/showFeed?type=axatoc&feed=rss&jc={code}',
      '{scheme}://onlinelibrary.wiley.com/action/showFeed/feed?type=axatoc&jc={code}',
      '{scheme}://onlinelibrary.wiley.com/action/showMostCitedArticlesFeed?journalCode={code}',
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
      '{scheme}://{host}/action/showFeed?type=etoc&feed=rss&jc={code}',
      '{scheme}://{host}/action/showFeed/feed?type=etoc&jc={code}',
      '{scheme}://{host}/action/showFeed?type=axatoc&feed=rss&jc={code}',
      '{scheme}://{host}/action/showFeed/feed?type=axatoc&jc={code}',
      '{scheme}://{host}/feed/rss/{code}',
    ],
  },
])

export const atypon = definePageUrls(pages, { hosts, checks, lenient: { textCase: true } })
