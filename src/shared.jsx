import {services,posts,projects} from './data'
import {Page,Form} from './ui'
import {get} from './api'
export const svc=services.map(s=>[s.title,s.problem,'/services/'+s.slug])
export const P=()=>get('projects',projects),B=()=>get('posts',posts)
export const proj=()=>P().map(p=>[p.title,`${p.cat}. ${p.text} Built with ${p.tech}.`,'/projects/'+p.slug])
export const blog=()=>B().map(p=>[p.title,`${p.cat}, Sernite team. ${p.text.slice(0,60)}…`,'/blog/'+p.slug])
export const industries=[['Healthcare','Booking and patient records.','/quote'],['Retail','Online stores and stock control.','/quote'],['Education','Learning portals and fee tracking.','/quote'],['Finance','Secure dashboards and reporting.','/quote'],['Logistics','Shipment tracking and route planning.','/quote']]
export const seedQ=[['Sample client, retail','“Placeholder testimonial. Replace with approved feedback.”'],['Sample client, healthcare','“Placeholder testimonial. Replace with approved feedback.”']]
export const T=seedQ.map(([title,text])=>({title,text}))
export const quotes=()=>get('testimonials',T).map(x=>[x.title,x.text])
export const J=[{title:'React developer',text:'Build interfaces. Needs React and JavaScript.'},{title:'Node.js developer',text:'Build APIs. Needs Express and MongoDB.'}]
export const H=({t,children})=><section><h2>{t}</h2>{children}</section>

export const F=(title,intro,fields,button,store)=><Page title={title} intro={intro}><Form key={title} {...{fields,button,store}} options={fields.includes('service')?{service:services.map(s=>s.title)}:{}}/></Page>
