import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The apex and the language hosts, as `fr.`, answer 302 onto `www`.
const pageHosts = { subdomain: ['calameo.com'] }

// The parameters a viewer keeps: the page it opens on, the token a private publication plays only
// with, and the interface language.
const bookQuery = '{&page,authid,langid}'

// The viewer answers the same shell for any code, and the book's page names the code. The retired
// Flash players, `cviewer.swf` and `cmini.swf` under a version folder, took the same query and
// spelled the token `AuthID`. The book's page and its reader name the same book.
// `www.calameo.com/books/{code}` answers 404 for a private publication, while its viewer plays
// with the token. The viewer reads its interface language from `language` too, before `langid`.
// The library widget shows an account's books in `rows` shelves, and the account's page names the
// same account. The library answers 301 without its trailing slash, onto a URL that serves nothing.
const embeds = embedRows([
  {
    key: 'book',
    main: `https://v.calameo.com/?bkcode={code}${bookQuery}`,
    aliases: [
      'https://v.calameo.com/?bkcode={code}&AuthID={authid}{&page,langid}',
      'https://v.calameo.com/?bkcode={code}&language={langid}{&page,authid}',
      `https://v.calameo.com/{version}/{viewer}?bkcode={code}${bookQuery}`,
      'https://v.calameo.com/{version}/{viewer}?bkcode={code}&AuthID={authid}{&page,langid}',
      '{scheme}://{host}/books/{code}',
      '{scheme}://{host}/read/{code}',
    ],
    page: { main: 'https://www.calameo.com/books/{code}' },
  },
  {
    key: 'library',
    main: 'https://v.calameo.com/library/?type=account&id={account}{&rows}',
    aliases: ['{scheme}://{host}/accounts/{account}'],
    page: { main: 'https://www.calameo.com/accounts/{account}' },
  },
])

const embedOptions = {
  hosts: pageHosts,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { trailingSlash: true },
}

export const calameo = defineEmbedUrls(embeds, embedOptions)
