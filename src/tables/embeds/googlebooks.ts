import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { getBrandDomainCheck } from '../../utils/urls.js'

// Google serves the viewer from every country domain it runs, as books.google.de and
// books.google.co.uk, and the volume ID is the same on all of them. The search host serves the
// newer page of a volume, `/books/edition/`, on every country domain too.
const embedHosts = { exact: [getBrandDomainCheck('google', { subdomains: ['books', 'www'] })] }

// The viewer frames a volume with `output=embed`, and the volume's page refuses framing. The
// viewer keeps the page it opens on, the search whose terms it highlights and its language, `hl`.
// books.google.com answers 302 to the reader's own country domain, which plays the same volume. The
// viewer answers 404 to its route word in capitals. The `edition` and `about` pages name the volume
// behind a title the server ignores.
const embeds = embedRows([
  {
    key: 'volume',
    main: 'https://books.google.com/books?id={id}&output=embed{&pg,dq,q,vq,hl}',
    aliases: [
      '{scheme}://{host}/books?id={id}&output=embed{&pg,dq,q,vq,hl}',
      '{scheme}://{host}/books?id={id}{&pg,dq,q,vq,hl}',
    ],
    page: {
      main: 'https://books.google.com/books?id={id}{&pg,hl}',
      aliases: [
        '{scheme}://{host}/books/edition/{title}/{id}{?pg,dq,q,vq,hl}',
        '{scheme}://{host}/books/about/{title}.html?id={id}{&pg,dq,q,vq,hl}',
      ],
    },
  },
])

const embedOptions = {
  hosts: embedHosts,
  isQueryKept: false,
  lenient: { textCase: true },
}

export const googlebooks = defineEmbedUrls(embeds, embedOptions)
