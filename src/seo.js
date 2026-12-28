import {services,posts,projects} from './data'
const names={'/':'Software, Web and Mobile Development','/about':'About Us','/services':'Our Services','/industries':'Industries','/contact':'Contact Us','/quote':'Request a Quote','/portfolio':'Portfolio','/case-studies':'Case Studies','/projects':'Projects','/team':'Our Team','/careers':'Careers','/blog':'Blog','/testimonials':'Testimonials','/faq':'FAQ','/register':'Register','/login':'Log In','/dashboard':'My Dashboard','/admin':'Admin','/admin/inquiries':'Inquiries'}
export function setSeo(path){
 const slug=path.split('/').pop(),hit=[...services,...posts,...projects].find(x=>x.slug===slug),name=names[path]||hit?.title||'Page not found'
 document.title=name+' | Sernite'
 document.querySelector('meta[name=description]')?.setAttribute('content',hit?.problem||hit?.text||name+' at Sernite, a technology services company.')}
