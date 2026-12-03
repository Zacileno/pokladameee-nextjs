import type { MetadataRoute } from 'next'
import { client, BLOG_SLUGS_QUERY } from '@/lib/sanity'
import { BLOG_FALLBACK_POSTS } from '@/lib/blog-fallback'
import { KRAJE } from '@/lib/lokality'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs: { slug: string }[] = await client.fetch(BLOG_SLUGS_QUERY).catch(() => [])
  const blogSlugs = slugs.length > 0 ? slugs.map(s => s.slug) : BLOG_FALLBACK_POSTS.map(p => p.slug)

  return [
    { url: 'https://www.pokladameee.cz', lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: 'https://www.pokladameee.cz/akce', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: 'https://www.pokladameee.cz/pro-koho-pokladame', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://www.pokladameee.cz/o-nas', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    { url: 'https://www.pokladameee.cz/inspirace', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: 'https://www.pokladameee.cz/sluzby/vinylova-podlaha', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: 'https://www.pokladameee.cz/caste-dotazy', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: 'https://www.pokladameee.cz/prubeh-realizace', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: 'https://www.pokladameee.cz/kariera', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: 'https://www.pokladameee.cz/kariera/podlahar-vinylove-podlahy-msk', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    { url: 'https://www.pokladameee.cz/kariera/obchodne-technicky-zastupce-msk', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    { url: 'https://www.pokladameee.cz/kariera/vedouci-pokladkove-party-msk', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    { url: 'https://www.pokladameee.cz/kariera/koordinator-zakazek-msk', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    { url: 'https://www.pokladameee.cz/blog', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: 'https://www.pokladameee.cz/lokality', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    ...KRAJE.flatMap(k => [
      { url: `https://www.pokladameee.cz/lokality/${k.slug}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.7 },
      ...k.mesta.map(m => ({
        url: `https://www.pokladameee.cz/lokality/${k.slug}/${m.slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.6,
      })),
    ]),
    ...blogSlugs.map(slug => ({
      url: `https://www.pokladameee.cz/blog/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]
}
