import { isLocale } from 'trousse'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { exact: ['habr.com', 'www.habr.com'] }

export const checks = { language: isLocale, post: digitsRegex }

// A page without a language prefix is the Russian site, and its rows are aliases with no
// language. A company article sits under the company, so it is read before the company page.
const pages = urlRows([
  {
    key: 'hub',
    main: '{scheme}://habr.com/{language}/hubs/{hub}{/tail*}',
    aliases: [
      '{scheme}://habr.com/{language}/hub/{hub}{/tail*}',
      '{scheme}://habr.com/hubs/{hub}{/tail*}',
      '{scheme}://habr.com/hub/{hub}{/tail*}',
    ],
  },
  {
    key: 'user',
    main: '{scheme}://habr.com/{language}/users/{username}{/tail*}',
    aliases: ['{scheme}://habr.com/users/{username}{/tail*}'],
  },
  {
    key: 'article',
    main: '{scheme}://habr.com/{language}/companies/{company}/articles/{post}{/tail*}',
    aliases: [
      '{scheme}://habr.com/{language}/companies/{company}/blog/{post}{/tail*}',
      '{scheme}://habr.com/{language}/companies/{company}/news/{post}{/tail*}',
      '{scheme}://habr.com/{language}/companies/{company}/post/{post}{/tail*}',
      '{scheme}://habr.com/{language}/companies/{company}/posts/{post}{/tail*}',
      '{scheme}://habr.com/{language}/company/{company}/articles/{post}{/tail*}',
      '{scheme}://habr.com/{language}/company/{company}/blog/{post}{/tail*}',
      '{scheme}://habr.com/{language}/company/{company}/news/{post}{/tail*}',
      '{scheme}://habr.com/{language}/company/{company}/post/{post}{/tail*}',
      '{scheme}://habr.com/{language}/company/{company}/posts/{post}{/tail*}',
      '{scheme}://habr.com/companies/{company}/articles/{post}{/tail*}',
      '{scheme}://habr.com/companies/{company}/blog/{post}{/tail*}',
      '{scheme}://habr.com/companies/{company}/news/{post}{/tail*}',
      '{scheme}://habr.com/companies/{company}/post/{post}{/tail*}',
      '{scheme}://habr.com/companies/{company}/posts/{post}{/tail*}',
      '{scheme}://habr.com/company/{company}/articles/{post}{/tail*}',
      '{scheme}://habr.com/company/{company}/blog/{post}{/tail*}',
      '{scheme}://habr.com/company/{company}/news/{post}{/tail*}',
      '{scheme}://habr.com/company/{company}/post/{post}{/tail*}',
      '{scheme}://habr.com/company/{company}/posts/{post}{/tail*}',
    ],
  },
  {
    key: 'article',
    main: '{scheme}://habr.com/{language}/articles/{post}{/tail*}',
    aliases: [
      '{scheme}://habr.com/{language}/blog/{post}{/tail*}',
      '{scheme}://habr.com/{language}/news/{post}{/tail*}',
      '{scheme}://habr.com/{language}/post/{post}{/tail*}',
      '{scheme}://habr.com/{language}/posts/{post}{/tail*}',
      '{scheme}://habr.com/articles/{post}{/tail*}',
      '{scheme}://habr.com/blog/{post}{/tail*}',
      '{scheme}://habr.com/news/{post}{/tail*}',
      '{scheme}://habr.com/post/{post}{/tail*}',
      '{scheme}://habr.com/posts/{post}{/tail*}',
    ],
  },
  {
    key: 'company',
    main: '{scheme}://habr.com/{language}/companies/{company}{/tail*}',
    aliases: [
      '{scheme}://habr.com/{language}/company/{company}{/tail*}',
      '{scheme}://habr.com/companies/{company}{/tail*}',
      '{scheme}://habr.com/company/{company}{/tail*}',
    ],
  },
  {
    key: 'flow',
    main: '{scheme}://habr.com/{language}/flows/{flow}{/tail*}',
    aliases: ['{scheme}://habr.com/flows/{flow}{/tail*}'],
  },
  {
    key: 'home',
    main: '{scheme}://habr.com/{language}{/tail*}',
    aliases: ['{scheme}://habr.com{/tail*}'],
  },
])

export const habr = definePageUrls(pages, { checks, lenient: { textCase: true } })
