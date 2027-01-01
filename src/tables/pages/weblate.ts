import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// A view other than the page of a project puts its own word in front of the same path, as
// `/translate/{project}/{component}/{language}/`.
const pages = urlRows([
  {
    key: 'language',
    main: '{scheme}://{host}/languages/{language}/',
    aliases: [
      '{scheme}://{host}/changes/browse/-/-/{language}/',
      '{scheme}://{host}/exports/rss/language/{language}/',
      '{scheme}://{host}/exports/rss/-/-/{language}/',
    ],
  },
  {
    key: 'project-language',
    main: '{scheme}://{host}/projects/{project}/-/{language}/',
    aliases: [
      '{scheme}://{host}/languages/{language}/{project}/',
      '{scheme}://{host}/engage/{project}/-/{language}/',
      '{scheme}://{host}/translate/{project}/-/{language}/',
      '{scheme}://{host}/browse/{project}/-/{language}/',
      '{scheme}://{host}/zen/{project}/-/{language}/',
      '{scheme}://{host}/search/{project}/-/{language}/',
      '{scheme}://{host}/changes/browse/{project}/-/{language}/',
      '{scheme}://{host}/exports/rss/{project}/-/{language}/',
    ],
  },
  {
    key: 'project',
    main: '{scheme}://{host}/projects/{project}/',
    aliases: [
      '{scheme}://{host}/engage/{project}/',
      '{scheme}://{host}/translate/{project}/',
      '{scheme}://{host}/browse/{project}/',
      '{scheme}://{host}/zen/{project}/',
      '{scheme}://{host}/search/{project}/',
      '{scheme}://{host}/changes/browse/{project}/',
      '{scheme}://{host}/exports/rss/{project}/',
    ],
  },
  {
    key: 'component',
    main: '{scheme}://{host}/projects/{project}{/component*}/',
    aliases: [
      '{scheme}://{host}/engage/{project}{/component*}/',
      '{scheme}://{host}/translate/{project}{/component*}/',
      '{scheme}://{host}/browse/{project}{/component*}/',
      '{scheme}://{host}/zen/{project}{/component*}/',
      '{scheme}://{host}/search/{project}{/component*}/',
      '{scheme}://{host}/changes/browse/{project}{/component*}/',
      '{scheme}://{host}/exports/rss/{project}{/component*}/',
    ],
  },
  { key: 'home', main: '{scheme}://{host}{/tail*}' },
])

export const weblate = definePageUrls(pages, { lenient: { trailingSlash: true } })
