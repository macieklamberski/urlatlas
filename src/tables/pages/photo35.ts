import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// The `.pro` site is in English and the `.ru` one in Russian, with the same photos and posts. The
// language hosts redirect to one of the two.
export const hosts = {
  exact: ['35photo.pro', '35photo.ru', 'en.35photo.pro', 'ru.35photo.pro', 'en.35photo.ru'],
}

// The feed of a user holds only a number and their page needs a username, so that feed reads as
// the home page.
const pages = urlRows([
  {
    key: 'home',
    main: '{scheme}://35photo.pro/',
    aliases: ['{scheme}://{host}/', '{scheme}://{host}/rss/user_{userId}.xml'],
  },
  {
    key: 'community',
    main: '{scheme}://35photo.pro/community_{communityId}/',
    aliases: [
      '{scheme}://{host}/community_{communityId}{/tail*}',
      '{scheme}://{host}/rss/community_{communityId}.xml',
    ],
  },
  {
    key: 'photo-of-the-day',
    main: '{scheme}://35photo.pro/rating/photo_day/',
    aliases: ['{scheme}://{host}/rating/photo_day{/tail*}', '{scheme}://{host}/rss/photo_day.xml'],
  },
  {
    key: 'new-photos',
    main: '{scheme}://35photo.pro/new/',
    aliases: [
      '{scheme}://{host}/new{/tail*}',
      '{scheme}://{host}/rss/photo_new.xml',
      '{scheme}://{host}/rss/',
    ],
  },
  {
    key: 'user',
    main: '{scheme}://35photo.pro/{username}/',
    aliases: ['{scheme}://{host}/{username}{/tail*}'],
  },
])

export const photo35 = definePageUrls(pages, { hosts, lenient: { trailingSlash: true } })
