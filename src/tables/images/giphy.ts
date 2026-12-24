import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'
import { alphanumericRegex } from '../../utils/urls.js'

const checks = { id: alphanumericRegex }

// Every GIF is a file on the media hosts and on i.giphy.com, with or without its route.
const images = urlRows([
  {
    key: 'gif',
    main: '{scheme}://media.giphy.com/media/{id}/giphy.gif',
    aliases: [
      '{scheme}://{media}.giphy.com/media/{id}/giphy.gif',
      '{scheme}://{media}.giphy.com/media/v1.{cid}/{id}/giphy.gif',
      '{scheme}://i.giphy.com/{id}.gif',
    ],
  },
])

const options = {
  checks,
  isQueryKept: false,
}

export const giphy = defineTable(images, options)
