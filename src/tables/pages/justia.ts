import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const checks = { docketId: digitsRegex }

// A case of a circuit court has no state and no docket id of its own.
const pages = urlRows([
  {
    key: 'docket',
    main: '{scheme}://dockets.justia.com/docket/circuit-courts/{court}/{caseNumber}',
    aliases: ['{scheme}://dockets.justia.com/docket/circuit-courts/{court}/{caseNumber}/feed'],
  },
  {
    key: 'docket',
    main: '{scheme}://dockets.justia.com/docket/{state}/{court}/{caseNumber}/{docketId}',
    aliases: ['{scheme}://dockets.justia.com/docket/{state}/{court}/{caseNumber}/{docketId}/feed'],
  },
])

export const justia = definePageUrls(pages, {
  checks,
  lenient: { textCase: true, trailingSlash: true },
})
