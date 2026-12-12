import {Picker} from './Picker'
import {useState} from 'react'
import {site} from '../siteData'
import {ArrowRight,X,CalendarClock,CopyCheck,Sparkles} from 'lucide-react'
export function Booking({initial,city,close}:{initial:string,city:string,close:()=>void}){
 const [step,next]=useState(0),[msg,set]=useState(''),[status,announce]=useState('')
 const [visit,saveVisit]=useState({name:'',time:'',area:'',city:''})
 const [missing,showError]=useState(false)
 const finished=status==='Copied'||status==='WhatsApp'
 return <dialog ref={el=>{if(el&&!el.open)el.showModal()}} onCancel={close}>
 <button className="close" aria-label="Close" onClick={close}><X/></button>
 {finished&&<section className="visit-card" role="status">
 <div className="visit-icon">{status==='Copied'?<CopyCheck/>:<CalendarClock/>}</div>
 <small>{status==='Copied'?'Request copied':'Ready for WhatsApp'}</small>
 <h2>Thank you, {visit.name}!</h2>
 <div className="visit-time"><CalendarClock/><span>Preferred visit time</span>
 <strong>{visit.time}</strong>
 <span>{visit.area}, {visit.city}</span></div>
 <p>{status==='Copied'?'Paste your request into a message and send it to us.':'Send your request in WhatsApp if you haven’t already.'} We’ll reply to confirm the time or suggest another slot.</p>
 <button className="btn finish" type="button" autoFocus onClick={close}>Done</button>
 <button type="button" onClick={()=>announce('')}>Review request</button>
 </section>}
 <div hidden={finished}>
 <small>REQUEST A VISIT · {step+1} / 3</small><div className="meter"><b style={{width:(step+1)*100/3+'%'}}/></div><h2>{['What needs fixing?','Visit details','Review request'][step]}</h2>
 <div role="status" aria-live="polite">{step>0&&<div className="thanks" key={status||step}>
 <Sparkles/>
 {step===1?'Thanks! Where should we visit?':status||'Nearly there! Please check your details.'}
 </div>}</div>
 <form onSubmit={e=>{
 e.preventDefault()
 const data=new FormData(e.currentTarget)
 if(!data.get('Appliance')){
  showError(true)
  e.currentTarget.querySelector<HTMLButtonElement>('[role=combobox]')?.focus()
  return
 }
 const read=(key:string)=>String(data.get(key)??'').trim()
 saveVisit({name:read('Name'),time:read('Time'),area:read('Area'),city:read('City')})
 set('Hello '+site.name+'! I’d like to request a repair.\n'+Array.from(data.entries(),([k,v])=>k+': '+v).join('\n'))
 next(step+1);e.currentTarget.closest('dialog')?.scrollTo(0,0)
 }}>
 <fieldset hidden={step!==0} disabled={false}>
 <Picker name="Appliance" values={[...site.services.map(s=>s.name),'Other']} initial={initial} onChange={()=>showError(false)}/>
 {missing&&<div role="alert">Choose an appliance to continue.</div>}
 <label>Brand<input name="Brand" placeholder="e.g. Samsung" required={!step} pattern=".*\S.*"/></label>
 <label>Describe the issue<textarea name="Issue" required={!step} maxLength={500}/></label></fieldset>
 <fieldset hidden={step!==1}>
 <label>Your name<input name="Name" pattern=".*\S.*" required={step===1} autoComplete="given-name"/></label>
 <Picker name="City" values={site.cities} initial={city}/>
 <label>Locality<input name="Area" pattern=".*\S.*" required={step===1}/></label>
 <label>Preferred time<input name="Time" pattern=".*\S.*" placeholder="Tomorrow afternoon" required={step===1}/></label></fieldset>
 {step===2&&<><pre>{msg}</pre>{site.whatsapp?<a className="btn" target="_blank" rel="noopener noreferrer" onClick={()=>announce('WhatsApp')} href={'https://wa.me/'+site.whatsapp+'?text='+encodeURIComponent(msg)}>Continue to WhatsApp <ArrowRight/></a>:<><p>Preview only. No WhatsApp number is configured. Nothing has been sent.</p><button type="button" className="btn" onClick={async()=>{try{await navigator.clipboard.writeText(msg);announce('Copied');document.querySelector('dialog')?.scrollTo(0,0)}catch{announce('Select the text above to copy manually')}}}>Copy request</button></>}</>}
 {step<2&&<button className="btn">{step?'Review request':'Continue'} <ArrowRight/></button>}
 {!!step&&<button type="button" onClick={()=>{next(step-1);announce('')}}>Back</button>}
 </form></div></dialog>
}
