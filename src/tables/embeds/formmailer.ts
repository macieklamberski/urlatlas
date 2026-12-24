import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The form page is the frame. The host is part of the form's address: `pro.` serves the paid
// plan's forms, and a form id answers 404 on the other host. The form reads any field name off its
// query as a prefill, such as `タイトル[0]`, so every pair stays. A form id does not say its plan,
// so a build writes `ssl.` unless it selects the `pro` variant.
const embeds = embedRows([
  { key: 'form', variant: 'ssl', main: 'https://ssl.form-mailer.jp/fms/{formId}{?prefill*}' },
  { key: 'form', variant: 'pro', main: 'https://pro.form-mailer.jp/fms/{formId}{?prefill*}' },
])

const embedOptions = {
  isFragmentKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const formmailer = defineEmbedUrls(embeds, embedOptions)
