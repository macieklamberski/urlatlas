import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// A form frames only with `embedded=true`: without it the form answers `frame-ancestors 'none'`.
// The account prefix `/u/{account}/` and the Workspace prefix `/a/{workspace}/` only pick the
// sign-in and serve the same form. A form reads every `entry.{question}` pair as a prefilled
// answer, under any question id, so the whole query stays.
const embeds = embedRows([
  {
    key: 'form',
    main: 'https://docs.google.com/forms/d/e/{id}/viewform?embedded=true{&query*}',
    aliases: [
      'https://docs.google.com/forms/u/{account}/d/e/{id}/viewform{?embedded,query*}',
      'https://docs.google.com/a/{workspace}/forms/d/e/{id}/viewform{?embedded,query*}',
      'https://docs.google.com/a/{workspace}/forms/u/{account}/d/e/{id}/viewform{?embedded,query*}',
    ],
    page: { main: 'https://docs.google.com/forms/d/e/{id}/viewform{?query*}' },
  },
  // A Drive file id answers 301 to the form's published id, which the server assigns.
  {
    key: 'file',
    main: 'https://docs.google.com/forms/d/{id}/viewform?embedded=true{&query*}',
    aliases: [
      'https://docs.google.com/forms/u/{account}/d/{id}/viewform{?embedded,query*}',
      'https://docs.google.com/a/{workspace}/forms/d/{id}/viewform{?embedded,query*}',
      'https://docs.google.com/a/{workspace}/forms/u/{account}/d/{id}/viewform{?embedded,query*}',
    ],
    page: { main: 'https://docs.google.com/forms/d/{id}/viewform{?query*}' },
  },
  // A form made before 2013 is framed by its key, which answers 301 to the form's file and maps
  // onto its id only there. The spreadsheet host serves the same keys.
  {
    key: 'formkey',
    main: 'https://docs.google.com/spreadsheet/embeddedform?formkey={formkey}{&query*}',
    aliases: [
      'https://docs.google.com/a/{workspace}/spreadsheet/embeddedform?formkey={formkey}{&query*}',
      'https://spreadsheets.google.com/spreadsheet/embeddedform?formkey={formkey}{&query*}',
      'https://spreadsheets.google.com/embeddedform?formkey={formkey}{&query*}',
      'https://spreadsheets0.google.com/embeddedform?formkey={formkey}{&query*}',
      'https://spreadsheets1.google.com/embeddedform?formkey={formkey}{&query*}',
      'https://spreadsheets.google.com/a/{workspace}/embeddedform?formkey={formkey}{&query*}',
      'https://spreadsheets.google.com/a/{workspace}/spreadsheet/embeddedform?formkey={formkey}{&query*}',
    ],
    page: {
      main: 'https://docs.google.com/spreadsheet/viewform?formkey={formkey}{&query*}',
      aliases: ['https://spreadsheets.google.com/viewform?formkey={formkey}{&query*}'],
    },
  },
  // An older frame names the form by the key of the sheet that takes its answers.
  {
    key: 'sheetkey',
    main: 'https://docs.google.com/spreadsheet/embeddedform?key={sheetkey}{&query*}',
    aliases: ['https://spreadsheets.google.com/embeddedform?key={sheetkey}{&query*}'],
    page: {
      main: 'https://docs.google.com/spreadsheet/viewform?key={sheetkey}{&query*}',
      aliases: ['https://spreadsheets.google.com/viewform?key={sheetkey}{&query*}'],
    },
  },
  // A short link names a form only through its redirect.
  {
    key: 'share',
    main: 'https://forms.gle/{code}',
    page: { main: 'https://forms.gle/{code}' },
  },
])

const embedOptions = {
  isQueryKept: false,
  isFragmentKept: false,
}

export const googleforms = defineEmbedUrls(embeds, embedOptions)
