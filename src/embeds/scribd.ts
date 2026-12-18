import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// Every language host of scribd.com, as `fr.` and `de.`, serves the same routes, and so did `d.`,
// the host of the retired Flash viewer, which loaded from `d1.scribdassets.com`.
const embedHosts = { exact: ['d1.scribdassets.com'], subdomain: ['scribd.com'] }

// The parameters an embed keeps: the access key a private document opens only with, and the page
// reading starts on.
const documentQuery = '{?access_key,start_page}'

// The embed is `/embeds/{id}/content`. Before 2018 the embed sat at `/embeds/{id}` and the page
// at `/doc/{id}`, and the page is now `/document/{id}`, each read with or without a slug behind the
// id, and under `/mobile`, the mobile site's prefix. The Flash viewer, dead since 2020, named the
// same document in `document_id`, and the page it opened on in `page`, on Scribd's hosts and on
// `d1.scribdassets.com`. The other hosts of `scribdassets.com` serve document images on the same
// routes, so none of them reads.
const embeds = embedRows([
  {
    key: 'document',
    main: `https://www.scribd.com/embeds/{id}/content${documentQuery}`,
    aliases: [
      `{scheme}://{host}/embeds/{id}/content${documentQuery}`,
      `{scheme}://{host}/embeds/{id}${documentQuery}`,
      `{scheme}://{host}/document/{id}/{slug}${documentQuery}`,
      `{scheme}://{host}/document/{id}${documentQuery}`,
      `{scheme}://{host}/doc/{id}/{slug}${documentQuery}`,
      `{scheme}://{host}/doc/{id}${documentQuery}`,
      `{scheme}://{host}/mobile/embeds/{id}/content${documentQuery}`,
      `{scheme}://{host}/mobile/embeds/{id}${documentQuery}`,
      `{scheme}://{host}/mobile/document/{id}/{slug}${documentQuery}`,
      `{scheme}://{host}/mobile/document/{id}${documentQuery}`,
      `{scheme}://{host}/mobile/doc/{id}/{slug}${documentQuery}`,
      `{scheme}://{host}/mobile/doc/{id}${documentQuery}`,
      '{scheme}://{host}/ScribdViewer.swf?document_id={id}&page={start_page}{&access_key}',
      '{scheme}://{host}/ScribdViewer.swf?document_id={id}{&access_key}',
      'https://d1.scribdassets.com/ScribdViewer.swf?document_id={id}&page={start_page}{&access_key}',
      'https://d1.scribdassets.com/ScribdViewer.swf?document_id={id}{&access_key}',
    ],
    page: { main: 'https://www.scribd.com/document/{id}' },
  },
])

const embedOptions = {
  hosts: embedHosts,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const scribd = defineEmbedUrls(embeds, embedOptions)
