import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { tableau } from './tableau.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://public.tableau.com/views/WorldEnergy_3/Energy?:embed=y&:showVizHome=no',
    'view',
    { workbook: 'WorldEnergy_3', sheet: 'Energy' },
  ],
  [
    'https://public.tableau.com/views/WorldEnergy_3/Energy',
    'view',
    { workbook: 'WorldEnergy_3', sheet: 'Energy' },
  ],
  [
    'https://public.tableausoftware.com/views/HDIWorldHumanDevIndex/HDI?:embed=y&:display_count=no',
    'view',
    { workbook: 'HDIWorldHumanDevIndex', sheet: 'HDI' },
  ],
  [
    'https://public.tableau.com/app/profile/kelly/viz/WorldEnergy_3/Energy',
    'view',
    { profile: 'kelly', workbook: 'WorldEnergy_3', sheet: 'Energy' },
  ],
  [
    'https://public.tableau.com/profile/vizimpact#!/vizhome/HackerTeamClients-locationstatus/Sheet1',
    'view',
    { profile: 'vizimpact', workbook: 'HackerTeamClients-locationstatus', sheet: 'Sheet1' },
  ],
  [
    'https://public.tableau.com/profile/fabian.prideaux#!/vizhome/ARCDPAnalysis/ARCDPAnalysis?:showVizHome=no&:embed=true',
    'view',
    {
      profile: 'fabian.prideaux',
      workbook: 'ARCDPAnalysis',
      sheet: 'ARCDPAnalysis',
      query: ':showVizHome=no&:embed=true',
    },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://public.tableau.com/VIEWS/WorldEnergy_3/Energy',
    'view',
    { workbook: 'WorldEnergy_3', sheet: 'Energy' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://public.tableau.com/views/BillsData2025/FTEDash/x',
  'https://public.tableau.com/x/views/BillsData2025/FTEDash',
  'https://public.tableau.com/profile/vizimpact#!/vizhome/HackerTeamClients-locationstatus',
  'https://public.tableau.com/profile/vizimpact#!/vizhome/HackerTeamClients-locationstatus/Sheet1/x',
  'https://public.tableau.com/gallery#!/vizhome/HackerTeamClients-locationstatus/Sheet1',
  'https://public.tableau.com/static/images/Bi/BillsData2025/FTEDash/1.png',
  'https://public.tableau.com/shared/8DK8H7Z7N?:display_count=yes',
  'https://evil.test/views/BillsData2025/FTEDash',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://public.tableau.com/views/Tooltippin/FormattedDash?:embed=y&:display_count=yes&:showTabs=y&utm_source=example',
    'https://public.tableau.com/views/Tooltippin/FormattedDash?:embed=y&:showVizHome=no',
  ],
  [
    'https://public.tableau.com/views/AfricanSlaveTrade/AfricanSlaveTradeintheAmericas?:showVizHome=no',
    'https://public.tableau.com/views/AfricanSlaveTrade/AfricanSlaveTradeintheAmericas?:embed=y&:showVizHome=no',
  ],
  [
    'https://public.tableausoftware.com/views/HDIWorldHumanDevIndex/HDI?:embed=y&:display_count=no',
    'https://public.tableau.com/views/HDIWorldHumanDevIndex/HDI?:embed=y&:showVizHome=no',
  ],
  [
    'https://public.tableau.com/app/profile/kelly/viz/WorldEnergy_3/Energy',
    'https://public.tableau.com/views/WorldEnergy_3/Energy?:embed=y&:showVizHome=no',
  ],
  [
    'https://public.tableau.com/profile/fabian.prideaux#!/vizhome/ARCDPAnalysis/ARCDPAnalysis?:showVizHome=no&:embed=true',
    'https://public.tableau.com/views/ARCDPAnalysis/ARCDPAnalysis?:embed=y&:showVizHome=no',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://public.tableau.com/VIEWS/WorldEnergy_3/Energy',
    'https://public.tableau.com/views/WorldEnergy_3/Energy?:embed=y&:showVizHome=no',
  ],
]

describe('tableau', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(tableau, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(tableau.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(tableau, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(tableau, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(tableau, [value, expected], true)
    })
  })
})
