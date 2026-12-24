import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { arcgis } from './arcgis.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://www.arcgis.com/apps/mapviewer/index.html?configurableview=true&webmap=02b63130e0ad4462a904215858213ee7',
    'webmap',
    { id: '02b63130e0ad4462a904215858213ee7' },
  ],
  [
    'https://www.arcgis.com/apps/mapviewer/index.html?webmap=02b63130e0ad4462a904215858213ee7&level=12',
    'webmap',
    {
      scheme: 'https',
      host: 'www.arcgis.com',
      id: '02b63130e0ad4462a904215858213ee7',
      level: '12',
    },
  ],
  [
    'https://www.arcgis.com/apps/Embed/index.html?webmap=84a606bfb3d848c69ca61321f3ac2e9f&center=-0.1985,51.5554&level=11',
    'webmap',
    { id: '84a606bfb3d848c69ca61321f3ac2e9f', center: '-0.1985,51.5554', level: '11' },
  ],
  [
    'https://sonomaopenspace.maps.arcgis.com/apps/Embed/index.html?webmap=62bf87f7b2f64f15b48491d39242f4d7',
    'webmap',
    {
      scheme: 'https',
      host: 'sonomaopenspace.maps.arcgis.com',
      id: '62bf87f7b2f64f15b48491d39242f4d7',
    },
  ],
  [
    'https://www.arcgis.com/home/webmap/embedViewer.html?webmap=115bdac4334d46ef86b6414ab63b260a&extent=-139.4316,18.7911,-62.2896,55.2527',
    'webmap',
    { id: '115bdac4334d46ef86b6414ab63b260a', extent: '-139.4316,18.7911,-62.2896,55.2527' },
  ],
  [
    'https://www.arcgis.com/home/webmap/templates/OnePane/basicviewer/embed.html?webmap=9b6a2497b3d84aeb95633a58560025ee&gcsextent=-86.1328,-74.9594,180,81.6214',
    'webmap',
    {
      scheme: 'https',
      host: 'www.arcgis.com',
      id: '9b6a2497b3d84aeb95633a58560025ee',
      extent: '-86.1328,-74.9594,180,81.6214',
    },
  ],
  [
    'https://www.arcgis.com/apps/instant/basic/index.html?appid=6b81ccb18d40497d879207d291dcc966',
    'app',
    { template: 'basic', id: '6b81ccb18d40497d879207d291dcc966' },
  ],
  [
    'https://www.arcgis.com/apps/dashboards/bda7594740fd40299423467b48e9ecf6',
    'dashboard',
    { dashboardId: 'bda7594740fd40299423467b48e9ecf6' },
  ],
  [
    'https://gisanddata.maps.arcgis.com/apps/opsdashboard/index.html#/bda7594740fd40299423467b48e9ecf6',
    'dashboard',
    {
      scheme: 'https',
      host: 'gisanddata.maps.arcgis.com',
      dashboardId: 'bda7594740fd40299423467b48e9ecf6',
    },
  ],
  [
    'https://storymaps.arcgis.com/stories/ec8a4b675cac476380df910304a47547',
    'story',
    { id: 'ec8a4b675cac476380df910304a47547' },
  ],
  [
    'https://storymaps.arcgis.com/collections/984d18ba39934a2095bb793b28ad697e?item=2',
    'collection',
    { id: '984d18ba39934a2095bb793b28ad697e', item: '2' },
  ],
  [
    'https://experience.arcgis.com/experience/ebec3698f7a94be5a43e9370f2f5015a',
    'experience',
    { id: 'ebec3698f7a94be5a43e9370f2f5015a' },
  ],
  [
    'https://experience.arcgis.com/experience/ebec3698f7a94be5a43e9370f2f5015a/page/Page-1',
    'experience',
    { id: 'ebec3698f7a94be5a43e9370f2f5015a', page: 'Page-1' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://arcgis.com/apps/dashboards/bda7594740fd40299423467b48e9ecf6',
    'dashboard',
    { dashboardId: 'bda7594740fd40299423467b48e9ecf6' },
  ],
  [
    'https://experience.arcgis.com/experience/ebec3698f7a94be5a43e9370f2f5015a/',
    'experience',
    { id: 'ebec3698f7a94be5a43e9370f2f5015a' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://www.arcgis.com/apps/dashboards/index.html',
  'https://www.arcgis.com/apps/embed/index.html?webmap=62bf87f7b2f64f15b48491d39242f4d7',
  'https://www.arcgis.com/apps/Embed/index.html?appid=62bf87f7b2f64f15b48491d39242f4d7',
  'https://www.arcgis.com/apps/instant/basic/index.html?webmap=62bf87f7b2f64f15b48491d39242f4d7',
  'https://www.arcgis.com/sharing/rest/content/items/62bf87f7b2f64f15b48491d39242f4d7/data',
  'https://storymaps.arcgis.com/stories',
  'https://storymaps.arcgis.com/stories/ec8a4b675cac476380df910304a47547/edit',
  'https://experience.arcgis.com/stories/ec8a4b675cac476380df910304a47547',
  'https://js.arcgis.com/apps/dashboards/bda7594740fd40299423467b48e9ecf6',
  'https://evil.test/apps/Embed/index.html?webmap=62bf87f7b2f64f15b48491d39242f4d7',
  'https://www.arcgis.com.evil.test/apps/dashboards/bda7594740fd40299423467b48e9ecf6',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://storymaps.arcgis.com/Stories/ec8a4b675cac476380df910304a47547',
    'https://storymaps.arcgis.com/stories/ec8a4b675cac476380df910304a47547',
  ],
  [
    'https://www.arcgis.com/apps/mapviewer/index.html?webmap=02b63130e0ad4462a904215858213ee7',
    'https://www.arcgis.com/apps/mapviewer/index.html?configurableview=true&webmap=02b63130e0ad4462a904215858213ee7',
  ],
  [
    'https://www.arcgis.com/apps/Embed/index.html?webmap=84a606bfb3d848c69ca61321f3ac2e9f&center=-0.1985,51.5554&level=11&zoom=true&scale=true',
    'https://www.arcgis.com/apps/Embed/index.html?webmap=84a606bfb3d848c69ca61321f3ac2e9f&center=-0.1985,51.5554&level=11',
  ],
  [
    'http://carto.maps.arcgis.com/home/webmap/embedViewer.html?webmap=115bdac4334d46ef86b6414ab63b260a&extent=-139.4316,18.7911,-62.2896,55.2527&zoom=true',
    'https://www.arcgis.com/home/webmap/embedViewer.html?webmap=115bdac4334d46ef86b6414ab63b260a&extent=-139.4316,18.7911,-62.2896,55.2527',
  ],
  [
    'http://www.arcgis.com/home/webmap/templates/OnePane/basicviewer/embed.html?webmap=9b6a2497b3d84aeb95633a58560025ee&gcsextent=-86.1328,-74.9594,180,81.6214&displayslider=true',
    'https://www.arcgis.com/home/webmap/embedViewer.html?webmap=9b6a2497b3d84aeb95633a58560025ee&extent=-86.1328,-74.9594,180,81.6214',
  ],
  [
    'https://carto.maps.arcgis.com/apps/instant/basic/index.html?appid=f3be57b7a5f94e5c82e6039efa48e6b3&locale=es',
    'https://www.arcgis.com/apps/instant/basic/index.html?appid=f3be57b7a5f94e5c82e6039efa48e6b3&locale=es',
  ],
  [
    'https://www.arcgis.com/apps/opsdashboard/index.html#/bda7594740fd40299423467b48e9ecf6?mobile=false',
    'https://www.arcgis.com/apps/dashboards/bda7594740fd40299423467b48e9ecf6',
  ],
  [
    'https://www.arcgis.com/apps/dashboards/index.html#/bda7594740fd40299423467b48e9ecf6#home',
    'https://www.arcgis.com/apps/dashboards/bda7594740fd40299423467b48e9ecf6',
  ],
  [
    'https://storymaps.arcgis.com/collections/984d18ba39934a2095bb793b28ad697e?item=2&header=false',
    'https://storymaps.arcgis.com/collections/984d18ba39934a2095bb793b28ad697e?item=2',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://arcgis.com/apps/mapviewer/index.html?configurableview=true&webmap=02b63130e0ad4462a904215858213ee7&theme=dark&center=-118.62,37.21&scale=36111.9',
    'https://www.arcgis.com/apps/mapviewer/index.html?configurableview=true&webmap=02b63130e0ad4462a904215858213ee7&center=-118.62,37.21&scale=36111.9',
  ],
  [
    'https://storymaps.arcgis.com/stories/ec8a4b675cac476380df910304a47547/',
    'https://storymaps.arcgis.com/stories/ec8a4b675cac476380df910304a47547',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'http://carto.maps.arcgis.com/home/webmap/embedViewer.html?webmap=115bdac4334d46ef86b6414ab63b260a&extent=-139.4316,18.7911,-62.2896,55.2527',
    'https://www.arcgis.com/home/webmap/embedViewer.html?webmap=115bdac4334d46ef86b6414ab63b260a',
  ],
  [
    'https://www.arcgis.com/apps/instant/basic/index.html?appid=6b81ccb18d40497d879207d291dcc966&locale=es',
    'https://www.arcgis.com/apps/instant/basic/index.html?appid=6b81ccb18d40497d879207d291dcc966',
  ],
  [
    'https://www.arcgis.com/apps/dashboards/bda7594740fd40299423467b48e9ecf6',
    'https://www.arcgis.com/apps/dashboards/bda7594740fd40299423467b48e9ecf6',
  ],
  [
    'https://storymaps.arcgis.com/stories/ec8a4b675cac476380df910304a47547?locale=de',
    'https://storymaps.arcgis.com/stories/ec8a4b675cac476380df910304a47547',
  ],
  [
    'https://storymaps.arcgis.com/collections/984d18ba39934a2095bb793b28ad697e?item=2',
    'https://storymaps.arcgis.com/collections/984d18ba39934a2095bb793b28ad697e',
  ],
  [
    'https://experience.arcgis.com/experience/ebec3698f7a94be5a43e9370f2f5015a',
    'https://experience.arcgis.com/experience/ebec3698f7a94be5a43e9370f2f5015a',
  ],
  [
    'https://www.arcgis.com/apps/mapviewer/index.html?configurableview=true&webmap=02b63130e0ad4462a904215858213ee7&level=12',
    'https://www.arcgis.com/apps/mapviewer/index.html?webmap=02b63130e0ad4462a904215858213ee7',
  ],
  [
    'https://www.arcgis.com/apps/Embed/index.html?webmap=5179ec6c47cf4fbb8ac31f6476b31203&extent=-1,-1,1,1',
    'https://www.arcgis.com/home/webmap/embedViewer.html?webmap=5179ec6c47cf4fbb8ac31f6476b31203',
  ],
  [
    'https://experience.arcgis.com/experience/2cf7ebbe492f401db826cb21eae9bfae/page/Page-1',
    'https://experience.arcgis.com/experience/2cf7ebbe492f401db826cb21eae9bfae',
  ],
]

describe('arcgis', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(arcgis, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(arcgis.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(arcgis, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(arcgis.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(arcgis, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(arcgis, [value, expected], true)
    })
  })
})
