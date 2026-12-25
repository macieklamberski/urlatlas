import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import { dropMalformedHost, getBrandDomainCheck, getRegionHostCheck, isWholeHost } from './urls.js'

describe('isWholeHost', () => {
  it('should return true for a host name', () => {
    const value = 'social.example.com'

    expect(isWholeHost(value)).toBe(true)
  })

  it('should return false for a host with a trailing dot', () => {
    const value = 'social.example.com.'

    expect(isWholeHost(value)).toBe(false)
  })

  it('should return false for a host with a port', () => {
    const value = 'social.example.com:8080'

    expect(isWholeHost(value)).toBe(false)
  })
})

describe('dropMalformedHost', () => {
  it('should keep a value that is a whole host', () => {
    const value: UrlValues = { instance: 'social.example.com', username: 'alice' }
    const dropInstance = dropMalformedHost('instance')

    expect(dropInstance(value)).toBe(value)
  })

  it('should keep values that hold no value under the name', () => {
    const value: UrlValues = { username: 'alice' }
    const dropInstance = dropMalformedHost('instance')

    expect(dropInstance(value)).toBe(value)
  })

  it('should drop a value that carries a port', () => {
    const value: UrlValues = { instance: 'social.example.com:8080', username: 'alice' }
    const expected: UrlValues = { username: 'alice' }
    const dropInstance = dropMalformedHost('instance')

    expect(dropInstance(value)).toEqual(expected)
  })
})

describe('getBrandDomainCheck', () => {
  it('should return true for the brand under a country ending', () => {
    const value = 'example.co.uk'
    const isBrandDomain = getBrandDomainCheck('example')

    expect(isBrandDomain(value)).toBe(true)
  })

  it('should return true for any brand of a list', () => {
    const value = 'example-shop.de'
    const isBrandDomain = getBrandDomainCheck(['example', 'example-shop'])

    expect(isBrandDomain(value)).toBe(true)
  })

  it('should return false for a subdomain of the brand', () => {
    const value = 'www.example.de'
    const isBrandDomain = getBrandDomainCheck('example')

    expect(isBrandDomain(value)).toBe(false)
  })

  it('should return false for the brand as a label under its own domain', () => {
    const value = 'example.example.de'
    const isBrandDomain = getBrandDomainCheck('example')

    expect(isBrandDomain(value)).toBe(false)
  })

  it('should return true for any subdomain of the list', () => {
    const value = 'secure.example.co.uk'
    const isBrandDomain = getBrandDomainCheck('example', { subdomains: ['form', 'secure'] })

    expect(isBrandDomain(value)).toBe(true)
  })

  it('should return false for a subdomain the list leaves out', () => {
    const value = 'files.example.de'
    const isBrandDomain = getBrandDomainCheck('example', { subdomains: ['form', 'secure'] })

    expect(isBrandDomain(value)).toBe(false)
  })

  it('should return false for the bare domain when the list leaves it out', () => {
    const value = 'example.de'
    const isBrandDomain = getBrandDomainCheck('example', { subdomains: ['form', 'secure'] })

    expect(isBrandDomain(value)).toBe(false)
  })

  it('should return true for the bare domain when the list holds an empty string', () => {
    const value = 'example.de'
    const isBrandDomain = getBrandDomainCheck('example', { subdomains: ['', 'www'] })

    expect(isBrandDomain(value)).toBe(true)
  })

  it('should return false for a listed subdomain of the brand under its own domain', () => {
    const value = 'form.example.example.de'
    const isBrandDomain = getBrandDomainCheck('example', { subdomains: ['form'] })

    expect(isBrandDomain(value)).toBe(false)
  })
})

describe('getRegionHostCheck', () => {
  it('should return true for a country code in front of the domain', () => {
    const value = 'de.example.com'
    const isRegionHost = getRegionHostCheck('example.com')

    expect(isRegionHost(value)).toBe(true)
  })

  it('should return false for a label that names no country', () => {
    const value = 'go.example.com'
    const isRegionHost = getRegionHostCheck('example.com')

    expect(isRegionHost(value)).toBe(false)
  })
})
