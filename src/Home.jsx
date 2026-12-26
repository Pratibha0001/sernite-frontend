import {Link} from 'react-router-dom'
import {services,posts,projects} from './data'
import {Cards,CTA} from './ui'
import {get} from './api'
import './home.css'
const S=({title,sub,to,more,children})=><section><h2>{title}</h2>{sub&&<p className="sub">{sub}</p>}{children}{to&&<p><Link className="more" to={to}>{more} →</Link></p>}</section>
const why=[['One team for everything','Planning, design, development and support in one place.'],['Built around your business','We start with your problem, then choose the technology.'],['Clear communication','Regular updates so you know what is done and what is next.'],['Ready to grow','Reusable, maintainable code that is easier to extend.']]
const sample=[{title:'Sample client, Retail',text:'The team explained every step and kept us updated.'},{title:'Sample client, Healthcare',text:'Our booking process became much simpler to manage.'},{title:'Sample client, Education',text:'The portal is easy for our staff to use.'}]
export default function Home(){
 const work=get('projects',projects),blog=get('posts',posts),says=get('testimonials',sample)
 return <>
 <header className="band hero split"><div><h1>Software that fits the way your business works</h1><p>Sernite builds web, mobile and cloud solutions for startups, enterprises and growing businesses.</p><CTA/></div><img src="/hero.svg" alt="Illustration of a business dashboard"/></header>
 <main>
 <S title="About Sernite" sub="Sernite is a technology services company that helps businesses plan, build and support digital products, from a first website to custom business systems." to="/about" more="Read about us"/>
 <S title="Our services" sub="Choose a service to see features, deliverables and process." to="/services" more="All services"><Cards art items={services.map(s=>[s.title,s.problem,'/services/'+s.slug])}/></S>
 <S title="Why choose Sernite?"><Cards items={why}/></S>
 <S title="Technology we use"><ul className="chips">{'React,Node.js,Express,MongoDB,AWS,Docker,Kotlin,Swift,Python,Figma'.split(',').map(x=><li key={x}>{x}</li>)}</ul></S>
 <S title="Featured projects" sub="Sample work for demonstration." to="/projects" more="All projects"><Cards art items={work.slice(0,3).map(p=>[p.title,`${p.text} Built with ${p.tech}.`,'/projects/'+p.slug])}/></S>
 <S title="Portfolio preview" to="/portfolio" more="View portfolio"><ul className="chips">{[...new Set(work.map(p=>p.cat))].map(c=><li key={c}><Link to="/portfolio">{c}</Link></li>)}</ul></S>
 <S title="Industries we serve" to="/industries" more="See industries"><Cards items={[['Healthcare','Booking and patient records.','/industries'],['Retail','Online stores and stock control.','/industries'],['Education','Learning portals and fee tracking.','/industries'],['Finance','Dashboards and reporting.','/industries'],['Logistics','Shipment tracking.','/industries']]}/></S>
 <S title="What clients say" sub="Sample testimonials, to be replaced with approved client feedback." to="/testimonials" more="All testimonials"><div className="grid">{says.slice(0,3).map(t=><figure key={t.title}><blockquote>“{t.text}”</blockquote><figcaption>{t.title}</figcaption></figure>)}</div></S>
 <S title="Latest from the blog" to="/blog" more="All articles"><Cards art items={blog.slice(-3).map(p=>[p.title,p.text.slice(0,80)+'…','/blog/'+p.slug])}/></S>
 <section className="panel"><h2>Tell us about your project</h2><p>Share your requirements and we will reply with next steps.</p><CTA/>
 <p><strong>Email:</strong> hello@sernite.example<br/><strong>Phone:</strong> to be added<br/><strong>Office:</strong> to be added</p>
 <p><a href="https://www.linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a> · <a href="https://www.instagram.com" target="_blank" rel="noreferrer">Instagram</a></p></section>
 </main></>}
