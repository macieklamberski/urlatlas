import { describe, expect, it } from 'bun:test'
import { habr } from './habr.js'

describe('habr', () => {
  it('should read a numbered generic picture as a placeholder', () => {
    const value = 'https://assets.habr.com/habr-web/release_2.350.0/client/img/avatars/082.png'
    const isPlaceholder = habr.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })
})
