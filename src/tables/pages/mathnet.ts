import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['www.mathnet.ru', 'mathnet.ru'] }

const languageRegex = /^(?:eng|rus)$/
// A journal is named in letters alone, where a page of another kind ends in a number, as
// `/person11916`.
const journalRegex = /^[a-z]{2,}$/i

export const checks = { journal: journalRegex, language: languageRegex }

// A page without a language is Russian. The home page is also linked as `/eng`, so it reads before
// the journals, and the feed it shares with them after.
const pages = urlRows([
  {
    key: 'home',
    main: '{scheme}://www.mathnet.ru/?option_lang={language}',
    aliases: ['{scheme}://www.mathnet.ru/index.phtml?option_lang={language}'],
  },
  {
    key: 'home',
    main: '{scheme}://www.mathnet.ru/',
    aliases: [
      '{scheme}://www.mathnet.ru/index.phtml',
      '{scheme}://www.mathnet.ru/eng',
      '{scheme}://www.mathnet.ru/rus',
    ],
  },
  {
    key: 'journal',
    main: '{scheme}://www.mathnet.ru/php/journal.phtml?jrnid={journal}&option_lang={language}',
    aliases: [
      '{scheme}://www.mathnet.ru/php/archive.phtml?jrnid={journal}&option_lang={language}',
      '{scheme}://www.mathnet.ru/php/contents.phtml?jrnid={journal}&option_lang={language}',
      '{scheme}://www.mathnet.ru/php/currentissue.phtml?jrnid={journal}&option_lang={language}',
      '{scheme}://www.mathnet.ru/{language}/{journal}',
      '{scheme}://www.mathnet.ru/rss/rssLastIssue.phtml?jrnid={journal}&option_lang={language}',
      '{scheme}://www.mathnet.ru/rss/rssRecentIssues.phtml?jrnid={journal}&option_lang={language}',
    ],
  },
  {
    key: 'journal',
    main: '{scheme}://www.mathnet.ru/php/journal.phtml?jrnid={journal}',
    aliases: [
      '{scheme}://www.mathnet.ru/php/archive.phtml?jrnid={journal}',
      '{scheme}://www.mathnet.ru/php/contents.phtml?jrnid={journal}',
      '{scheme}://www.mathnet.ru/php/currentissue.phtml?jrnid={journal}',
      '{scheme}://www.mathnet.ru/{journal}',
      '{scheme}://www.mathnet.ru/rss/rssLastIssue.phtml?jrnid={journal}',
      '{scheme}://www.mathnet.ru/rss/rssRecentIssues.phtml?jrnid={journal}',
    ],
  },
  {
    key: 'conferences',
    main: '{scheme}://www.mathnet.ru/php/conference.phtml?option_lang={language}',
    aliases: ['{scheme}://www.mathnet.ru/rss/rssConference.phtml?option_lang={language}'],
  },
  {
    key: 'conferences',
    main: '{scheme}://www.mathnet.ru/php/conference.phtml',
    aliases: ['{scheme}://www.mathnet.ru/rss/rssConference.phtml'],
  },
  {
    key: 'seminars',
    main: '{scheme}://www.mathnet.ru/php/seminars.phtml?option_lang={language}',
    aliases: ['{scheme}://www.mathnet.ru/rss/rssSeminars.phtml?option_lang={language}'],
  },
  {
    key: 'seminars',
    main: '{scheme}://www.mathnet.ru/php/seminars.phtml',
    aliases: ['{scheme}://www.mathnet.ru/rss/rssSeminars.phtml'],
  },
  {
    key: 'videos',
    main: '{scheme}://www.mathnet.ru/php/presentation.phtml?option_lang={language}',
    aliases: ['{scheme}://www.mathnet.ru/rss/rssVideolibrary.phtml?option_lang={language}'],
  },
  {
    key: 'videos',
    main: '{scheme}://www.mathnet.ru/php/presentation.phtml',
    aliases: ['{scheme}://www.mathnet.ru/rss/rssVideolibrary.phtml'],
  },
  {
    key: 'home',
    main: '{scheme}://www.mathnet.ru/?option_lang={language}',
    aliases: ['{scheme}://www.mathnet.ru/rss/rssRecentIssues.phtml?option_lang={language}'],
  },
  {
    key: 'home',
    main: '{scheme}://www.mathnet.ru/',
    aliases: ['{scheme}://www.mathnet.ru/rss/rssRecentIssues.phtml'],
  },
])

export const mathnet = definePageUrls(pages, { checks, lenient: { trailingSlash: true } })
