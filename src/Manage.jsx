import {useState} from 'react'
import {get,save,list} from './api'
const names={posts:'Blog posts',projects:'Portfolio projects',testimonials:'Testimonials',jobs:'Job listings'}
export default function Manage({seeds}){
 const [type,setType]=useState('posts'),[edit,setEdit]=useState(null),[,tick]=useState(0)
 const rows=get(type,seeds[type]),id=r=>r.slug||r.title
 const commit=v=>{try{save(type,v);setEdit(null);tick(n=>n+1)}catch{alert('Could not save')}}
 const submit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target))
  if(edit)commit(rows.map(r=>id(r)===id(edit)?{...r,...d}:r));else commit([...rows,{...d,slug:'item-'+Date.now()}]);e.target.reset()}
 return <section><h2>Manage content</h2>
  <div className="tabs">{Object.keys(names).map(k=><button key={k} aria-pressed={k===type} onClick={()=>{setType(k);setEdit(null)}}>{names[k]}</button>)}</div>
  <form key={type+(edit?id(edit):'new')} onSubmit={submit}>
   <label>Title<input name="title" required defaultValue={edit?.title}/></label>
   {['posts','projects'].includes(type)&&<label>Category<input name="cat" required defaultValue={edit?.cat}/></label>}
   {type==='projects'&&<label>Technology<input name="tech" required defaultValue={edit?.tech}/></label>}
   <label>Text<textarea name="text" required defaultValue={edit?.text}/></label>
   <button className="btn">{edit?'Save changes':'Add item'}</button></form>
  {rows.map(r=><article key={id(r)}><h3>{r.title}</h3><button onClick={()=>setEdit(r)}>Edit</button> <button onClick={()=>confirm('Delete this item?')&&commit(rows.filter(x=>id(x)!==id(r)))}>Delete</button></article>)}
  <h2>Career applications</h2>{list('applications').length?list('applications').map((a,i)=><article key={i}><h3>{a.name}</h3><p>{a.role}, {a.email}, {a.phone}, {a.resume}</p></article>):<p>No applications yet.</p>}
 </section>}
