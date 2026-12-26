// Demo storage. Backend banne par in functions ko fetch() calls se badlein.
export const list=k=>{try{return JSON.parse(localStorage.getItem(k))||[]}catch{return []}}
export const save=(k,v)=>localStorage.setItem(k,JSON.stringify(v))
export const add=async(k,item)=>save(k,[...list(k),{...item,id:Date.now(),date:new Date().toLocaleDateString(),status:'New'}])
export const get=(k,seed)=>{try{return localStorage.getItem(k)===null?seed:list(k)}catch{return seed}}
