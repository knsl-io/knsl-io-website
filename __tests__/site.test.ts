import { describe, expect, it } from 'vitest'
import { groups, products, siteInfo } from '../src/lib/site'

describe('products', () => {
    it('groups products in home page order: learning, projects, blog', () => {
        expect(groups.map((group) => group.id)).toEqual(['learning', 'projects', 'blog'])
        const names = (id: string) => products.filter((product) => product.group === id).map((product) => product.name)
        expect(names('learning')).toEqual(['The Serving Stack', 'KubeDojo'])
        expect(names('projects')).toEqual(['ScribeFlow', 'PixHive'])
        expect(names('blog')).toEqual(['knsl.dev'])
    })

    it('marks exactly the projects as legacy', () => {
        expect(products.filter((product) => product.legacy).map((product) => product.group)).toEqual(['projects', 'projects'])
    })

    it('links every product over HTTPS, with a host matching its URL', () => {
        for (const product of products) {
            const url = new URL(product.url)
            expect(url.protocol, product.name).toBe('https:')
            expect(url.host, product.name).toBe(product.host)
            if (product.secondaryLink) expect(new URL(product.secondaryLink.url).protocol, product.name).toBe('https:')
        }
    })

    it('has unique names and URLs', () => {
        expect(new Set(products.map((product) => product.name)).size).toBe(products.length)
        expect(new Set(products.map((product) => product.url)).size).toBe(products.length)
    })
})

describe('siteInfo', () => {
    it('points at knsl.io in production', () => {
        expect(siteInfo.domain).toBe('knsl.io')
        expect(siteInfo.email).toMatch(/@knsl\.io$/)
    })
})
