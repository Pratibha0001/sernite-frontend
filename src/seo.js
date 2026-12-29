import { services, posts, projects } from './data'
import { get } from './api'
const origin = 'https://sernite-frontend.vercel.app'
const names = {'/':'Software, Web and Mobile Development','/about':'About Us','/services':'Our Services','/industries':'Industries','/contact':'Contact Us','/quote':'Request a Quote','/portfolio':'Portfolio','/case-studies':'Case Studies','/projects':'Projects','/team':'Our Team','/careers':'Careers','/blog':'Blog','/testimonials':'Testimonials','/faq':'FAQ','/register':'Register','/login':'Log In','/forgot-password':'Reset Password','/dashboard':'My Dashboard','/admin':'Admin Demo','/admin/inquiries':'Inquiries'}
export function setSeo(path) {
  const slug = path.split('/').pop()
  const collection = path.startsWith('/services/') ? services : path.startsWith('/blog/') ? get('posts',posts) : path.startsWith('/projects/') ? get('projects',projects) : []
  const hit = collection.find(x => x.slug === slug)
  const name = names[path] || hit?.title || 'Page not found'
  const desc = String(hit?.problem || hit?.text || (path === '/' ? 'Sernite builds web, mobile and cloud solutions for startups, enterprises and growing businesses.' : name + ' at Sernite, a technology services company.')).slice(0,160)
  const privatePage = /^\/(login|register|forgot-password|dashboard|admin)(\/|$)/.test(path)
  const noindex = privatePage || (!names[path] && !hit)
  document.title = name + ' | Sernite'
  const metadata = { description: desc, robots: noindex ? 'noindex, follow' : 'index, follow', 'og:title': document.title, 'og:description': desc, 'og:url': origin + path }
  Object.entries(metadata).forEach(([key,value]) => {
    const attr = key.startsWith('og:') ? 'property' : 'name'
    let meta = document.querySelector('meta[' + attr + '="' + key + '"]')
    if (!meta) { meta = document.createElement('meta'); meta.setAttribute(attr,key); document.head.append(meta) }
    meta.content = value
  })
  const canonical = document.querySelector('link[rel=canonical]')
  if (canonical) canonical.href = origin + path
}
