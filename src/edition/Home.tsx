import {ArrowUpRight,ArrowRight} from 'lucide-react'
import {Seal} from './Emblems'
import {Link,Go,Film,useCopy} from './ui'
import {stages} from '@/lib/stages'
import {byId,network} from '@/seo/directory'
import {makers,institutes} from '@/lib/partners'
export function Home(){
 const {lang,t}=useCopy()
 return <>
  <section className="hero">
    <div className="still"><img src="/saperavi.png" alt={t('საფერავის მტევანი ღვინის წვეთით','A bunch of Saperavi grapes with a drop of wine')} fetchPriority="high" width="1536" height="1536"/></div>
    <div className="wrap intro">
      <p className="label"><span/>{t('მევენახეობა და მეღვინეობა','Viticulture and winemaking')}</p>
      <h1>{t('ღვინის','The wine')}<br/><em>{t('ეკოსისტემა','ecosystem')}</em></h1>
      <p className="deck">{t('ვენახის მოვლიდან ღვინის რეალიზაციამდე, აქ იპოვით საჭირო ტექნოლოგიებს, მასალებსა და პარტნიორებს.','Find the tools, materials and partners you need to care for your vineyard, make wine and bring it to market.')}</p>
      <div className="actions"><Go to="/ecosystem">{t('ბრენდების ნახვა','Explore brands')}</Go><Film/></div>
    </div>
  </section>
  <nav className="path" id="wine-path" aria-label={t('აირჩიეთ მიმართულება','Choose a stage')}>
    <div className="wrap four">{stages.map((stage,i)=><Link key={stage.id} to={'/ecosystem?stage='+stage.id}>
      <Seal id={i}/><div><small>0{i+1}</small><strong>{stage.title[lang]}</strong></div><ArrowUpRight/>
    </Link>)}</div>
  </nav>
  <section id="partners" className="wrap section partners">
    <div className="sectionTitle"><h2>{t('საერთაშორისო პარტნიორები','International partners')}</h2><Link className="textlink" to="/ecosystem">{t('ყველა ბრენდი','All brands')}<ArrowRight/></Link></div>
    <div className="makerline">
      {Object.entries(makers).map(([id,m])=><Link key={id} to={byId(id).path}><img src={m.logo} alt={m.name}/><span>{m.country[lang]}</span></Link>)}
    </div>
  </section>
  <section id="academies" className="dispatch" aria-label={t('ტექნოლოგიები და განათლება','Technology and education')}>
    <div className="wrap duo">{[{
      to:'/smart-farming',title:t('ჭკვიანი მეურნეობა','Smart farming'),photo:'/grow/vineyard.webp',
      sub:t('ვენახისა და სხვა კულტურების მონიტორინგი VineAI-სა და AgroAI-სთან ერთად.','Monitor vineyards and other crops with VineAI and AgroAI.'),
      kids:[['vineai','VineAI.ge'],['agroai','AgroAI.ge']]
    },{
      to:'/education',title:t('განათლება','Education'),photo:'/academy.webp',
      sub:t('სომელიესა და ვისკის საერთაშორისო სასწავლო პროგრამები თბილისში.','International sommelier and whisky programmes in Tbilisi.'),
      kids:Object.entries(institutes).map(([id,inst])=>[id,inst.name])
    }].map(item=><article key={item.to}><Link className="story" to={item.to}><div className="storyphoto"><img src={item.photo} loading="lazy" alt=""/></div><h2>{item.title}<ArrowUpRight/></h2></Link>
      <p>{item.sub}</p><div className="twoLinks">{item.kids.map(([id,name])=><Link to={item.to+'#'+id} key={id}>{item.to==='/education'&&<img src={institutes[id as 'isg'|'ewa'].logo} alt=""/>}<span>{name}</span><ArrowUpRight size={18}/></Link>)}</div>
    </article>)}</div>
  </section>
  <section className="wrap business-index" aria-labelledby="home-companies">
    <div className="sectionTitle">
      <h2 id="home-companies">{t('კომპანიები და სერვისები','Companies and services')}</h2>
      <Link className="textlink" to="/about#companies">{t('ჩვენ შესახებ','About us')}<ArrowRight/></Link>
    </div>
    <ul>{network.map(item=><li key={item.id}>
      <Link to={item.path}><span><strong>{item[lang].label}</strong>{item[lang].topic}</span><ArrowUpRight size={19}/></Link>
    </li>)}</ul>
  </section>
  <section className="wrap section guide-teaser"><h2>{t('რამდენი ბოთლი და ყუთი დაგჭირდებათ ღვინის ჩამოსასხმელად?', 'How many bottles and cases will your batch fill?')}</h2>
    <Go to="/guides">{t('მარნის გზამკვლევი','Winery guide')}</Go>
  </section>
 </>
}
