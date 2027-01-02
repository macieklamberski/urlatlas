import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// A view of several projects writes a dash for the project, as `/search/-/-/{language}/`.
const isProject = (project: string): boolean => {
  return project !== '-'
}

const checks = { project: isProject }

// A view other than the page of a project puts its own word in front of the same path, as
// `/translate/{project}/{component}/{language}/`.
const pages = urlRows([
  {
    key: 'language',
    main: '{scheme}://{host}/languages/{language}/',
    aliases: [
      '{scheme}://{host}/changes/browse/-/-/{language}/',
      '{scheme}://{host}/search/-/-/{language}/',
      '{scheme}://{host}/checks/{check}/-/-/{language}/',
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
      '{scheme}://{host}/checks/{check}/{project}/-/{language}/',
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
      '{scheme}://{host}/checks/{check}/{project}/',
      '{scheme}://{host}/widgets/{project}/',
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
      '{scheme}://{host}/checks/{check}/{project}{/component*}/',
      '{scheme}://{host}/matrix/{project}{/component*}/',
      '{scheme}://{host}/screenshots/{project}{/component*}/',
      '{scheme}://{host}/changes/browse/{project}{/component*}/',
      '{scheme}://{host}/exports/rss/{project}{/component*}/',
    ],
  },
  { key: 'home', main: '{scheme}://{host}{/tail*}' },
])

export const weblate = definePageUrls(pages, { checks, lenient: { trailingSlash: true } })
