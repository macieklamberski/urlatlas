import { startsWithAnyOf } from 'trousse'
import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { digitsRegex, getBrandDomainCheck } from '../../utils/urls.js'

// The form host on jotform.com, .ca, .co, .me and .us, and on the regional and legacy
// jotformeu.com, jotformpro.com and jotformz.com, all serving the same form ids.
const brandDomainCheck = getBrandDomainCheck(['jotform', 'jotformeu', 'jotformpro', 'jotformz'])

const isFormHost = (host: string): boolean => {
  return startsWithAnyOf(host, 'form.') && brandDomainCheck(host.slice(host.indexOf('.') + 1))
}

// The page hosts only, since `files.jotform.com` and other subdomains serve uploads. The EU and
// HIPAA hosts serve the forms of every account.
const embedHosts = {
  exact: [
    isFormHost,
    'eu.jotform.com',
    'hipaa.jotform.com',
    'italian.jotform.com',
    'oembed.jotform.com',
    'pci.jotform.com',
    'www.jotform.com',
  ],
}

// A form id is digits, which tells a form from the `form` and `jsform` route words.
const checks = { id: digitsRegex }

// The form serves at the bare id and at `/form/{id}`, and the inline loader `/jsform/{id}`
// writes it in place.
const embeds = embedRows([
  {
    key: 'form',
    main: 'https://form.jotform.com/{id}{?query*}',
    aliases: [
      '{scheme}://{host}/{id}{?query*}',
      '{scheme}://{host}/form/{id}{?query*}',
      '{scheme}://{host}/jsform/{id}{?query*}',
    ],
  },
])

// The form reads any query pair as a prefilled answer, so a form keeps every pair.
const embedOptions = {
  hosts: embedHosts,
  checks,
  isFragmentKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const jotform = defineEmbedUrls(embeds, embedOptions)
