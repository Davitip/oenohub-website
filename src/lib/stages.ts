import { COMPANIES, type Company, type CompanyId } from './companies'
import { makers } from './partners'

// Partner-only marks belong in production, without adding companies to the directory.
export type BrandId = CompanyId | keyof typeof makers
export type Listing = Pick<Company, 'logo' | 'url' | 'name'> & { id: BrandId }
const packaging = ['vidrala', 'estal', 'portugaliacork', 'agglotap'] as const
const makerIds = Object.keys(makers) as (keyof typeof makers)[]
const productionPartners = makerIds.filter(id => !COMPANIES.some(c => c.id === id))

type Stage = {
  id: string
  title: { ka: string; en: string }
  companies: CompanyId[]
  brands: readonly BrandId[]
  x: number
  y: number
}

// Percentages in the winery artwork, independent of the displayed image size.
export const stages = [
  { id: 'vineyard', companies: ['vineai', 'agroai'], title: { ka: 'ვენახის მართვა', en: 'Vineyard care' },
    brands: ['vineai', 'agroai'], x: 32, y: 18 },
  { id: 'winery', companies: ['oeno', 'filtrox', 'winelens'], title: { ka: 'ღვინის წარმოება', en: 'Winemaking' },
    brands: ['oeno', ...makerIds, 'winelens'], x: 55, y: 51 },
  { id: 'bottling', companies: ['vidrala', 'portugaliacork', 'agglotap'], title: { ka: 'ჩამოსხმა', en: 'Bottling' },
    brands: packaging, x: 35, y: 65 },
  { id: 'distribution', companies: ['primelogistics', 'winehub', 'gs'], title: { ka: 'დისტრიბუცია', en: 'Distribution' },
    brands: ['primelogistics', 'winelens', 'winehub', 'gs'], x: 73, y: 69 },
] as const satisfies readonly Stage[]

export const companiesFor = (stage: Stage) =>
  stage.companies.map(id => COMPANIES.find(company => company.id === id)!)

export const partnerListings: Listing[] = productionPartners.map(id => ({
  id, name: makers[id].name, logo: makers[id].logo, url: makers[id].href,
}))
const directory = new Map<BrandId, Listing>(
  [...COMPANIES, ...partnerListings].map(item => [item.id, item]),
)
export const brandsFor = (stage: Stage) => stage.brands.map(id => directory.get(id)!)
export const allListings = [...new Set(stages.flatMap(brandsFor))]
export const stageIncludes = (stage: Stage, id: BrandId) => stage.brands.includes(id)

export const brandNames: Record<BrandId, string> = {
  aeb: makers.aeb.name, dorsan: makers.dorsan.name, estal: makers.estal.name,
  vineai: 'VineAI', agroai: 'AgroAI', oeno: 'Oeno.ge', filtrox: 'FILTROX',
  winelens: 'WineLens', vidrala: 'Vidrala', portugaliacork: 'Portugalia Cork',
  agglotap: 'AggloTap', primelogistics: 'Prime Logistics', winehub: 'Wine Hub', gs: 'Global Spirits Consulting',
}

export const stageLabels = {
  ka: {
    brands: 'ბრენდები', production: 'წარმოების ყველა ბრენდი', companies: 'კომპანიები', all: 'ყველა კომპანია', partners: 'საერთაშორისო პარტნიორები',
    product: 'წარმოება და შეფუთვა', education: 'საერთაშორისო განათლება',
    map: 'ვენახი, მარანი, ჩამოსხმის სივრცე და სადისტრიბუციო საწყობი',
    more: 'მიმართულების არჩევა', ask: 'დაგვიკავშირდი', close: 'დახურვა',
    active: 'შესაბამისი კომპანიები',
    tour: { playing: 'ტურის შეჩერება', paused: 'ტურის გაგრძელება', finished: 'ტურის გამეორება' },
    services: { estal: 'ღვინის ბოთლები', aeb: 'ენოლოგიური პროდუქტები', dorsan: 'ფილტრაციის ფირფიტები', vidrala: 'მინის ბოთლები', filtrox: 'ფილტრაცია', portugaliacork: 'ბუნებრივი საცობები', agglotap: 'აგლომერირებული საცობები' },
  },
  en: {
    brands: 'Brands', production: 'All production brands', companies: 'Companies', all: 'All companies', partners: 'International partners',
    product: 'Production and packaging', education: 'International education',
    map: 'Vineyard, winery, bottling area and distribution warehouse',
    more: 'Choose a stage', ask: 'Get in touch', close: 'Close',
    active: 'Companies for this stage',
    tour: { playing: 'Pause the tour', paused: 'Resume the tour', finished: 'Replay the tour' },
    services: { estal: 'Wine bottles', aeb: 'Oenology products', dorsan: 'Filter sheets', vidrala: 'Glass bottles', filtrox: 'Filtration', portugaliacork: 'Natural corks', agglotap: 'Agglomerated corks' },
  },
}
