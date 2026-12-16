import { isLocale } from 'trousse'
import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

export const hosts = { exact: ['habr.com', 'www.habr.com'] }

export const checks = { language: isLocale, post: digitsRegex }

// A page without a language prefix is the Russian site, and its rows are aliases with no
// language. A company article sits under the company, so it is read before the company page.
const pages = urlRows([
  {
    key: 'hub',
    main: 'https://habr.com/{language}/hubs/{hub}{/tail*}',
    aliases: [
      'https://habr.com/{language}/hub/{hub}{/tail*}',
      'https://habr.com/hubs/{hub}{/tail*}',
      'https://habr.com/hub/{hub}{/tail*}',
    ],
  },
  {
    key: 'user',
    main: 'https://habr.com/{language}/users/{username}{/tail*}',
    aliases: ['https://habr.com/users/{username}{/tail*}'],
  },
  {
    key: 'article',
    main: 'https://habr.com/{language}/companies/{company}/articles/{post}{/tail*}',
    aliases: [
      'https://habr.com/{language}/companies/{company}/blog/{post}{/tail*}',
      'https://habr.com/{language}/companies/{company}/news/{post}{/tail*}',
      'https://habr.com/{language}/companies/{company}/post/{post}{/tail*}',
      'https://habr.com/{language}/companies/{company}/posts/{post}{/tail*}',
      'https://habr.com/{language}/company/{company}/articles/{post}{/tail*}',
      'https://habr.com/{language}/company/{company}/blog/{post}{/tail*}',
      'https://habr.com/{language}/company/{company}/news/{post}{/tail*}',
      'https://habr.com/{language}/company/{company}/post/{post}{/tail*}',
      'https://habr.com/{language}/company/{company}/posts/{post}{/tail*}',
      'https://habr.com/companies/{company}/articles/{post}{/tail*}',
      'https://habr.com/companies/{company}/blog/{post}{/tail*}',
      'https://habr.com/companies/{company}/news/{post}{/tail*}',
      'https://habr.com/companies/{company}/post/{post}{/tail*}',
      'https://habr.com/companies/{company}/posts/{post}{/tail*}',
      'https://habr.com/company/{company}/articles/{post}{/tail*}',
      'https://habr.com/company/{company}/blog/{post}{/tail*}',
      'https://habr.com/company/{company}/news/{post}{/tail*}',
      'https://habr.com/company/{company}/post/{post}{/tail*}',
      'https://habr.com/company/{company}/posts/{post}{/tail*}',
    ],
  },
  {
    key: 'article',
    main: 'https://habr.com/{language}/articles/{post}{/tail*}',
    aliases: [
      'https://habr.com/{language}/blog/{post}{/tail*}',
      'https://habr.com/{language}/news/{post}{/tail*}',
      'https://habr.com/{language}/post/{post}{/tail*}',
      'https://habr.com/{language}/posts/{post}{/tail*}',
      'https://habr.com/articles/{post}{/tail*}',
      'https://habr.com/blog/{post}{/tail*}',
      'https://habr.com/news/{post}{/tail*}',
      'https://habr.com/post/{post}{/tail*}',
      'https://habr.com/posts/{post}{/tail*}',
    ],
  },
  {
    key: 'company',
    main: 'https://habr.com/{language}/companies/{company}{/tail*}',
    aliases: [
      'https://habr.com/{language}/company/{company}{/tail*}',
      'https://habr.com/companies/{company}{/tail*}',
      'https://habr.com/company/{company}{/tail*}',
    ],
  },
  {
    key: 'flow',
    main: 'https://habr.com/{language}/flows/{flow}{/tail*}',
    aliases: ['https://habr.com/flows/{flow}{/tail*}'],
  },
  {
    key: 'home',
    main: 'https://habr.com/{language}{/tail*}',
    aliases: ['https://habr.com{/tail*}'],
  },
])

export const habr = definePageUrls(pages, { checks, lenient: { textCase: true } })
