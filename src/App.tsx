import {Picker} from './Picker'
import {Showcase} from './Showcase'
import {useEffect,useState,type CSSProperties} from 'react'
import {ArrowRight,ArrowUpRight,MapPin,CircleCheck,Menu,X,House,ShieldCheck,CalendarDays,Check,Plus,Wrench} from 'lucide-react'
import {site as d} from './siteData'
import {Booking} from './Booking'
export function App({path}:{path:string}){
 const [notice,notify]=useState('')
 useEffect(()=>{const timer=setTimeout(()=>notify(''),3000);return ()=>clearTimeout(timer)},[notice])
 const [city,change]=useState(d.cities[0]),[menu,toggle]=useState(false),[booking,open]=useState<string|null>(null)
 useEffect(()=>{
 const saved=sessionStorage.getItem('city')
 if(saved&&d.cities.includes(saved))change(saved)
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('seen')}))
 document.querySelectorAll('article,details').forEach(el=>observer.observe(el))
 return ()=>observer.disconnect()
 },[])
 const item=d.services.find(s=>s.path===path),home=path==='/',services=path==='/services/',contact=path==='/contact/',about=path==='/about/'
 const scene=about?d.pageImages.about:contact?d.pageImages.contact:item?d.scenes[d.services.indexOf(item)]:undefined
 const book=()=>{toggle(false);open(home?'':item?.name||d.services[0].name)}
 const logo=<a href="/" className="logo"><span><House strokeWidth={2.6}/><Check size={12} strokeWidth={4}/></span><b>{d.name.split(' ')[0]}<sub>{d.name.split(' ').slice(1).join(' ')}</sub></b></a>
 const links=Object.entries(d.pages).map(([href,title])=><a key={href} href={href} className={path===href||(item&&href==='/services/')?'active':''}>{title}</a>)
 return <div style={{'--blue':d.accent} as CSSProperties}>
 <header><div className="wrap row">{logo}<nav className={menu?'show':''}>{links}</nav>
 <Picker name="City" values={d.cities} initial={city} onPick={v=>{change(v);sessionStorage.setItem('city',v);toggle(false);notify(v)}}/>
 {notice&&<div role="status" className="toast"><CircleCheck/> Thanks! Your city is set to {notice}.</div>}
 <button className="btn" onClick={book}>Book a service <ArrowUpRight/></button>
 <button className="menu" aria-label="Menu" aria-expanded={menu} onClick={()=>toggle(!menu)}>{menu?<X/>:<Menu/>}</button></div></header>
 <main>
 {home?<Showcase city={city} book={book}/>:!services&&<section className={about?'ice about':'ice'}><div className="wrap hero"><div>
 <small><i/> {item?'Repair service':about?'About us':contact?'Contact us':'Serving '+city}</small>
 <h1>{item?item.name+' repair':about?d.name:contact?'Let’s talk repairs.':'Page not found'}</h1>
 <p>{item?item.issues+'. All brands served in '+city+'.':about?d.about:contact?'Request a visit in '+city+'. Change cities above.':<a href="/">Return home</a>}</p>
 <div className="actions"><button className="btn" onClick={book}>Book a visit <ArrowRight/></button>
 {contact&&d.phone?<a href={'tel:'+d.phone}>{d.phone}</a>:<a className="btn light" href={home?'#services':'/services/'}>Services <ArrowRight/></a>}</div>
 {contact&&<p>Service areas · {d.cities.join(', ')}</p>}</div>
 <div className={'visual '+(!scene?'product':'')}><img src={scene?scene.src:item?.image} alt={scene?scene.task:item?.name}/>
 <div className="badge"><span><ShieldCheck/></span><div>Doorstep service<b><MapPin size={13}/>{city}</b></div></div></div>
 </div></section>}
 {(home||services||item)&&<section className="wrap block" id="services"><div className="row"><div><small><Wrench size={16}/> Our services</small>{services?<h1>Appliance services</h1>:<h2>{item?'Other services':'What needs fixing?'}</h2>}</div>
 {home&&<a className="more" href="/services/">View all services <ArrowRight/></a>}</div>
 <div className="grid">{d.services.filter(s=>s!==item).map((s,i)=><article key={s.path} style={{animationDelay:i*65+'ms'}}><a href={s.path}><img src={s.image} alt=""/>{s.name}{services&&<p>{s.issues}</p>}<ArrowUpRight size={18}/></a></article>)}</div></section>}
 <section className="dark"><div className="wrap block"><small><CalendarDays size={17}/> How it works</small><h2>From request to repair</h2><div className="steps">{d.steps.map(([title,desc],i)=><article key={title}><strong>0{i+1}</strong><h3>{title}</h3><p>{desc}</p></article>)}</div></div></section>
 <section className="wrap block faq"><h2>Common questions</h2>{d.faq.map(([q,a])=><details key={q}><summary>{q}<Plus/></summary><p>{a}</p></details>)}</section>
 </main><footer><div className="wrap row">{logo}{links}<button className="btn" onClick={book}>Book a service <ArrowRight/></button></div></footer>
 {booking!==null&&<Booking initial={booking} city={city} close={()=>open(null)}/>}</div>
}
