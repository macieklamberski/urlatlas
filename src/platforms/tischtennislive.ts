import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenants: ['tischtennislive.de'] }

// Next=0 lists the matches of the last 10 days and Next=1 those of the next 10 days.
const feeds = defineFeedUrls(
  'tischtennislive',
  [
    {
      key: 'group-results',
      main: '{scheme}://{host}/Export/Tischtennis/RSS.aspx?Typ=Gruppe&ID={group}&Next=0',
    },
    {
      key: 'group-fixtures',
      main: '{scheme}://{host}/Export/Tischtennis/RSS.aspx?Typ=Gruppe&ID={group}&Next=1',
    },
    {
      key: 'league-results',
      main: '{scheme}://{host}/Export/Tischtennis/RSS.aspx?Typ=Wett&ID={league}&Next=0',
    },
    {
      key: 'league-fixtures',
      main: '{scheme}://{host}/Export/Tischtennis/RSS.aspx?Typ=Wett&ID={league}&Next=1',
    },
    { key: 'news', main: '{scheme}://{host}/Export/RSS.aspx' },
    { key: 'dates', main: '{scheme}://{host}/Export/RSS_Termine.aspx' },
    { key: 'documents', main: '{scheme}://{host}/Export/RSS_Dokumente.aspx' },
    {
      key: 'tournaments',
      main: '{scheme}://{host}/Export/Tischtennis/RSS_Turniere.aspx',
    },
  ],
  // A group or league id is digits.
  {
    hosts: { tenants: hosts.tenants },
    checks: { group: digitsRegex, league: digitsRegex },
  },
)

export const tischtennislive = {
  hosts,
  feeds,
} satisfies Platform
