// GitHub Pages has no SPA rewrites, so after the build we copy index.html to each
// route (so /about returns 200, not 404), use it as 404.html for anything else,
// and turn public/_redirects into small redirect pages.
const fs = require('fs')
const path = require('path')

const build = path.join(__dirname, '..', 'build')
const index = fs.readFileSync(path.join(build, 'index.html'), 'utf8')
const write = (route, html) => {
  const dir = path.join(build, route)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.html'), html)
}

const source = fs.readFileSync(path.join(__dirname, '..', 'src', 'portfolio.js'), 'utf8')
const slugs = [...source.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1])
const routes = ['projects', 'about', 'garage', 'blog', ...slugs.map((s) => `blog/${s}`)]
routes.forEach((r) => write(r, index))
fs.writeFileSync(path.join(build, '404.html'), index)

const redirects = fs.readFileSync(path.join(build, '_redirects'), 'utf8')
  .split('\n')
  .map((line) => line.trim().split(/\s+/))
  .filter(([from, to, code]) => from && !from.includes('*') && code && code.startsWith('30'))
redirects.forEach(([from, to]) =>
  write(from.replace(/^\//, ''), `<!doctype html><meta charset="utf-8"><title>Moved</title><link rel="canonical" href="${to}"><meta http-equiv="refresh" content="0; url=${to}"><a href="${to}">Moved here</a>`)
)

console.log(`static routes: ${routes.length} pages, ${redirects.length} redirects`)
