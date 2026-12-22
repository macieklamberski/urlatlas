import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// An account index, `/u/{account}/`, and a Workspace prefix, `/a/{workspace}/`, only pick the
// sign-in and serve the same sheet.
const checks = { account: digitsRegex }

// The parameters a sheet's frame keeps: the tab that shows, only that tab, and the cells that show.
const sheetQuery = '{?gid,single,range}'

// The same parameters behind the `output=html` a published sheet's link carries.
const pubQuery = '{&gid,single,range}'

// The parameter a chart's frame keeps: the chart the sheet holds.
const chartQuery = '{?oid}'

// `/spreadsheets/d/e/{publishedId}` names a sheet published to the web, which frames on its publish
// routes and answers 404 on `/edit` and `/preview`. `/spreadsheets/d/{id}` names it by its Drive
// file id, which frames on the publish routes once the sheet is published, and on `/preview` once
// it is shared. `/edit` draws the editor's chrome, and a bare `/spreadsheets/d/{id}` redirects to
// it, so both frame on `/preview`, where the tab a fragment names stays. `/pub` serves the document
// `/pubhtml` does, and a file under any `output` but `html`. The Visualization API's
// `gviz/chartiframe` frames a chart by its Drive file id as `pubchart` does. The route words answer
// 404 in capitals and with a trailing slash. A build writes the first route its values fill unless
// it selects a route's variant, as `preview` for a sheet that is shared and not published.
const embeds = embedRows([
  {
    key: 'sheet',
    variant: 'sheet',
    main: `https://docs.google.com/spreadsheets/d/e/{publishedId}/pubhtml/sheet${sheetQuery}`,
    aliases: [
      `https://docs.google.com/spreadsheets/u/{account}/d/e/{publishedId}/pubhtml/sheet${sheetQuery}`,
      `https://docs.google.com/a/{workspace}/spreadsheets/d/e/{publishedId}/pubhtml/sheet${sheetQuery}`,
    ],
    page: { main: 'https://docs.google.com/spreadsheets/d/e/{publishedId}/pubhtml' },
  },
  {
    key: 'sheet',
    variant: 'pubhtml',
    main: `https://docs.google.com/spreadsheets/d/e/{publishedId}/pubhtml${sheetQuery}`,
    aliases: [
      `https://docs.google.com/spreadsheets/u/{account}/d/e/{publishedId}/pubhtml${sheetQuery}`,
      `https://docs.google.com/a/{workspace}/spreadsheets/d/e/{publishedId}/pubhtml${sheetQuery}`,
      `https://docs.google.com/spreadsheets/d/e/{publishedId}/pub?output=html${pubQuery}`,
      `https://docs.google.com/spreadsheets/u/{account}/d/e/{publishedId}/pub?output=html${pubQuery}`,
      `https://docs.google.com/a/{workspace}/spreadsheets/d/e/{publishedId}/pub?output=html${pubQuery}`,
      `https://docs.google.com/spreadsheets/d/e/{publishedId}/pub${sheetQuery}`,
      `https://docs.google.com/spreadsheets/u/{account}/d/e/{publishedId}/pub${sheetQuery}`,
      `https://docs.google.com/a/{workspace}/spreadsheets/d/e/{publishedId}/pub${sheetQuery}`,
    ],
    page: { main: 'https://docs.google.com/spreadsheets/d/e/{publishedId}/pubhtml' },
  },
  {
    key: 'sheet',
    variant: 'sheet',
    main: `https://docs.google.com/spreadsheets/d/{id}/pubhtml/sheet${sheetQuery}`,
    aliases: [
      `https://docs.google.com/spreadsheets/u/{account}/d/{id}/pubhtml/sheet${sheetQuery}`,
      `https://docs.google.com/a/{workspace}/spreadsheets/d/{id}/pubhtml/sheet${sheetQuery}`,
    ],
    page: { main: 'https://docs.google.com/spreadsheets/d/{id}/pubhtml' },
  },
  {
    key: 'sheet',
    variant: 'pubhtml',
    main: `https://docs.google.com/spreadsheets/d/{id}/pubhtml${sheetQuery}`,
    aliases: [
      `https://docs.google.com/spreadsheets/u/{account}/d/{id}/pubhtml${sheetQuery}`,
      `https://docs.google.com/a/{workspace}/spreadsheets/d/{id}/pubhtml${sheetQuery}`,
      `https://docs.google.com/spreadsheets/d/{id}/pub?output=html${pubQuery}`,
      `https://docs.google.com/spreadsheets/u/{account}/d/{id}/pub?output=html${pubQuery}`,
      `https://docs.google.com/a/{workspace}/spreadsheets/d/{id}/pub?output=html${pubQuery}`,
      `https://docs.google.com/spreadsheets/d/{id}/pub${sheetQuery}`,
      `https://docs.google.com/spreadsheets/u/{account}/d/{id}/pub${sheetQuery}`,
      `https://docs.google.com/a/{workspace}/spreadsheets/d/{id}/pub${sheetQuery}`,
    ],
    page: { main: 'https://docs.google.com/spreadsheets/d/{id}/pubhtml' },
  },
  {
    key: 'sheet',
    variant: 'preview',
    main: `https://docs.google.com/spreadsheets/d/{id}/preview${sheetQuery}#gid={tab}`,
    aliases: [
      `https://docs.google.com/spreadsheets/d/{id}/edit${sheetQuery}#gid={tab}`,
      `https://docs.google.com/spreadsheets/d/{id}${sheetQuery}#gid={tab}`,
      `https://docs.google.com/spreadsheets/u/{account}/d/{id}/preview${sheetQuery}#gid={tab}`,
      `https://docs.google.com/a/{workspace}/spreadsheets/d/{id}/preview${sheetQuery}#gid={tab}`,
      `https://docs.google.com/spreadsheets/u/{account}/d/{id}/edit${sheetQuery}#gid={tab}`,
      `https://docs.google.com/a/{workspace}/spreadsheets/d/{id}/edit${sheetQuery}#gid={tab}`,
      `https://docs.google.com/spreadsheets/u/{account}/d/{id}${sheetQuery}#gid={tab}`,
      `https://docs.google.com/a/{workspace}/spreadsheets/d/{id}${sheetQuery}#gid={tab}`,
    ],
    page: { main: 'https://docs.google.com/spreadsheets/d/{id}/edit' },
  },
  {
    key: 'sheet',
    variant: 'preview',
    main: `https://docs.google.com/spreadsheets/d/{id}/preview${sheetQuery}`,
    aliases: [
      `https://docs.google.com/spreadsheets/d/{id}/edit${sheetQuery}`,
      `https://docs.google.com/spreadsheets/d/{id}${sheetQuery}`,
      `https://docs.google.com/spreadsheets/u/{account}/d/{id}/preview${sheetQuery}`,
      `https://docs.google.com/a/{workspace}/spreadsheets/d/{id}/preview${sheetQuery}`,
      `https://docs.google.com/spreadsheets/u/{account}/d/{id}/edit${sheetQuery}`,
      `https://docs.google.com/a/{workspace}/spreadsheets/d/{id}/edit${sheetQuery}`,
      `https://docs.google.com/spreadsheets/u/{account}/d/{id}${sheetQuery}`,
      `https://docs.google.com/a/{workspace}/spreadsheets/d/{id}${sheetQuery}`,
    ],
    page: { main: 'https://docs.google.com/spreadsheets/d/{id}/edit' },
  },
  {
    key: 'chart',
    variant: 'pubchart',
    main: `https://docs.google.com/spreadsheets/d/e/{publishedId}/pubchart${chartQuery}`,
    aliases: [
      `https://docs.google.com/spreadsheets/u/{account}/d/e/{publishedId}/pubchart${chartQuery}`,
      `https://docs.google.com/a/{workspace}/spreadsheets/d/e/{publishedId}/pubchart${chartQuery}`,
    ],
    page: { main: 'https://docs.google.com/spreadsheets/d/e/{publishedId}/pubhtml' },
  },
  {
    key: 'chart',
    variant: 'pubchart',
    main: `https://docs.google.com/spreadsheets/d/{id}/pubchart${chartQuery}`,
    aliases: [
      `https://docs.google.com/spreadsheets/u/{account}/d/{id}/pubchart${chartQuery}`,
      `https://docs.google.com/a/{workspace}/spreadsheets/d/{id}/pubchart${chartQuery}`,
    ],
    page: { main: 'https://docs.google.com/spreadsheets/d/{id}/pubhtml' },
  },
  {
    key: 'chart',
    variant: 'chartiframe',
    main: `https://docs.google.com/spreadsheets/d/{id}/gviz/chartiframe${chartQuery}`,
    aliases: [
      `https://docs.google.com/spreadsheets/u/{account}/d/{id}/gviz/chartiframe${chartQuery}`,
      `https://docs.google.com/a/{workspace}/spreadsheets/d/{id}/gviz/chartiframe${chartQuery}`,
    ],
    page: { main: 'https://docs.google.com/spreadsheets/d/{id}/pubhtml' },
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { ampersandEntity: true },
}

export const googlesheets = defineEmbedUrls(embeds, embedOptions)
