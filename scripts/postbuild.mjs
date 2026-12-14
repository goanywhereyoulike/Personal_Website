// Build implementation: MIT. Original portfolio metadata: All Rights Reserved.
// See ../LICENSING.md and ../CONTENT_LICENSE.md.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const outputRoot = resolve('dist')
const template = await readFile(resolve(outputRoot, 'index.html'), 'utf8')
const siteUrl = (process.env.SITE_URL || '').trim().replace(/\/$/, '')
const portfolioMeta = JSON.parse(await readFile(resolve('src/portfolio-meta.json'), 'utf8'))

const routes = []
for (const locale of ['en', 'zh-CN']) {
  const homeMeta = portfolioMeta.home[locale]
  routes.push({
    locale,
    path: `/${locale}`,
    title: homeMeta.title,
    description: homeMeta.description,
    image: '/og.png',
    imageAlt: homeMeta.imageAlt,
  })
  for (const project of portfolioMeta.projects[locale]) {
    routes.push({
      locale,
      path: `/${locale}/projects/${project.slug}`,
      title: `${project.title} — ${locale === 'en' ? 'Zhen Fang' : '方震'}`,
      description: project.summary,
      image: project.image,
      imageAlt: project.alt,
    })
  }
}

const escapeAttribute = value => value
  .replaceAll('&', '&amp;')
  .replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')

function replaceMeta(html, attribute, key, value) {
  const expression = new RegExp(`<meta\\s+${attribute}="${key}"\\s+content="[^"]*"\\s*\\/?>`, 'i')
  const tag = `<meta ${attribute}="${key}" content="${escapeAttribute(value)}" />`
  return expression.test(html) ? html.replace(expression, tag) : html.replace('</head>', `    ${tag}\n  </head>`)
}

function renderRoute(route) {
  const suffix = route.path.replace(/^\/(en|zh-CN)/, '')
  const canonical = siteUrl ? `${siteUrl}${route.path}` : ''
  const alternateEn = siteUrl ? `${siteUrl}/en${suffix}` : ''
  const alternateZh = siteUrl ? `${siteUrl}/zh-CN${suffix}` : ''
  const image = siteUrl ? `${siteUrl}${route.image}` : route.image
  let html = template
    .replace(/<html lang="[^"]+">/i, `<html lang="${route.locale}">`)
    .replace(/<title>[^<]*<\/title>/i, `<title>${escapeAttribute(route.title)}</title>`)

  html = replaceMeta(html, 'name', 'description', route.description)
  html = replaceMeta(html, 'property', 'og:locale', route.locale === 'en' ? 'en_US' : 'zh_CN')
  html = replaceMeta(html, 'property', 'og:locale:alternate', route.locale === 'en' ? 'zh_CN' : 'en_US')
  html = replaceMeta(html, 'property', 'og:title', route.title)
  html = replaceMeta(html, 'property', 'og:description', route.description)
  html = replaceMeta(html, 'property', 'og:image', image)
  html = replaceMeta(html, 'property', 'og:image:alt', route.imageAlt || 'Zhen Fang — Technical Artist portfolio preview')
  html = replaceMeta(html, 'name', 'twitter:title', route.title)
  html = replaceMeta(html, 'name', 'twitter:description', route.description)
  html = replaceMeta(html, 'name', 'twitter:image', image)
  html = replaceMeta(html, 'name', 'twitter:image:alt', route.imageAlt || 'Zhen Fang — Technical Artist portfolio preview')

  if (siteUrl) {
    const links = [
      `<link rel="canonical" href="${canonical}" />`,
      `<link rel="alternate" hreflang="en" href="${alternateEn}" />`,
      `<link rel="alternate" hreflang="zh-CN" href="${alternateZh}" />`,
      `<link rel="alternate" hreflang="x-default" href="${alternateEn}" />`,
    ].join('\n    ')
    html = replaceMeta(html, 'property', 'og:url', canonical)
    html = html.replace('</head>', `    ${links}\n  </head>`)
  }
  return html
}

for (const route of routes) {
  const directory = resolve(outputRoot, route.path.slice(1))
  await mkdir(directory, { recursive: true })
  await writeFile(resolve(directory, 'index.html'), renderRoute(route), 'utf8')
}

const defaultRoute = routes.find(route => route.path === '/en')
if (defaultRoute) await writeFile(resolve(outputRoot, 'index.html'), renderRoute(defaultRoute), 'utf8')

if (siteUrl) {
  const urls = routes.map(route => `  <url><loc>${siteUrl}${route.path}</loc></url>`).join('\n')
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  await writeFile(resolve(outputRoot, 'sitemap.xml'), sitemap, 'utf8')
  await writeFile(resolve(outputRoot, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`, 'utf8')
} else {
  console.warn('SITE_URL is not set; canonical links and sitemap generation were skipped.')
}
