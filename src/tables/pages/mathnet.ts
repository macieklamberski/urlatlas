import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['www.mathnet.ru', 'mathnet.ru'] }

const languageRegex = /^(?:eng|rus)$/
// A journal is named in letters alone, where a page of another kind ends in a number, as
// `/person11916`.
const journalRegex = /^[a-z]{2,}$/i

export const checks = { journal: journalRegex, option_lang: languageRegex }

// A page without a language is Russian. The home page is also linked as `/eng`, so it reads before
// the journals, and the feed it shares with them after.
const pages = urlRows([
  {
    key: 'home',
    main: '{scheme}://www.mathnet.ru/{?option_lang}',
    aliases: [
      '{scheme}://www.mathnet.ru/index.phtml{?option_lang}',
      '{scheme}://www.mathnet.ru/eng',
      '{scheme}://www.mathnet.ru/rus',
    ],
  },
  {
    key: 'journal',
    main: '{scheme}://www.mathnet.ru/php/journal.phtml?jrnid={journal}{&option_lang}',
    aliases: [
      '{scheme}://www.mathnet.ru/php/archive.phtml?jrnid={journal}{&option_lang}',
      '{scheme}://www.mathnet.ru/php/contents.phtml?jrnid={journal}{&option_lang}',
      '{scheme}://www.mathnet.ru/php/currentissue.phtml?jrnid={journal}{&option_lang}',
      '{scheme}://www.mathnet.ru/rss/rssLastIssue.phtml?jrnid={journal}{&option_lang}',
      '{scheme}://www.mathnet.ru/rss/rssRecentIssues.phtml?jrnid={journal}{&option_lang}',
      '{scheme}://www.mathnet.ru/{option_lang}/{journal}',
      '{scheme}://www.mathnet.ru/{journal}',
    ],
  },
  {
    key: 'conferences',
    main: '{scheme}://www.mathnet.ru/php/conference.phtml{?option_lang}',
    aliases: ['{scheme}://www.mathnet.ru/rss/rssConference.phtml{?option_lang}'],
  },
  {
    key: 'seminars',
    main: '{scheme}://www.mathnet.ru/php/seminars.phtml{?option_lang}',
    aliases: ['{scheme}://www.mathnet.ru/rss/rssSeminars.phtml{?option_lang}'],
  },
  {
    key: 'videos',
    main: '{scheme}://www.mathnet.ru/php/presentation.phtml{?option_lang}',
    aliases: ['{scheme}://www.mathnet.ru/rss/rssVideolibrary.phtml{?option_lang}'],
  },
  {
    key: 'home',
    main: '{scheme}://www.mathnet.ru/{?option_lang}',
    aliases: ['{scheme}://www.mathnet.ru/rss/rssRecentIssues.phtml{?option_lang}'],
  },
])

export const mathnet = definePageUrls(pages, { checks, lenient: { trailingSlash: true } })
