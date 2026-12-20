import { useState,type FormEvent } from 'react'
import { useSearchParams } from 'react-router'
import { ArrowRight,ArrowUpRight,ChevronDown } from 'lucide-react'
import {byId,profiles,network} from '@/seo/directory'
import {stages} from '@/lib/stages'
import {institutes} from '@/lib/partners'
import { companyMarks } from '@/lib/companyMarks'
import { platforms } from './fields'
import credits from '@/lib/farmImages.json'
import {Link,Go,useCopy,Film} from './ui'
function Platform({item}:{item:typeof platforms[number]}){
 const {lang,t}=useCopy()
 const [active,set]=useState(0)
 const {id,name,slides}=item
 const shot=slides[active]
 const source=shot.credit?credits[shot.credit]:null
 return <section id={id} className="platform split">
  <div className="featuretext">
   <p className="label"><span/>{item.topic[lang]}</p>
   <h2><img src={companyMarks[id]} alt=""/>{name}<em>.ge</em></h2>
   <p>{item.body[lang]}</p>
   <a href={item.destination[lang]} className="go" target="_blank" rel="noreferrer">{t('გახსენით ','Visit ')}{name}.ge<ArrowUpRight/></a>
   <Link to={byId(id).path} className="business-link">{name} · {byId(id)[lang].topic}<ArrowRight/></Link>
  </div>
  <div className="galleries">
   <figure><div className="featurephoto" key={shot.photo}>
   {shot.video?<video muted playsInline controls poster={'/grow/'+shot.photo} src={'/grow/'+shot.video} aria-label={shot.label[lang]}/>:<img src={'/grow/'+shot.photo} alt={shot.label[lang]}/>}</div>
   <div className="pills" role="group" aria-label={item.examples[lang]}>{slides.map((s,i)=><button key={s.photo} onClick={()=>set(i)} aria-pressed={i===active}>{s.label[lang]}</button>)}</div>
   <figcaption aria-live="polite">{shot.text[lang]}
   <small>{source?<><a href={source.source} target="_blank" rel="noreferrer">{source.artist} · Wikimedia Commons</a> · <a href={source.terms} target="_blank" rel="noreferrer">{source.license}</a></>:t('საჩვენებელი მასალა · VineAI.ge','Demo · VineAI.ge')}</small></figcaption>
   </figure>
  </div>
 </section>
}
function Lead({title,links,topic}:{title:string;links:string[][];topic:string}){
 return <div className="lead"><div className="wrap"><p className="label"><span/>{topic}</p>
 <h1>{title}</h1>
 <div className="leadlinks">{links.map(([to,name])=><Link key={to} to={to}>{name}<ArrowRight/></Link>)}</div>
 </div></div>
}
export function Farm(){
 const {t,d}=useCopy()
 return <>
 <Lead title={t('ჭკვიანი მეურნეობა','Smart farming')} topic={d.nav.technology} links={platforms.map(p=>['/smart-farming#'+p.id,p.name+'.ge'])}/>
 <div className="wrap">{platforms.map(item=><Platform item={item} key={item.id}/>)}</div>
 </>
}
export function School(){
 const {d,t,lang}=useCopy()
 const school=d.education
 return <>
  <Lead title={t('ღვინო და ვისკი','Wine & whisky')} topic={t('საერთაშორისო განათლება','International education')} links={['isg','ewa'].map((id,i)=>['/education#'+id,i===0?school.hero.primary:school.hero.secondary])}/>
  <div className="wrap">{(['isg','ewa'] as const).map(id=><section id={id} className="split course" key={id}>
   <div className="coursepic"><img src={id==='isg'?'/edu-sommelier.png':'/edu-whisky.png'} alt={school[id].imageAlt}/></div>
   <div className="featuretext">
    <img className="academy" src={institutes[id].logo} alt={institutes[id].name}/>
    <h2>{institutes[id].name}</h2><p>{school[id].lead}</p>
    {school[id].programs.map(p=><details key={p.title}><summary>{p.title}<ChevronDown/></summary><p>{p.desc}</p></details>)}
    <details><summary>{t('პრაქტიკა და სერტიფიკატი','Practice and certification')}<ChevronDown/></summary>{school[id].checklist.map(a=><p key={a}>{a}</p>)}</details>
    <Go to={'/contact?stage=education&course='+id}>{t('პროგრამის მოთხოვნა','Request programme')}</Go>
    <Link to={byId(id).path} className="business-link">{id.toUpperCase()} · {byId(id)[lang].topic}<ArrowRight/></Link>
   </div>
  </section>)}
  <section className="section steps"><h2>{t('როგორ ჩავეწერო?','How do I enrol?')}</h2><div>{school.steps.items.map((s,i)=><article key={s.title}><small>0{i+1}</small><h3>{s.title}</h3><p>{s.desc}</p></article>)}</div></section>
  </div>
 </>
}
export function About(){
 const {d,t,lang}=useCopy()
 return <>
  <section className="about"><img className="estate" src="/estate.webp" alt=""/><div className="wrap"><p className="label"><span/>{d.nav.about}</p><h1>OenoHub.ge</h1>
  <p className="deck">{t('ერთ სივრცეში ვაერთიანებთ 11 კომპანიას, რომლებიც მევენახეებსა და მეღვინეებს ვენახის მოვლაში, წარმოებასა და გაყიდვებში ეხმარებიან.','We bring together 11 companies that support growers and winemakers in the vineyard, the cellar and the market.')}</p><Film/></div></section>
  <section id="companies" className="wrap network section">
   <h2>{t('რომელი კომპანიები შედიან OenoHub-ში?', 'Which companies are part of OenoHub?')}</h2>
   <p>{t('აქ ნახავთ 11 კომპანიის პროფილს. საერთაშორისო ბრენდების გვერდებზე გაეცნობით საქართველოში ხელმისაწვდომ პროდუქტებსა და მომსახურებას.', 'The directory covers 11 businesses in Georgia. For international brands, each profile covers the products and services available locally.')}</p>
   <ul>{network.map(p=><li key={p.id}><Link to={p.path}>
     <span><strong>{p[lang].label}</strong>{p[lang].topic}</span><ArrowRight aria-hidden/>
   </Link></li>)}</ul>
  </section>
  <div className="wrap"><section className="section aboutContent"><h2>{d.about.story.heading}</h2><div>{d.about.timeline.stages.map((s,i)=><details key={s.title} open={i===0}><summary>{s.title}<ChevronDown/></summary><p>{s.text}</p></details>)}
  <Go to="/ecosystem">{t('ბრენდების გაცნობა','Meet the brands')}</Go></div></section></div>
 </>
}
export function Contact(){
 const {d,t,lang}=useCopy()
 const [params]=useSearchParams()
 const f=d.contact.form
 const topics=[...stages.map(s=>[s.id,s.title[lang]]),...f.topics.map((x,i)=>[['general','tech','packaging','logistics','education','partner'][i],x.split(' (')[0]]),['isg',institutes.isg.name],['ewa',institutes.ewa.name]]
 const business=profiles.find(p=>p.id===params.get('business'))
 const target=params.get('course')||params.get('stage')||''
 function prepare(e:FormEvent<HTMLFormElement>){
  e.preventDefault()
  const data=new FormData(e.currentTarget)
  const label=topics.find(a=>a[0]===data.get('area'))?.[1]
  const body=[data.get('message'),' ',data.get('name'),data.get('email'),data.get('phone')].join('\n')
  window.location.href='mailto:info@oenohub.ge?subject='+encodeURIComponent(['OenoHub',business?.[lang].label,label].filter(Boolean).join(' · '))+'&body='+encodeURIComponent(body)
 }
 return <div className="wrap">
  <section className="enquiry">
   <div><p className="label"><span/>OenoHub.ge</p><h1>{d.nav.contact}</h1>
   <a href="mailto:info@oenohub.ge">info@oenohub.ge <ArrowUpRight/></a>
   {['+995 510 10 20 90','+995 577 14 14 87'].map(n=><div className="phone" key={n}><a href={'tel:'+n.replaceAll(' ','')}>{n}</a><a href={'https://wa.me/'+n.replace(/\D/g,'')} rel="noreferrer" target="_blank">WhatsApp <ArrowUpRight size={16}/></a></div>)}
   <p>{d.footer.city}<br/>{d.contact.direct.hoursValue}</p></div>
   <form onSubmit={prepare} id="write">{business&&<strong>{business[lang].label}</strong>}<label>{f.topic}<select name="area" defaultValue={target} required>
    <option value="">{f.topicPh}</option>{topics.map(([id,text])=><option value={id} key={id}>{text}</option>)}
   </select></label>
   <label>{f.name}<input required name="name" autoComplete="name" pattern=".*\S.*" maxLength={100}/></label>
   <div><label>{f.email}<input required name="email" type="email" autoComplete="email" maxLength={140}/></label>
   <label>{f.phone}<input name="phone" type="tel" autoComplete="tel" maxLength={45}/></label></div>
   <label>{f.message}<textarea required name="message" rows={4} maxLength={1000}/></label>
   <button className="go">{f.submit}<ArrowUpRight/></button>
   <small>{t('წერილი თქვენს ელფოსტაში გაიხსნება. გაგზავნამდე შეგიძლიათ შეასწოროთ.','Your mail app will open a draft. Review it there before sending.')}</small>
   </form>
  </section>
  <section className="section aboutContent"><h2>{d.contact.faq.heading}</h2><div>{d.contact.faq.items.map((s,i)=><details key={s.q}><summary>{s.q}<ChevronDown/></summary><p>{i===1?t('ბოთლებისთვის ნახეთ ESTAL და Vidrala, საცობებისთვის კი Portugalia Cork და Agglotap. შეკვეთისთვის პირდაპირ დაუკავშირდით ბრენდს ან მოგვწერეთ.','See ESTAL and Vidrala for bottles, Portugalia Cork and Agglotap for closures. Contact the brand or email us to place an order.'):s.a}</p></details>)}</div></section>
 </div>
}
