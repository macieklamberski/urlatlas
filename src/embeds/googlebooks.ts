import { startsWithAnyOf } from 'trousse'
import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { getBrandDomainCheck } from '../utils/urls.js'

// Google serves the viewer from every country domain it runs, as books.google.de and
// books.google.co.uk, and the volume ID is the same on all of them.
const countryDomainCheck = getBrandDomainCheck('google')

const isViewerHost = (host: string): boolean => {
  return startsWithAnyOf(host, 'books.') && countryDomainCheck(host.slice(host.indexOf('.') + 1))
}

const embedHosts = { exact: [isViewerHost] }

// The viewer frames a volume with `output=embed`, and the volume's page refuses framing. The
// viewer keeps the page it opens on and the search whose terms it highlights. books.google.com
// answers 302 to the reader's own country domain, which plays the same volume. The viewer answers
// 404 to its route word in capitals.
const embeds = embedRows([
  {
    key: 'volume',
    main: 'https://books.google.com/books?id={id}&output=embed{&pg,dq,q,vq}',
    aliases: [
      '{scheme}://{host}/books?id={id}&output=embed{&pg,dq,q,vq}',
      '{scheme}://{host}/books?id={id}{&pg,dq,q,vq}',
    ],
    page: { main: 'https://books.google.com/books?id={id}{&pg}' },
  },
])

const embedOptions = {
  hosts: embedHosts,
  isQueryKept: false,
  lenient: { textCase: true },
}

export const googlebooks = defineEmbedUrls(embeds, embedOptions)
