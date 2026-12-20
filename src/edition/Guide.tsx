import {useState} from 'react'
import {ArrowRight} from 'lucide-react'
import {byId} from '@/seo/directory'
import {Link,useCopy} from './ui'
import './guide.css'

const sections = [
  {ids:['vineai','agroai'], ka:['რა უნდა ვიცოდე მოსავლის აღებამდე?', 'თუ ვენახის ნაწილები განსხვავებულად ვითარდება, VineAI-ის რუკით შეარჩიეთ შესამოწმებელი რიგები. ადგილზე შეადარეთ ყურძნის სიმწიფე და გადაწყვიტეთ, რომელი ნაკვეთის მოსავალი მიიღოთ ცალკე. სხვა კულტურების ნაკვეთების, ამინდისა და მორწყვის დაგეგმვაში AgroAI დაგეხმარებათ.'],
   en:['What should I check before harvest?', 'If growth varies across a vineyard, use the VineAI map to choose rows to inspect. Compare ripeness in the field and decide which blocks to receive separately. AgroAI helps plan field work and irrigation for other crops using local conditions.']},
  {ids:['oeno','aeb','filtrox','dorsan'],ka:['რა მჭირდება დუღილისა და ფილტრაციის დასაგეგმად?', 'Oeno.ge-ის კატალოგში შეადარეთ AEB-ის საფუარის სამუშაო ტემპერატურა მარნის შესაძლებლობებს. ფილტრაციისთვის ჩაინიშნეთ პარტიის მოცულობა, ღვინის სიმღვრივე და ფილტრის მოდელი. FILTROX-ისა და Dorsan-ის ფირფიტები შეადარეთ ტექნიკური აღწერით და მცირე პარტიაზე გამოცადეთ.'],
   en:['How do I plan fermentation and filtration?', 'Use the Oeno.ge catalogue to match AEB yeast working temperatures to cellar conditions. For filtration, record batch volume, wine turbidity and filter model. Compare FILTROX and Dorsan sheet specifications and run a small trial.']},
  {ids:['vidrala','estal','portugaliacork','agglotap'],ka:['როგორ შევათავსო ბოთლი და საცობი?', 'Vidrala-ს ან ESTAL-ის ბოთლის ნახაზზე მოძებნეთ ყელის შიდა ზომები. გაუგზავნეთ ნახაზი საცობის მომწოდებელს. ბუნებრივი კორპისთვის შეამოწმეთ Portugalia Cork-ის ასორტიმენტი, ტექნიკური საცობებისთვის კი AggloTap-ის მოდელები. საცდელი ჩამოსხმისას შეამოწმეთ დახუფვა, ეტიკეტი და ყუთში მოთავსება.'],
   en:['How do I match a bottle and closure?', 'Find the internal neck dimensions on the Vidrala or ESTAL drawing and send it to the closure supplier. Compare natural cork options from Portugalia Cork and technical closures from AggloTap. Test the closure, label and carton fit on the line.']},
  {ids:['winelens','primelogistics','winehub'],ka:['ვის მივმართო შენახვის, გადაზიდვისა და გაყიდვისთვის?', 'თუ ბოთლების შენახვა და შეკვეთების მიხედვით შეფუთვა გჭირდებათ, WineLens-ს გაუზიარეთ ღვინის კოდები და მოსალოდნელი შეკვეთების რაოდენობა. პალეტებით გადაზიდვისთვის Prime Logistics-ს მიუთითეთ წონა და მარშრუტი. დისტრიბუციისთვის Wine Hub-ს წარუდგინეთ ღვინის აღწერა, ფასი და ყოველთვიური მიწოდების მოცულობა.'],
   en:['Who handles storage, shipping and distribution?', 'For storage and order packing, send wine codes and expected order counts to WineLens. For pallet freight, give Prime Logistics the weight and route. For distribution, prepare a wine description, price and monthly supply volume for Wine Hub.']},
  {ids:['gs'],ka:['თუ მარანს დისტილერიაც ემატება?', 'დისტილერიისთვის ცალკე განსაზღვრეთ ნედლეულის წყარო, სასმლის ტიპი და წლიური მოცულობა. Global Spirits Consulting-თან პროექტის განხილვისას დააზუსტეთ, მოცულობას მზა სასმლის ლიტრებში ითვლით თუ სუფთა ალკოჰოლის ეკვივალენტში.'],
   en:['What if the winery also plans a distillery?', 'Prepare a separate brief for the raw material, spirit style and annual volume. When discussing the project with Global Spirits Consulting, specify whether volumes refer to litres of finished product or litres of pure alcohol.']},
]

function Planner(){
 const {t,lang}=useCopy()
 const [litres,change]=useState('900')
 const [ml,size]=useState(750)
 const [pack,count]=useState(6)
 const valid=/^\d{1,8}([.,]\d{1,3})?$/.test(litres.trim())
 const total=Math.round(Number(litres.replace(',','.'))*1000)
 const bottles=Math.floor(total/ml)
 const f=(value:number)=>new Intl.NumberFormat(lang==='ka'?'ka-GE':'en-GB').format(value)
 const metrics=[
   [t('სავსე ბოთლი','Full bottles'),bottles],
   [t('სრული ყუთი','Full cases'),Math.floor(bottles/pack)],
   [t('ცალკე ბოთლი','Loose bottles'),bottles%pack],
   [t('ნაშთი, მლ','Remaining ml'),total%ml],
 ] as const
 return <section className="batch">
   <h2>{t('რამდენი ბოთლი და ყუთი დამჭირდება?', 'How many bottles and cases will I need?')}</h2>
   <p>{t('მაგალითად, 900 ლიტრი ღვინო ავსებს 1 200 ბოთლს, თუ თითოეული 750 მლ-ია. ექვსბოთლიანი შეფუთვით ეს 200 სრული ყუთია.', 'For example, 900 litres of wine fills 1,200 bottles of 750 ml each. That makes 200 full cases of six.')}</p>
   <div className="batch-fields">
    <label>{t('ღვინო, ლ','Wine, litres')}<input inputMode="decimal" value={litres} onChange={e=>change(e.target.value)} aria-invalid={!valid||!total}/></label>
    <label>{t('ბოთლი, მლ','Bottle, ml')}<select value={ml} onChange={e=>size(+e.target.value)}>{[187,250,375,500,700,750,1000,1500].map(n=><option key={n}>{n}</option>)}</select></label>
    <label>{t('ბოთლი ყუთში','Bottles per case')}<select value={pack} onChange={e=>count(+e.target.value)}>{[1,3,4,6,12,24].map(n=><option key={n}>{n}</option>)}</select></label>
   </div>
   <div className="batch-results" aria-live="polite">{valid&&total>0?metrics.map(([name,n])=><div key={name}><strong>{f(n)}</strong>{name}</div>):<span>{t('შეიყვანეთ დადებითი მოცულობა, მაქსიმუმ 8 მთელი და 3 ათწილადი ციფრით.','Enter a positive volume with up to 8 digits before and 3 after the decimal point.')}</span>}</div>
   <small>{t('გამოთვლა ეფუძნება ჩამოსასხმელად მზა ღვინის მოცულობას. ხაზის დანაკარგი, სინჯები და სათადარიგო ბოთლები ცალკე გაითვალისწინეთ.', 'Use the volume ready to bottle. Allow separately for line losses, samples and spare bottles.')}</small>
 </section>
}
export function Guide(){
 const {t,lang}=useCopy()
 return <article className="winery-guide">
   <div className="wrap guide-intro"><div><p className="label"><span/>OenoHub.ge</p>
    <h1>{t('მარნის გზამკვლევი','Winery guide')}</h1>
    <p>{t('რა მჭირდება ღვინის დასამზადებლად და გასაყიდად საქართველოში? დაიწყეთ პარტიის მოცულობით, გამოთვალეთ შეფუთვა და შეარჩიეთ პარტნიორი თითოეული ეტაპისთვის.', 'What does it take to make and sell wine in Georgia? Start with your batch volume, calculate packaging and choose a partner for each stage.')}</p>
   </div><img src="/corks.webp" alt="" fetchPriority="high"/></div>
   <div className="wrap"><Planner/>
    {sections.map((step,i)=><section className="guide-step" key={step.ids[0]}><h2><span>0{i+1}</span>{step[lang][0]}</h2>
     <div><p>{step[lang][1]}</p><nav aria-label={step[lang][0]}>{step.ids.map(id=><Link key={id} to={byId(id).path}>{byId(id)[lang].label}<ArrowRight/></Link>)}</nav></div>
    </section>)}
   </div>
 </article>
}
