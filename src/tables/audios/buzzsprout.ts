import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'
import { digitsRegex, dotlessRegex } from '../../utils/urls.js'
import { hosts, checks as platformChecks } from '../pages/buzzsprout.js'

const checks = { ...platformChecks, episodeId: digitsRegex, slug: dotlessRegex }

// An episode's mp3 sits beside its page, with or without `episodes/` and the page's slug. The
// spelling with `episodes/`, which Buzzsprout's own feeds write, reaches the file in one redirect
// and the one without in two. An empty slug keeps its hyphen, as `{episodeId}-.mp3`.
const audios = urlRows([
  {
    key: 'episode',
    main: '{scheme}://www.buzzsprout.com/{podcastId}/episodes/{episodeId}.mp3',
    aliases: [
      '{scheme}://{host}/{podcastId}/{episodeId}.mp3',
      '{scheme}://{host}/{podcastId}/{episodeId}-{slug}.mp3',
      '{scheme}://{host}/{podcastId}/{episodeId}-.mp3',
      '{scheme}://{host}/{podcastId}/episodes/{episodeId}.mp3',
      '{scheme}://{host}/{podcastId}/episodes/{episodeId}-{slug}.mp3',
      '{scheme}://{host}/{podcastId}/episodes/{episodeId}-.mp3',
    ],
  },
])

const options = {
  hosts,
  checks,
  isQueryKept: false,
}

export const buzzsprout = defineTable(audios, options)
