import records from './profiles.json'
import { COMPANIES } from '@/lib/companies'
import { allListings } from '@/lib/stages'
import { institutes } from '@/lib/partners'
import { isProposedMark } from '@/lib/companyMarks'

type RecordData = (typeof records)[keyof typeof records]
export type Profile = RecordData & { path:string; logo:string; destination:string; schemaType:string; sameAs?:string }
const schools:Record<string,{logo:string;url:string}>={
  isg:{logo:institutes.isg.logo,url:'https://internationalsommelier.com/'},
  ewa:{logo:institutes.ewa.logo,url:'https://www.edinburghwhiskyacademy.com/'},
}

// A local distributor or proposed mark must not become a manufacturer's identity.
const official:Record<string,string>={
  isg:schools.isg.url,ewa:schools.ewa.url,gs:'https://gs.consulting/',
  vineai:'https://www.vineai.ge/',agroai:'https://www.agroai.ge/',
  winelens:'https://www.winelens.ge/',primelogistics:'https://www.primelogistics.ge/',
  oeno:'https://oeno.ge/',aeb:'https://www.aeb-group.com/',
  dorsan:'https://www.dorsanfiltration.com/en/',estal:'https://www.estal.com/',
}
const products=new Set(['aeb','dorsan','filtrox','vidrala','estal','agglotap','portugaliacork'])
export const profiles:Profile[]=Object.entries(records).map(([path,data])=>{
  const item=schools[data.id] ?? allListings.find(b=>b.id===data.id)
  if(!item)throw new Error('Missing business '+data.id)
  return {...data,path,logo:item.logo,destination:official[data.id] && !products.has(data.id) ? official[data.id] : item.url,sameAs:official[data.id],
    schemaType:data.stage==='education'?'EducationalOrganization':products.has(data.id)?'Brand':'Organization'}
})
export function byId(id:string) {
  const p=profiles.find(item=>item.id===id)
  if(!p)throw new Error('Unknown business '+id)
  return p
}
export const network = profiles.filter(p=>COMPANIES.some(c=>c.id===p.id))
export const entityId=(p:Profile)=>'https://oenohub.ge'+p.path+'#entity'
export function entity(p:Profile,lang:'ka'|'en'){
  const copy=p[lang]
  return {
    '@id':entityId(p), '@type':p.schemaType,
    name:copy.label,description:copy.description,
    url:p.sameAs ?? 'https://oenohub.ge'+(lang==='en'?'/en':'')+p.path,
    ...(p.sameAs?{sameAs:[p.sameAs]}:{}),
    ...(isProposedMark(p.logo)?{}:{logo:'https://oenohub.ge'+p.logo}),
    ...(p.id==='gs'?{alternateName:['GSC','GS Consulting']}:{}),
    ...(p.stage==='education'?{alternateName:p.id.toUpperCase()}:{}),
  }
}
