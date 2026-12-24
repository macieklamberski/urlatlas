import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// A publication serves its notes on its own label, as `biz.note.com`, and `note.mu` is note's
// former domain.
const embedHosts = { exact: ['note.mu'], tenant: ['note.com'] }

// The embed is `/embed/notes/{note}`, and answers 200 with an empty shell for a made-up id. A
// note's page, under its author or its publication, and `/notes/{note}`, which answers 301 to the
// author's page, name the same note. note.mu answers 301 to the same path on note.com.
const embeds = embedRows([
  {
    key: 'note',
    main: 'https://note.com/embed/notes/{note}',
    aliases: [
      'https://note.mu/embed/notes/{note}',
      'https://note.com/{username}/n/{note}',
      'https://note.com/{username}/n/{note}/{page}',
      'https://note.mu/{username}/n/{note}',
      'https://note.mu/{username}/n/{note}/{page}',
      '{scheme}://{host}/n/{note}',
    ],
    page: { main: 'https://note.com/notes/{note}' },
  },
])

const embedOptions = {
  hosts: embedHosts,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const note = defineEmbedUrls(embeds, embedOptions)
