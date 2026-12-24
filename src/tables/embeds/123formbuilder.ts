import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// 123ContactForm is the platform's former name, and its www host answers 301 to the same paths on
// 123formbuilder.com. The form host serves the older routes too.
const hosts = {
  exact: ['www.123formbuilder.com', 'form.123formbuilder.com', 'www.123contactform.com'],
}

// A form id is a number, which keeps the older routes on the form host from reading as one.
const checks = { id: digitsRegex }

// The form page is the frame the embed snippet writes. The older iframe snippet's
// `my-contact-form-{id}.html`, with or without the account in front of the id, answers 301 from
// www to the form host, which serves the same form as `/{id}`. The share link `/form-{id}/`
// answers 301 to the form page. The loader script `/embed/{id}.js` writes the form in place. The
// route words answer in lowercase only, and the form page the same with a trailing slash.
const embeds = embedRows([
  {
    key: 'form',
    main: 'https://form.123formbuilder.com/{id}',
    aliases: [
      '{scheme}://{host}/my-contact-form-{account}-{id}.html',
      '{scheme}://{host}/my-contact-form-{id}.html',
      '{scheme}://{host}/form-{id}/',
      '{scheme}://{host}/embed/{id}.js',
    ],
  },
])

// A form keeps no parameter its rows do not name, and no fragment.
const embedOptions = {
  hosts,
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const oneTwoThreeFormBuilder = defineEmbedUrls(embeds, embedOptions)
