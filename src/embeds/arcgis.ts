import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { hexRegex } from '../utils/urls.js'

// The portal answers 301 from `arcgis.com` onto `www.arcgis.com`. An organization's own host,
// `{org}.maps.arcgis.com`, serves the portal's embeds on the same paths. Story maps live on a host
// of their own.
const embedHosts = {
  exact: ['www.arcgis.com', 'storymaps.arcgis.com'],
  tenant: ['maps.arcgis.com'],
}

// A dashboard is an item id, hex, which tells it from the app shell `index.html` on its route.
const checks = { dashboardId: hexRegex }

// The start position Map Viewer reads.
const mapViewerQuery = '{&center,scale,level,locale}'
// The start position and navigation the classic embed reads, `marker` centring on a pin.
const classicEmbedQuery = '{&extent,center,level,marker,find,feature,locale}'
// The only start position the classic embed viewer reads.
const embedViewerQuery = '{&extent,locale}'

// Each web map embed is a row of its own, since Map Viewer refuses a web map saved before spec
// 2.0, which a classic carrier can hold. `configurableview` is what Map Viewer's iframe snippet
// writes: the map without the viewer's panels. The retired OnePane template answers 404 for every
// web map, and its `gcsextent` is the box the classic embed viewer reads as `extent`. The portal
// answers 404 to its paths in another case.
const embeds = embedRows([
  {
    key: 'webmap',
    main: `https://www.arcgis.com/apps/mapviewer/index.html?configurableview=true&webmap={id}${mapViewerQuery}`,
    aliases: [`{scheme}://{host}/apps/mapviewer/index.html?webmap={id}${mapViewerQuery}`],
    page: { main: 'https://www.arcgis.com/apps/mapviewer/index.html?webmap={id}' },
  },
  {
    key: 'webmap',
    variant: 'classicEmbed',
    main: `https://www.arcgis.com/apps/Embed/index.html?webmap={id}${classicEmbedQuery}`,
    aliases: [`{scheme}://{host}/apps/Embed/index.html?webmap={id}${classicEmbedQuery}`],
    page: { main: 'https://www.arcgis.com/home/webmap/embedViewer.html?webmap={id}' },
  },
  {
    key: 'webmap',
    variant: 'embedViewer',
    main: `https://www.arcgis.com/home/webmap/embedViewer.html?webmap={id}${embedViewerQuery}`,
    aliases: [
      `{scheme}://{host}/home/webmap/embedViewer.html?webmap={id}${embedViewerQuery}`,
      '{scheme}://{host}/home/webmap/templates/OnePane/basicviewer/embed.html?webmap={id}&gcsextent={extent}',
      '{scheme}://{host}/home/webmap/templates/OnePane/basicviewer/embed.html?webmap={id}',
    ],
    page: { main: 'https://www.arcgis.com/home/webmap/embedViewer.html?webmap={id}' },
  },
  {
    key: 'app',
    main: 'https://www.arcgis.com/apps/instant/{template}/index.html?appid={id}{&locale}',
    aliases: ['{scheme}://{host}/apps/instant/{template}/index.html?appid={id}{&locale}'],
    page: { main: 'https://www.arcgis.com/apps/instant/{template}/index.html?appid={id}' },
  },
  // The app shell names the dashboard in the fragment, with the dashboard's settings behind it
  // after a `?` or a second `#`, and the retired Operations Dashboard shell answers 301 onto it.
  {
    key: 'dashboard',
    main: 'https://www.arcgis.com/apps/dashboards/{dashboardId}{?locale}',
    aliases: [
      '{scheme}://{host}/apps/dashboards/index.html#/{dashboardId}?{settings}',
      '{scheme}://{host}/apps/dashboards/index.html#/{dashboardId}#{settings}',
      '{scheme}://{host}/apps/dashboards/index.html#/{dashboardId}',
      '{scheme}://{host}/apps/opsdashboard/index.html#/{dashboardId}?{settings}',
      '{scheme}://{host}/apps/opsdashboard/index.html#/{dashboardId}',
      '{scheme}://{host}/apps/dashboards/{dashboardId}{?locale}',
    ],
    page: { main: 'https://www.arcgis.com/apps/dashboards/{dashboardId}' },
  },
  // The route word serves the same story capitalized.
  {
    key: 'story',
    main: 'https://storymaps.arcgis.com/stories/{id}{?locale}',
    aliases: ['https://storymaps.arcgis.com/Stories/{id}{?locale}'],
    page: { main: 'https://storymaps.arcgis.com/stories/{id}' },
  },
  // `item` opens that item of a collection.
  {
    key: 'collection',
    main: 'https://storymaps.arcgis.com/collections/{id}{?item,locale}',
    page: { main: 'https://storymaps.arcgis.com/collections/{id}' },
  },
  // A page of an experience opens the experience on that page.
  {
    key: 'experience',
    main: 'https://experience.arcgis.com/experience/{id}/page/{page}{?locale}',
    page: { main: 'https://experience.arcgis.com/experience/{id}' },
  },
  {
    key: 'experience',
    main: 'https://experience.arcgis.com/experience/{id}{?locale}',
    page: { main: 'https://experience.arcgis.com/experience/{id}' },
  },
])

const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const arcgis = defineEmbedUrls(embeds, embedOptions)
