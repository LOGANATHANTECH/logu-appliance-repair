import {Picker} from './Picker'
import {useState} from 'react'
import {site} from './siteData'
import {ArrowRight,X,CircleCheck,Sparkles} from 'lucide-react'
export function Booking({initial,city,close}:{initial:string,city:string,close:()=>void}){
 const [step,next]=useState(0),[msg,set]=useState(''),[status,announce]=useState('')
 return <dialog ref={el=>{if(el&&!el.open)el.showModal()}} onCancel={close}>
 <button className="close" aria-label="Close" onClick={close}><X/></button>
 <small>REQUEST A VISIT · {step+1} / 3</small><div className="meter"><b style={{width:(step+1)*100/3+'%'}}/></div><h2>{['What needs fixing?','Visit details','Review request'][step]}</h2>
 <div role="status" aria-live="polite">{step>0&&<div className="thanks" key={status||step}>
 {status==='Copied'?<CircleCheck/>:<Sparkles/>}
 {step===1?'Thanks for describing the issue! Where should we visit?':status==='Copied'?'Copied! Thanks for choosing '+site.name+'. Paste your request into a message to send it.':status||'Thanks! Your request is ready. Check the details before sending.'}
 </div>}</div>
 <form onSubmit={e=>{
 e.preventDefault()
 const data=new FormData(e.currentTarget)
 set('Hello '+site.name+'! I’d like to request a repair.\n'+Array.from(data.entries(),([k,v])=>k+': '+v).join('\n'))
 next(step+1);e.currentTarget.closest('dialog')?.scrollTo(0,0)
 }}>
 <fieldset hidden={step!==0} disabled={false}>
 <Picker name="Appliance" values={[...site.services.map(s=>s.name),'Other']} initial={initial}/>
 <label>Brand<input name="Brand" placeholder="e.g. Samsung" required={!step} pattern=".*\S.*"/></label>
 <label>Describe the issue<textarea name="Issue" required={!step} maxLength={500}/></label></fieldset>
 <fieldset hidden={step!==1}>
 <label>Your name<input name="Name" required={step===1} autoComplete="given-name"/></label>
 <Picker name="City" values={site.cities} initial={city}/>
 <label>Locality<input name="Area" required={step===1}/></label>
 <label>Preferred time<input name="Time" placeholder="Tomorrow afternoon" required={step===1}/></label></fieldset>
 {step===2&&<><pre>{msg}</pre>{site.whatsapp?<a className="btn" href={'https://wa.me/'+site.whatsapp+'?text='+encodeURIComponent(msg)}>Continue to WhatsApp <ArrowRight/></a>:<><p>Preview only. No WhatsApp number is configured. Nothing has been sent.</p><button type="button" className="btn" onClick={async()=>{try{await navigator.clipboard.writeText(msg);announce('Copied');document.querySelector('dialog')?.scrollTo(0,0)}catch{announce('Select the text above to copy manually')}}}>{status==='Copied'?'Copy again':'Copy request'}</button></>}</>}
 {step<2&&<button className="btn">{step?'Review request':'Continue'} <ArrowRight/></button>}
 {!!step&&<button type="button" onClick={()=>{next(step-1);announce('')}}>Back</button>}{status==='Copied'&&<button type="button" className="finish" onClick={close}>Done</button>}
 </form></dialog>
}
