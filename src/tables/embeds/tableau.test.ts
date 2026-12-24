import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { tableau } from './tableau.js'

const embedCases: Array<EmbedCase> = [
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
  [
    'https://public.tableau.com/static/images/Bi/BillsData2025/FTEDash/1.png',
    'view',
    { prefix: 'Bi', workbook: 'BillsData2025', sheet: 'FTEDash', file: '1.png' },
  ],
  [
    'https://public.tableausoftware.com/static/images/Vi/ViewingBigDatawithaMap/PuttingBigDatainaMap/1_rss.png',
    'view',
    {
      prefix: 'Vi',
      workbook: 'ViewingBigDatawithaMap',
      sheet: 'PuttingBigDatainaMap',
      file: '1_rss.png',
    },
  ],
  [
    'https://publicrevizit.tableausoftware.com/static/images/Wo/WorldEnergy_3/Energy/1_rss.png',
    'view',
    { prefix: 'Wo', workbook: 'WorldEnergy_3', sheet: 'Energy', file: '1_rss.png' },
  ],
  [
    'http://public.tableau.com/static/images/In/IndustrialDevelopmentSubsidies_11-15/Dashboard1/1_rss.png',
    'view',
    {
      prefix: 'In',
      workbook: 'IndustrialDevelopmentSubsidies_11-15',
      sheet: 'Dashboard1',
      file: '1_rss.png',
    },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://public.tableau.com/VIEWS/WorldEnergy_3/Energy',
    'view',
    { workbook: 'WorldEnergy_3', sheet: 'Energy' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://public.tableau.com/views/BillsData2025/FTEDash/x',
  'https://public.tableau.com/x/views/BillsData2025/FTEDash',
  'https://public.tableau.com/profile/vizimpact#!/vizhome/HackerTeamClients-locationstatus',
  'https://public.tableau.com/profile/vizimpact#!/vizhome/HackerTeamClients-locationstatus/Sheet1/x',
  'https://public.tableau.com/gallery#!/vizhome/HackerTeamClients-locationstatus/Sheet1',
  'https://public.tableau.com/static/images/Bi/BillsData2025/FTEDash/1.png/x',
  'https://public.tableau.com/static/images/4X/4X5X3NKZQ/1_rss.png',
  'https://public.tableau.com/shared/8DK8H7Z7N?:display_count=yes',
  'https://evil.test/views/BillsData2025/FTEDash',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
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
  [
    'https://public.tableau.com/static/images/Bi/BillsData2025/FTEDash/1.png',
    'https://public.tableau.com/views/BillsData2025/FTEDash?:embed=y&:showVizHome=no',
  ],
  [
    'https://publicrevizit.tableausoftware.com/static/images/Wo/WorldEnergy_3/Energy/1_rss.png',
    'https://public.tableau.com/views/WorldEnergy_3/Energy?:embed=y&:showVizHome=no',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://public.tableau.com/VIEWS/WorldEnergy_3/Energy',
    'https://public.tableau.com/views/WorldEnergy_3/Energy?:embed=y&:showVizHome=no',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://public.tableau.com/views/WorldEnergy_3/Energy?:embed=y&:showVizHome=no',
    'https://public.tableau.com/views/WorldEnergy_3/Energy',
  ],
  [
    'https://public.tableau.com/app/profile/kelly/viz/WorldEnergy_3/Energy',
    'https://public.tableau.com/views/WorldEnergy_3/Energy',
  ],
]

describe('tableau', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(tableau, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(tableau.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(tableau, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(tableau.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(tableau, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(tableau, [value, expected], true)
    })
  })
})
