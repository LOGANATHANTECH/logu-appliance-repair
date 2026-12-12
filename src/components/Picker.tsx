import {useId,useState,useRef,useEffect} from 'react'
import {MapPin,ChevronDown,Check,Wrench} from 'lucide-react'

export function Picker({name,values,initial,onPick,onChange}:{onChange?:(value:string)=>void,name:string,values:string[],initial:string,onPick?:(value:string)=>void}){
 const [value,choose]=useState(initial)
 const [active,set]=useState(-1)
 const selected=onPick?initial:value
 const root=useRef<HTMLDivElement>(null)
 const id=useId()
 const Icon=name==='City'?MapPin:Wrench
 function commit(index:number){
  choose(values[index])
  onChange?.(values[index])
  onPick?.(values[index])
  set(-1)
 }
 useEffect(()=>{
  if(active<0)return
  const dismiss=(e:Event)=>{if(!root.current?.contains(e.target as Node))set(-1)}
  document.addEventListener('pointerdown',dismiss)
  document.getElementById(id+active)?.scrollIntoView({block:'nearest',behavior:'instant'})
  return ()=>document.removeEventListener('pointerdown',dismiss)
 },[active,id])
 return <div className={'picker '+(onPick?'location':'')} ref={root}>
 {!onPick&&<>{name}<input type="hidden" name={name} value={selected}/></>}
 <button type="button" role="combobox" aria-label={name} aria-expanded={active>=0} aria-controls={active>=0?id:undefined}
 aria-activedescendant={active>=0?id+active:undefined}
 onClick={()=>set(active<0?Math.max(0,values.indexOf(selected)):-1)}
 onBlur={e=>{if(e.relatedTarget)set(-1)}}
 onKeyDown={e=>{
 const k=e.key
 if(k==='Escape'&&active>=0){e.preventDefault();set(-1)}
 if(['ArrowUp','ArrowDown','Home','End'].includes(k)){
 e.preventDefault()
 set(k==='Home'?0:k==='End'?values.length-1:active<0?Math.max(0,values.indexOf(selected)):(active+(k==='ArrowUp'?-1:1)+values.length)%values.length)
 }
 if(active>=0&&(k==='Enter'||k===' ')){e.preventDefault();commit(active)}
 if(k.length===1&&/[a-z]/i.test(k)&&!e.ctrlKey&&!e.metaKey){
 const index=values.findIndex(v=>v.toLowerCase().startsWith(k.toLowerCase()))
 if(index>=0)set(index)
 }
 }}>
 <Icon size={17}/>{selected||'Choose an appliance'}<ChevronDown size={17}/></button>
 {active>=0&&<div role="listbox" aria-label={name} id={id} onMouseDown={e=>e.preventDefault()}>
 {values.map((v,i)=><div key={v} id={id+i} role="option" aria-selected={v===selected} className={active===i?'highlight':''} onClick={()=>commit(i)}>{v}{v===selected&&<Check size={17}/>}</div>)}
 </div>}
 </div>
}
