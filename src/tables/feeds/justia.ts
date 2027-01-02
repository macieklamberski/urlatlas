import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/justia.js'

const feeds = feedRows([
  {
    key: 'docket',
    main: '{scheme}://dockets.justia.com/docket/{state}/{court}/{caseNumber}/{docketId}/feed',
  },
  {
    key: 'docket',
    main: '{scheme}://dockets.justia.com/docket/circuit-courts/{court}/{caseNumber}/feed',
  },
])

export const justia = defineFeedUrls('justia', feeds, { checks })
