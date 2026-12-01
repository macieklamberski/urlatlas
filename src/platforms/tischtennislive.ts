import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenant: ['tischtennislive.de'] }

const checks = { group: digitsRegex, league: digitsRegex }

// Next=0 lists the matches of the last 10 days and Next=1 those of the next 10 days.
const feeds = feedRows([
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
])

// A page links its group's or league's results feed, which names the group or the league.
const pages = pageRows([
  {
    key: 'group',
    main: '{scheme}://{host}/Export/Tischtennis/RSS.aspx?Typ=Gruppe&ID={group}',
  },
  {
    key: 'league',
    main: '{scheme}://{host}/Export/Tischtennis/RSS.aspx?Typ=Wett&ID={league}',
  },
  { key: 'association', main: '{scheme}://{host}{/tail*}' },
])

export const tischtennisliveFeeds = defineFeedUrls('tischtennislive', feeds, { hosts, checks })

export const tischtennislivePages = definePageUrls(pages, { hosts, checks })

export const tischtennislive = definePlatform({
  hosts,
  feeds: tischtennisliveFeeds,
  pages: tischtennislivePages,
})
