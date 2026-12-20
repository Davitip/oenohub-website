import { ArrowRight,ArrowUpRight,ChevronRight } from 'lucide-react'
import { answerFor, fieldGuideFor } from '@/seo/answers'
import { isProposedMark } from '@/lib/companyMarks'
import { byId, type Profile } from '@/seo/directory'
import { Link,Go,useCopy } from './ui'
import './profile.css'

export function Business({item}:{item:Profile}){
  const {t,lang,d}=useCopy()
  const {id,stage,logo,destination,related}=item
  const copy=item[lang]
  const reference=answerFor(id,lang)
  const guide=fieldGuideFor(id,lang)
  const academy=stage==='education'
  const farm=id==='vineai'||id==='agroai'
  const more=academy?'/education#'+id:farm?'/smart-farming#'+id:'/ecosystem?stage='+stage
  const query=academy?'stage=education&course='+id:'stage='+stage+'&business='+id
  const external=id==='aeb'||id==='estal'?t('პროდუქციის კატალოგი','Product catalogue'):
    id==='winehub'?t('გვერდი Facebook-ზე','Facebook page'):new URL(destination).hostname.replace(/^www\./,'')
  return <article className="business">
    <nav className="wrap crumbs" aria-label={t('გვერდის მდებარეობა','Breadcrumbs')}>
      <Link to="/">{d.nav.home}</Link><ChevronRight/>
      <Link to={academy?'/education':'/ecosystem'}>{academy?d.nav.education:t('ბრენდები','Brands')}</Link>
      <ChevronRight/><span aria-current="page">{copy.label}</span>
    </nav>
    <div className="profile-top">
      <div className="wrap">
        <div className="identity">
          {!isProposedMark(logo)&&<img className="profile-logo" src={logo} alt={copy.label} />}
          <h1>{copy.label}<span>{copy.topic}</span></h1>
          <p>{copy.lead}</p>
          <div className="profile-actions">
            <Go to={'/contact?'+query}>{academy?t('პროგრამის მოთხოვნა','Request programme'):t('კონსულტაცია','Enquire')}</Go>
            <a className="textlink" href={destination} target="_blank" rel="noreferrer">{external}<ArrowUpRight/></a>
          </div>
        </div>
        <div className="profile-photo"><img src={item.image} alt="" fetchPriority="high" /></div>
      </div>
    </div>
    <section className="wrap profile-advice">
      <div><h2>{copy.question}</h2><p>{copy.answer}</p>
        <Link className="textlink" to={more}>{academy?t('კურსის თემები','Course topics'):farm?t('ფუნქციების ნახვა','View examples'):t('ამ მიმართულების ბრენდები','Brands in this category')}<ArrowRight/></Link>
      </div>
      <div><h2>{academy?t('ჩარიცხვამდე','Before you enrol'):t('რა მოვამზადო?','What should I prepare?')}</h2><p>{copy.prepare}</p>
        <Link className="textlink" to={'/contact?'+query}>{t('მოგვწერეთ','Contact us')}<ArrowRight/></Link>
      </div>
    </section>
    {reference&&<section className="wrap profile-advice reference">
      <h2>{reference.question}</h2>
      <div><p>{reference.answer}</p>
        {id==='winehub'
          ? <Link className="textlink" to={'/contact?'+query}>{reference.label}<ArrowRight/></Link>
          : <a className="textlink" href={reference.url} target="_blank" rel="noreferrer">{reference.label}<ArrowUpRight/></a>}
      </div>
    </section>}
    {guide&&<aside className="wrap business-guide">
      <span>{t('პრაქტიკული გზამკვლევი','Practical guide')}</span>
      <a href={guide.url}>{guide.title}<ArrowUpRight size={19}/></a>
    </aside>}
    {reference&&<div className="wrap"><Link className="textlink guide-jump" to="/guides">{t('მარნის გზამკვლევი და კალკულატორი','Winery guide and calculator')}<ArrowRight/></Link></div>}
    <nav className="wrap profile-next" aria-label={t('დაკავშირებული გვერდები','Related pages')}>
      {related.map(key=>{const other=byId(key)
        return <Link key={key} to={other.path}><div><strong>{other[lang].label}</strong><span>{other[lang].topic}</span></div><ArrowRight/></Link>
      })}
    </nav>
  </article>
}
