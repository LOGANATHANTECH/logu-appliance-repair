import {renderToString} from 'react-dom/server'
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs'
import {App,site} from "./.ssr/server.js"
 const {createElement}=await import('react')
 const html=readFileSync('dist/index.html','utf8')
 for(const [path,label] of [...Object.entries(site.pages),...site.services.map(s=>[s.path,s.name+' repair'])]){
 const dir='dist'+path
 mkdirSync(dir,{recursive:true})
 const title=(path==='/'?'Home appliance repair in '+site.cities[0]:label)+' | '+site.name
 writeFileSync(dir+'index.html',html.replace('<title>Appliance repair</title>',()=>renderToString(createElement('title',null,title))+renderToString(createElement('meta',{name:'description',content:label+' • '+site.intro}))).replace('<div id="root"></div>',()=>'<div id="root">'+renderToString(createElement(App,{path}))+'</div>'))
 }
