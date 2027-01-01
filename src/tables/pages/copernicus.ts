import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex, yearRegex } from '../../utils/urls.js'

export const hosts = { tenant: ['copernicus.org'] }

// A preprint is named by its journal, its year and its number, as `acp-2015-1016`.
const preprintRegex = /^[a-z]+-\d+-\d+$/i
const egusphereHostRegex = /^egusphere\.copernicus\.org$/

export const checks = {
  preprint: preprintRegex,
  year: yearRegex,
  volume: digitsRegex,
  firstPage: digitsRegex,
}

// A preprint up to 2014 is named by volume and page. EGUsphere files a preprint under the year it
// was posted, which can differ from the year in its id, and opens it without the year too. That
// page does not tell its feed, so it reads as the journal. An article has no feed of its own.
const pages = urlRows([
  {
    key: 'preprint',
    main: '{scheme}://{journal}.copernicus.org/preprints/{volume}/{firstPage}/{year}/',
    aliases: ['{scheme}://{journal}.copernicus.org/preprints/{volume}/{firstPage}/{year}{/tail*}'],
  },
  {
    key: 'preprint',
    main: '{scheme}://{host}/preprints/{year}/{preprint}/',
    aliases: ['{scheme}://{host}/preprints/{year}/{preprint}{/tail*}'],
  },
  {
    key: 'journal',
    main: '{scheme}://{host}/preprints/{preprint}/',
    aliases: ['{scheme}://{host}/preprints/{preprint}{/tail*}'],
    checks: { host: egusphereHostRegex },
  },
  {
    key: 'preprint',
    main: '{scheme}://{host}/preprints/{preprint}/',
    aliases: ['{scheme}://{host}/preprints/{preprint}{/tail*}'],
  },
  { key: 'journal', main: '{scheme}://{host}{/tail*}' },
])

export const copernicus = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { textCase: true },
})
