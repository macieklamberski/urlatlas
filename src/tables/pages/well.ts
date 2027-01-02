import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['people.well.com', 'well.com'] }

const checks = { page: /^.+-page\d+\.html$/ }

// The page of a topic needs the topic's title, so the feed of a topic reads as its conference.
const pages = urlRows([
  {
    key: 'topic',
    main: '{scheme}://people.well.com/conf/{conference}/topics/{topicId}/{page}',
    aliases: ['{scheme}://well.com/conf/{conference}/topics/{topicId}/{page}'],
  },
  {
    key: 'conference',
    main: '{scheme}://people.well.com/conf/{conference}/topics/',
    aliases: [
      '{scheme}://people.well.com/conf/{conference}{/tail*}',
      '{scheme}://well.com/conf/{conference}{/tail*}',
    ],
  },
])

export const well = definePageUrls(pages, { checks })
