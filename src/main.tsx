import {createRoot,hydrateRoot} from 'react-dom/client'
import {App} from './App'
import '@fontsource-variable/dm-sans'
import './style.css'
const el=document.getElementById('root')!
const app=<App path={location.pathname.replace(/\/?$/,'/')}/>
if(el.hasChildNodes()) hydrateRoot(el,app)
else createRoot(el).render(app)
