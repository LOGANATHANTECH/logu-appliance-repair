import {useEffect,useRef,useState} from 'react'
import {ArrowLeft,ArrowRight,ArrowDown,Pause,Play} from 'lucide-react'
import {site} from '../siteData'
const scenes=site.scenes
export function Showcase({city,book}:{city:string,book:()=>void}){
 const [index,set]=useState(0)
 const [paused,pause]=useState(false)
 const start=useRef(0)
 const scene=scenes[index]
 const move=(delta:number)=>set(n=>(n+delta+scenes.length)%scenes.length)
 useEffect(()=>{
  const media=matchMedia('(prefers-reduced-motion: reduce)')
  const update=()=>pause(media.matches)
  update()
  media.addEventListener('change',update)
  return ()=>media.removeEventListener('change',update)
 },[])
 return <section className={'showcase'+(paused?' paused':'')}>
 <div className="aurora" aria-hidden="true"/><div className="wrap stage">
 <div className="copy">
 <small><i/> Serving {city}</small>
 <h1>{site.headline.map(line=><span key={line}><b>{line}</b></span>)}</h1>
 <p>{site.intro}</p>
 <div className="actions"><button className="btn" onClick={book}>Book a visit <ArrowRight/></button><a href="#services">Our services <ArrowDown size={18}/></a></div>
 </div>
 <div className="reel" aria-label="Repairs at home" onTouchStart={e=>start.current=e.touches[0].clientX} onTouchEnd={e=>{const dx=e.changedTouches[0].clientX-start.current;if(Math.abs(dx)>48)move(dx<0?1:-1)}}>
 {scenes.map((s,i)=><img key={s.src} src={s.src} alt={s.task} className={i===index?'current':''} aria-hidden={i!==index}/>)}
 <div className="sweep" key={index+"s"}/><div className="marker" key={scene.src} style={{left:scene.x+'%',top:scene.y+'%'}}/>
 <div className="caption" key={scene.task}><strong>{scene.question}</strong>{scene.task}</div>
 <div className="controls">
 <button aria-label="Previous repair" onClick={()=>move(-1)}><ArrowLeft/></button>
 <button aria-label={paused?'Play':'Pause'} onClick={()=>pause(!paused)}>{paused?<Play/>:<Pause/>}</button>
 <button aria-label="Next repair" onClick={()=>move(1)}><ArrowRight/></button>
 </div>
 <div className="timeline" key={index}>{scenes.map((s,i)=><span key={s.src} className={i<index?'done':''}>{i===index&&<b onAnimationEnd={()=>move(1)}/>}</span>)}</div>
 </div></div></section>
}
