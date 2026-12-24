import { isLocale } from 'trousse'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { exact: ['webtoons.com', 'www.webtoons.com', 'm.webtoons.com'] }

export const checks = { language: isLocale, titleNo: digitsRegex, episodeNo: digitsRegex }

// A series is named by `title_no` on its episode list and on the viewer of one episode.
const pages = urlRows([
  {
    key: 'canvas',
    main: '{scheme}://{host}/{language}/canvas/{name}/list?title_no={titleNo}',
  },
  {
    key: 'canvas',
    main: '{scheme}://{host}/{language}/canvas/{name}/{episode}/viewer?title_no={titleNo}&episode_no={episodeNo}',
  },
  {
    key: 'canvas',
    main: '{scheme}://{host}/{language}/canvas/{name}/{episode}/viewer?title_no={titleNo}',
  },
  {
    key: 'series',
    main: '{scheme}://{host}/{language}/{genre}/{name}/list?title_no={titleNo}',
  },
  {
    key: 'series',
    main: '{scheme}://{host}/{language}/{genre}/{name}/{episode}/viewer?title_no={titleNo}&episode_no={episodeNo}',
  },
  {
    key: 'series',
    main: '{scheme}://{host}/{language}/{genre}/{name}/{episode}/viewer?title_no={titleNo}',
  },
])

export const webtoons = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { trailingSlash: true, textCase: true },
})
