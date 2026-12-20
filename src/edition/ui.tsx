import { useState, useEffect, useRef, type ReactNode } from 'react'
import { Link as RouteLink, useLocation, NavLink } from 'react-router'
import { ArrowUpRight, ArrowRight, X, Play, Menu, ArrowUp } from 'lucide-react'
import { useLang } from '@/i18n/LanguageContext'
import { localizedPath } from '@/i18n/localePath'
export function useCopy(){
 const {lang,d}=useLang()
 return {lang,d,t:(ka:string,en:string)=>lang==='ka'?ka:en}
}
export function Link({to,children,className,aria}:{to:string;children:ReactNode;className?:string;aria?:string}){
 const {lang}=useLang()
 return <RouteLink className={className} to={localizedPath(to,lang)} aria-label={aria}>{children}</RouteLink>
}
export function Go({to,children,light=false}:{to:string;children:ReactNode;light?:boolean}){
 return <Link className={light?'go white':'go'} to={to}>{children}<ArrowRight/></Link>
}
export function Brand({light=false}:{light?:boolean}){
 const {d}=useCopy()
 return <Link to="/" aria={d.nav.logoAria} className={light?'brand light':'brand'}><img src="/logos/classic.svg" alt="OenoHub.ge" width="544" height="116"/></Link>
}
export function Head(){
 const {pathname,search,hash,key}=useLocation()
 const {d,lang,t}=useCopy()
 const [open,toggle]=useState(false)
 const trigger=useRef<HTMLButtonElement>(null)
 const flip=localizedPath(pathname+search+hash,lang==='ka'?'en':'ka')
 useEffect(()=>{toggle(false)},[key])
 useEffect(()=>{
  if(!open)return
  const esc=(e:KeyboardEvent)=>{if(e.key==='Escape'){toggle(false);trigger.current?.focus()}}
  window.addEventListener('keydown',esc)
  return ()=>window.removeEventListener('keydown',esc)
 },[open])
 return <header><div className="wrap top"><Brand/>
 <nav aria-label={d.nav.mainNavAria} id="menu" data-open={open}>
 {[['/',d.nav.home],['/ecosystem',t('ბრენდები','Brands')],['/smart-farming',d.nav.technology],['/education',d.nav.education],['/about',d.nav.about]].map(([path,label])=>
 <NavLink key={path} to={localizedPath(path,lang)} end={path==='/'} onClick={()=>toggle(false)}>{label}</NavLink>)}
 <Link className="mobile-entry" to="/contact">{d.nav.contact} <ArrowUpRight/></Link>
 </nav><div className="top-end">
 <RouteLink className="lang" to={flip} title={d.nav.switchLangAria}><span data-current={lang==='ka'}>KA</span><i/><span data-current={lang==='en'}>EN</span></RouteLink>
 <Link className="contact-link" to="/contact">{d.nav.contact} <ArrowUpRight/></Link>
 <button ref={trigger} type="button" aria-expanded={open} aria-controls="menu" className="menu-trigger" aria-label={open?d.nav.closeMenu:d.nav.openMenu} onClick={()=>toggle(!open)}>{open?<X/>:<Menu/>}</button></div>
 </div>{open&&<div className="veil" onClick={()=>toggle(false)} />}</header>
}
export function Foot(){
 const {d,t}=useCopy()
 return <footer><div className="wrap">
  <div className="closing"><h2>{t('დაგვიკავშირდით','Get in touch')}</h2><Go to="/contact" light>{t('მოგვწერეთ','Write to us')}</Go></div>
  <div className="contacts"><Brand light/><a href="mailto:info@oenohub.ge">info@oenohub.ge</a><a href="tel:+995510102090">+995 510 10 20 90</a><span>{d.footer.city}</span></div>
  <div className="base"><span>{d.footer.rights}</span><Link to="/about#companies">{t('ყველა კომპანია','All companies')}</Link><a href="#top">{t('დასაწყისი','Back to top')} <ArrowUp size={16}/></a></div>
 </div></footer>
}
export function Film(){
 const box=useRef<HTMLDialogElement>(null)
 const ref=useRef<HTMLVideoElement>(null)
 const {t,lang}=useCopy()
 return <>
  <button className="watch" onClick={()=>{box.current?.showModal();ref.current?.play().catch(()=>{})}}><i><Play size={14} fill="currentColor"/></i>{t('ფილმის ნახვა','Play film')}</button>
  <dialog ref={box} aria-label={t('OenoHub-ის ფილმი','OenoHub film')} onClose={()=>ref.current?.pause()} onClick={e=>{if(e.target===box.current)box.current?.close()}}>
   <div className="screen"><button aria-label={t('დახურვა','Close')} onClick={()=>box.current?.close()}><X/></button>
   <video ref={ref} playsInline controls preload="none" src="/classic-film.mp4"><track kind="subtitles" label="English" srcLang="en" src="/classic-en.vtt" default={lang==='en'}/></video></div>
  </dialog>
 </>
}
