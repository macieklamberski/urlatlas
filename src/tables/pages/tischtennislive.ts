import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { tenant: ['tischtennislive.de'] }

export const checks = { group: digitsRegex, league: digitsRegex }

// A page links its group's or league's results feed, which names the group or the league.
const pages = urlRows([
  {
    key: 'group',
    main: '{scheme}://{host}/Export/Tischtennis/RSS.aspx?Typ=Gruppe&ID={group}',
  },
  {
    key: 'league',
    main: '{scheme}://{host}/Export/Tischtennis/RSS.aspx?Typ=Wett&ID={league}',
  },
  { key: 'association', main: '{scheme}://{host}{/tail*}{?L1,L2,L2P,L3,L3P,Gruppe}' },
])

export const tischtennislive = definePageUrls(pages, { hosts, checks, lenient: { textCase: true } })
