import {useState} from 'react'
import {Link} from 'react-router-dom'
import {add} from './api'
export const Page=({title,intro,children})=><><header className="band"><h1>{title}</h1>{intro&&<p>{intro}</p>}</header><main>{children}</main></>
export const Cards=({items,art})=><div className={art?'grid art':'grid'}>{items.map(([t,d,to],i)=><article key={i}><h3>{to?<Link to={to}>{t}</Link>:t}</h3><p>{d}</p></article>)}</div>
export const CTA=()=><p><Link className="btn" to="/quote">Request a quote</Link> <Link to="/contact">Contact us</Link></p>
export function Form({fields,button,store,onDone}){
 const [state,set]=useState('')
 const submit=async e=>{e.preventDefault();const f=e.target,data=Object.fromEntries(new FormData(f));delete data.password
  set('Sending…');try{if(store)await add(store,data);onDone?.(data);set('Saved. Thank you.');f.reset()}catch{set('Could not save. Please try again.')}}
 return <form onSubmit={submit}>{fields.map(n=><label key={n}>{n}
  {['message','description'].includes(n)?<textarea name={n} required minLength="10"/>:
  <input name={n} required type={n==='email'?'email':n==='password'?'password':n==='phone'?'tel':n==='resume'?'file':'text'} minLength={n==='password'?8:undefined} pattern={n==='phone'?'[0-9+ ]{10,15}':undefined}/>}</label>)}
  <button className="btn">{button}</button><p role="status">{state}</p></form>}
