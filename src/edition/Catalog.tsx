import {useSearchParams} from 'react-router'
import {Search,X,ArrowUpRight,ArrowRight} from 'lucide-react'
import {stages,allListings,brandsFor,brandNames} from '@/lib/stages'
import {byId} from '@/seo/directory'
import {makers} from '@/lib/partners'
import {isProposedMark} from '@/lib/companyMarks'
import {useCopy,Link,Go} from './ui'
const accents=['/grow/vineyard.webp','/marani.webp','/corks.webp','/distribution.webp']
export function Catalog(){
 const {lang,t,d}=useCopy()
 const [params,change]=useSearchParams()
 const term=params.get('q') ?? ''
 function write(value:string){
   const next=new URLSearchParams(params)
   if(value) next.set('q',value)
   else next.delete('q')
   change(next,{replace:true,preventScrollReset:true})
 }
 const index=stages.findIndex(s=>s.id===params.get('stage'))
 const selected=stages[index]
 const entries=selected?brandsFor(selected):allListings
 const hints=[t('დააკვირდით ვაზის ზრდას, ამინდსა და დაავადებების რისკს.','Follow vine growth, weather and disease risks.'),t('ენოლოგიური პროდუქტები, ფილტრაცია, შეფუთვა და ღვინის შენახვა მარნებისთვის.','Oenology, filtration, packaging and storage for your wines.'),t('შეარჩიეთ მინის ბოთლი და თქვენი ღვინისთვის შესაფერისი საცობი.','Choose a glass bottle and closure for your wine.'),t('იპოვეთ პარტნიორი შენახვის, ტრანსპორტირებისა და გაყიდვებისთვის.','Find partners for storage, logistics and sales.')]
 const data=entries.filter(({id,name})=>[brandNames[id],name,d.companies.items[id].description,id,byId(id).ka.topic,byId(id).en.topic,byId(id).ka.description,byId(id).en.description,id==='gs'?'GS Consulting GSC ჯი ეს კონსალტინგი':'',...stages.filter(s=>s.brands.some(b=>b===id)).flatMap(s=>[s.title.ka,s.title.en])].join(' ').toLowerCase().includes(term.trim().toLowerCase().replace(/ბოთლი$/, 'ბოთლ')))
 function pick(id:string){
   const next=new URLSearchParams(params)
   next.delete('q')
   if(id) next.set('stage',id)
   else next.delete('stage')
   change(next)
 }
 return <section className="catalog">
  <div className="catalog-top"><div className="wrap"><div>
   <p className="label"><span/>OenoHub.ge &nbsp; / &nbsp; {t('ეკოსისტემა','Ecosystem')}</p>
   <h1>{selected?selected.title[lang]:t('ბრენდები','Brands')}</h1>
   <p className="deck">{selected?hints[index]:t('მოძებნეთ კომპანია სახელით, პროდუქტით ან მომსახურებით.','Find a company by name, product or service.')}</p>
   </div><div className="crop"><img key={index} src={accents[index]||'/saperavi.webp'} alt=""/></div></div>
  </div>
  <div className="wrap">
   <div className="filters">
    <div className="pills" role="group" aria-label={t('მიმართულება','Area')}>
    <button aria-pressed={!selected} onClick={()=>pick('')}>{t('ყველა','All')}</button>
    {stages.map(s=><button key={s.id} aria-pressed={s===selected} onClick={()=>pick(s.id)}>{s.title[lang]}</button>)}
    </div>
    <div className="search"><Search size={19}/><input value={term} onChange={e=>write(e.target.value)} aria-label={t('ძებნა','Search')} placeholder={t('ძებნა','Search')}/>{term&&<button onClick={()=>write('')} aria-label={t('გასუფთავება','Clear')}><X size={17}/></button>}</div>
   </div>
   <div className="result"><span aria-live="polite">{t('შედეგი','Results')} <b>({data.length})</b></span>
   {selected&&<Link to={'/contact?stage='+selected.id} className="textlink">{t('კონსულტაცია','Ask a question')} <ArrowRight/></Link>}</div>
   <div className="entries">{data.map(({id,url,logo})=>{
    const maker=makers[id as keyof typeof makers]
    return <article key={id}>
      <a className="brandCard" href={url} target="_blank" rel="noreferrer">
        <div className="mark"><img src={logo} alt={brandNames[id]}/><ArrowUpRight aria-hidden/></div>
        <h2>{brandNames[id]} {maker&&<small>{maker.country[lang]}</small>}</h2><p>{d.companies.items[id].description}</p>
        {isProposedMark(logo)&&<small>{t('ლოგოს ვარიანტი','Proposed logo')}</small>}
      </a>
      <Link className="business-link" to={byId(id).path} aria={brandNames[id]+' · '+byId(id)[lang].topic}>{t('დეტალები','Details')}<ArrowRight/></Link>
      {(id==='vineai'||id==='agroai')&&<Link to={'/smart-farming#'+id} className="textlink">{t('ფუნქციების ნახვა','See features')}<ArrowRight/></Link>}
    </article>
   })}</div>
   {!data.length&&<div className="empty"><p>{t('ამ სახელით ან აღწერით ბრენდი ვერ მოიძებნა.','No brands match this name or description.')}</p><button className="textlink" onClick={()=>pick('')}>{t('ყველა ბრენდი','View all brands')}<ArrowRight/></button></div>}
   <div className="tail"><Go to={selected?'/contact?stage='+selected.id:'/contact'}>{t('დაგვიკავშირდით','Ask us')}</Go></div>
  </div>
 </section>
}
