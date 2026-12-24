import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'
import { alphanumericRegex } from '../../utils/urls.js'

const checks = { id: alphanumericRegex }

// Every GIF is also an mp4 on the media hosts and on i.giphy.com, with or without its route.
const videos = urlRows([
  {
    key: 'gif',
    main: '{scheme}://media.giphy.com/media/{id}/giphy.mp4',
    aliases: [
      '{scheme}://{media}.giphy.com/media/{id}/giphy.mp4',
      '{scheme}://{media}.giphy.com/media/v1.{cid}/{id}/giphy.mp4',
      '{scheme}://i.giphy.com/{id}.mp4',
    ],
  },
])

const options = {
  checks,
  isQueryKept: false,
}

export const giphy = defineTable(videos, options)
