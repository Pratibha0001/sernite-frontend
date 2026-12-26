import {useState,useEffect} from 'react'
import {Routes,Route,Link,NavLink,Navigate,useParams,useLocation,useNavigate} from 'react-router-dom'
import {services,posts,projects} from './data'
import {Page,Cards,CTA,Form} from './ui'
import {list,save,get} from './api'
import {extra} from './data'
import Manage from './Manage'
const svc=services.map(s=>[s.title,s.problem,'/services/'+s.slug])
const P=()=>get('projects',projects),B=()=>get('posts',posts)
const proj=()=>P().map(p=>[p.title,`${p.cat}. ${p.text} Built with ${p.tech}.`,'/projects/'+p.slug])
const blog=()=>B().map(p=>[p.title,`${p.cat}, Sernite team. ${p.text.slice(0,60)}…`,'/blog/'+p.slug])
const industries=[['Healthcare','Booking and patient records.','/quote'],['Retail','Online stores and stock control.','/quote'],['Education','Learning portals and fee tracking.','/quote'],['Finance','Secure dashboards and reporting.','/quote'],['Logistics','Shipment tracking and route planning.','/quote']]
const seedQ=[['Sample client, retail','“Placeholder testimonial. Replace with approved feedback.”'],['Sample client, healthcare','“Placeholder testimonial. Replace with approved feedback.”']]
const T=seedQ.map(([title,text])=>({title,text}))
const quotes=()=>get('testimonials',T).map(x=>[x.title,x.text])
const J=[{title:'React developer',text:'Build interfaces. Needs React and JavaScript.'},{title:'Node.js developer',text:'Build APIs. Needs Express and MongoDB.'}]
const H=({t,children})=><section><h2>{t}</h2>{children}</section>

const Home=()=><><header className="band hero split"><div><h1>Software that fits the way your business works</h1><p>Sernite builds web, mobile and cloud solutions for startups, enterprises and growing businesses.</p><CTA/></div><img src="/hero.svg" alt="Illustration of a business dashboard"/></header><main>
<H t="About Sernite"><p>Sernite is a technology services company that helps startups, enterprises and growing businesses plan, build and support digital products.</p><Link to="/about">Read about us</Link></H>
<H t="Our services"><Cards art items={svc}/></H>
<H t="Why choose Sernite?"><Cards items={[['One team','Design, development and support together.'],['Clear process','You see progress at every stage.'],['Built to grow','Reusable, maintainable code.']]}/></H>
<H t="Technology we use"><ul className="chips">{'React,Node.js,Express,MongoDB,AWS,Docker,Kotlin,Swift,Python,Figma'.split(',').map(x=><li key={x}>{x}</li>)}</ul></H>
<H t="Featured projects"><Cards art items={proj()}/></H><H t="From our portfolio"><p>Browse sample work by category.</p><Link to="/portfolio">View portfolio</Link></H><H t="Industries"><Cards items={industries}/></H>
<H t="What clients say"><Cards items={quotes()}/></H><H t="Latest from the blog"><Cards art items={blog()}/></H>
<section className="panel"><h2>Tell us about your project</h2><p>Share your requirements and we will reply with next steps.</p><CTA/>
<p>Email: hello@sernite.example (placeholder)</p><p><a href="https://www.linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>, <a href="https://www.instagram.com" target="_blank" rel="noreferrer">Instagram</a></p></section></main></>

function Service(){const s=services.find(x=>x.slug===useParams().slug);if(!s)return <Missing/>
 return <Page title={s.title} intro={s.problem}><H t="What you get"><Cards items={s.features.map(f=>[f,`${f} planned around your ${s.title.toLowerCase()} goals.`])}/></H>
 <H t="Deliverables and benefits"><p><strong>You receive:</strong> {extra[s.slug][0]}. <strong>Benefit:</strong> {extra[s.slug][1]}</p></H>
 <H t="Technologies"><p>{s.tech}</p></H><H t="How we work"><ol className="steps">{extra[s.slug][2].split(',').map(x=><li key={x}>{x}</li>)}</ol></H>
 <p><Link to="/case-studies">See case studies</Link></p>{s.slug==='mobile'&&<p><Link to="/services/android">Android apps</Link>, <Link to="/services/ios">iOS apps</Link></p>}<CTA/></Page>}

function Detail({items,back}){const p=items().find(x=>x.slug===useParams().slug);if(!p)return <Missing/>
 return <Page title={p.title} intro={p.cat+(p.tech?', '+p.tech:', Sernite team, December 2026')}><p>{p.text}</p><p><Link to={back}>Back to all</Link></p><H t="Related"><Cards items={(back==='/blog'?blog():proj()).filter(x=>x[0]!==p.title)}/></H></Page>}

function Blog(){const [q,set]=useState('');return <Page title="Blog"><label>Search<input value={q} onChange={e=>set(e.target.value)}/></label><Cards art items={blog().filter(b=>(b[0]+b[1]).toLowerCase().includes(q.toLowerCase()))}/></Page>}

const F=(title,intro,fields,button,store)=><Page title={title} intro={intro}><Form key={title} {...{fields,button,store}}/></Page>

function Auth({register}){const nav=useNavigate();return <Page title={register?'Create account':'Log in'} intro="Demo login: any valid details work until the backend is connected.">
 <Form key={String(register)} fields={register?['name','email','password']:['email','password']} button={register?'Create account':'Log in'} onDone={d=>{save('user',[d]);nav('/dashboard')}}/>
 <Link to={register?'/login':'/register'}>{register?'Already registered? Log in':'Create an account'}</Link></Page>}

function Dashboard(){const nav=useNavigate(),u=list('user')[0];if(!u)return <Navigate to="/login"/>
 const mine=[...list('contacts'),...list('quotes')].filter(x=>x.email===u.email)
 return <Page title="Your dashboard" intro={u.email}><H t="Your enquiries">{mine.length?<Cards items={mine.map(m=>[m.subject||m.service||'Enquiry '+m.id,`${m.date}, ${m.status}`])}/>:<p>No enquiries yet. <Link to="/quote">Request a quote</Link></p>}</H><button className="btn" onClick={()=>{save('user',[]);nav('/login')}}>Sign out</button></Page>}

function Admin(){const n=list('contacts').length+list('quotes').length;return <Page title="Admin dashboard" intro="Demo view. Secure admin login and roles need the backend.">
 <Cards items={[['Registered users',String(list('user').length)],['Inquiries',String(n),'/admin/inquiries'],['Applications',String(list('applications').length)],]}/><Manage seeds={{posts,projects,testimonials:T,jobs:J}}/></Page>}

function Inquiries(){const [,refresh]=useState(0),[open,setOpen]=useState()
 const rows=['contacts','quotes'].flatMap(k=>list(k).map(r=>({...r,k})))
 const update=(r,status)=>{save(r.k,list(r.k).map(x=>x.id===r.id?{...x,status}:x));refresh(v=>v+1)}
 return <Page title="Manage inquiries">{!rows.length&&<p>No inquiries yet. Submit the contact form to see one here.</p>}{rows.map(r=><article key={r.id}><h3>{r.name}</h3><p>{r.email}, {r.phone}, {r.date}</p>
 <button onClick={()=>setOpen(open===r.id?null:r.id)}>View message</button> <select aria-label="Status" value={r.status} onChange={e=>update(r,e.target.value)}><option>New</option><option>In progress</option><option>Closed</option></select>{open===r.id&&<p>{r.message||r.description}</p>}</article>)}</Page>}

const Missing=()=><Page title="Page not found"><Link to="/">Go to home</Link></Page>
const nav=[['/about','About'],['/services','Services'],['/portfolio','Portfolio'],['/blog','Blog'],['/careers','Careers'],['/contact','Contact'],['/login','Log in']]
const more=[...nav,['/industries','Industries'],['/case-studies','Case studies'],['/projects','Projects'],['/team','Team'],['/testimonials','Testimonials'],['/faq','FAQ'],['/quote','Request a quote'],['/register','Register'],['/dashboard','My dashboard'],['/admin','Admin'],['/admin/inquiries','Inquiries']]

export default function App(){const [menu,set]=useState(false),{pathname}=useLocation()
 useEffect(()=>{set(false);window.scrollTo(0,0)},[pathname])
 return <><nav><Link to="/" className="logo">Sernite</Link><button className="burger" aria-expanded={menu} onClick={()=>set(!menu)}>Menu</button><div className={menu?'links open':'links'}>{nav.map(([to,t])=><NavLink key={to} to={to}>{t}</NavLink>)}</div></nav>
 <Routes>
 <Route path="/" element={<Home/>}/>
 <Route path="/about" element={<Page title="About Sernite" intro="A technology services company for startups, enterprises and growing businesses."><Cards items={[['Mission','Solve business problems with practical technology.'],['Vision','Be a long-term technology partner.'],['Values','Honesty, quality and ownership.'],['Approach','Understand, design, build, support.']]}/><p><Link to="/services">Services</Link>, <Link to="/portfolio">Portfolio</Link></p><CTA/></Page>}/>
 <Route path="/services" element={<Page title="Our services"><Cards art items={svc}/></Page>}/>
 <Route path="/services/:slug" element={<Service/>}/>
 <Route path="/industries" element={<Page title="Industries we serve" intro="Choose your sector to enquire."><Cards items={industries}/><p><Link to="/services">Related services</Link></p></Page>}/>
 <Route path="/contact" element={F('Contact us','Email hello@sernite.example (placeholder).',['name','email','phone','subject','message'],'Send message','contacts')}/>
 <Route path="/quote" element={F('Request a quote','We use your details only to reply to this request.',['name','email','phone','service','description'],'Request quote','quotes')}/>
 <Route path="/portfolio" element={<Page title="Our portfolio"><Cards art items={proj()}/></Page>}/>
 <Route path="/case-studies" element={<Page title="Case studies" intro="Sample content until real project data is shared."><Cards items={P().map(p=>[p.title,`Challenge: manual process. Solution: ${p.text} Technology: ${p.tech}. Outcome: to be confirmed.`,'/services'])}/><CTA/></Page>}/>
 <Route path="/projects" element={<Page title="Our projects"><Cards art items={proj()}/><Link to="/case-studies">Case studies</Link></Page>}/>
 <Route path="/projects/:slug" element={<Detail items={P} back="/projects"/>}/>
 <Route path="/team" element={<Page title="Our team" intro="We work openly and review each other’s work. Add approved names and photos."><Cards items={[['Team member','Project manager: planning and communication.'],['Team member','Full stack developer: React and Node.js.'],['Team member','Designer: research and interfaces.']].map((x,i)=>[x[0]+' '+(i+1),x[1]])}/></Page>}/>
 <Route path="/careers" element={<Page title="Careers" intro="Build useful software with us."><Cards items={get('jobs',J).map(j=>[j.title,j.text])}/><H t="Apply"><Form fields={['name','email','phone','role','resume']} button="Send application" onDone={d=>{const a=list('applications');save('applications',[...a,{...d,resume:d.resume?.name}])}}/></H></Page>}/>
 <Route path="/blog" element={<Blog/>}/><Route path="/blog/:slug" element={<Detail items={B} back="/blog"/>}/>
 <Route path="/testimonials" element={<Page title="Testimonials"><Cards items={quotes()}/></Page>}/>
 <Route path="/faq" element={<Page title="Frequently asked questions">{[['Which services do you offer?','Web, software, mobile, cloud, AI/ML, design, e-commerce and CRM/ERP.'],['How does a project start?','With a discovery discussion about your needs.'],['How long does it take?','It depends on scope; we share a timeline with the quote.'],['Do you provide support?','Yes, support is planned with each project.']].map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}<CTA/></Page>}/>
 <Route path="/register" element={<Auth register/>}/><Route path="/login" element={<Auth/>}/>
 <Route path="/dashboard" element={<Dashboard/>}/><Route path="/admin" element={<Admin/>}/><Route path="/admin/inquiries" element={<Inquiries/>}/>
 <Route path="*" element={<Missing/>}/></Routes>
 <footer><strong>Sernite</strong><div>{more.map(([to,t])=><Link key={to} to={to}>{t}</Link>)}</div><p>hello@sernite.example. LinkedIn and Instagram links to be added.</p></footer></>}
