import { COMPANIES, type CompanyId } from './companies'

type Stage = {
  id: string
  title: { ka: string; en: string }
  companies: CompanyId[]
  x: number
  y: number
}

// Percentages in the winery artwork, independent of the displayed image size.
export const stages = [
  { id: 'vineyard', title: { ka: 'ვენახის მართვა', en: 'Vineyard care' },
    companies: ['vineai', 'agroai'], x: 32, y: 18 },
  { id: 'winery', title: { ka: 'ღვინის წარმოება', en: 'Winemaking' },
    companies: ['oeno', 'filtrox', 'winelens'], x: 55, y: 51 },
  { id: 'bottling', title: { ka: 'ჩამოსხმა', en: 'Bottling' },
    companies: ['vidrala', 'portugaliacork', 'agglotap'], x: 35, y: 65 },
  { id: 'distribution', title: { ka: 'დისტრიბუცია', en: 'Distribution' },
    companies: ['primelogistics', 'winehub', 'gs'], x: 73, y: 69 },
] as const satisfies readonly Stage[]

export const companiesFor = (stage: Stage) =>
  stage.companies.map(id => COMPANIES.find(company => company.id === id)!)

export const brandNames: Record<CompanyId, string> = {
  vineai: 'VineAI', agroai: 'AgroAI', oeno: 'Oeno.ge', filtrox: 'FILTROX',
  winelens: 'WineLens', vidrala: 'Vidrala', portugaliacork: 'Portugalia Cork',
  agglotap: 'Agglotap', primelogistics: 'Prime Logistics', winehub: 'Wine Hub', gs: 'GS Consulting',
}

export const stageLabels = {
  ka: {
    companies: 'კომპანიები', all: 'ყველა კომპანია', partners: 'საერთაშორისო პარტნიორები',
    product: 'წარმოება და შეფუთვა', education: 'საერთაშორისო განათლება',
    map: 'ვენახი, მარანი, ჩამოსხმის სივრცე და სადისტრიბუციო საწყობი',
    more: 'მიმართულების არჩევა', ask: 'დაგვიკავშირდი', close: 'დახურვა',
    active: 'შესაბამისი კომპანიები',
    tour: { playing: 'ტურის შეჩერება', paused: 'ტურის გაგრძელება', finished: 'ტურის გამეორება' },
    services: { vidrala: 'მინის ბოთლები', filtrox: 'ფილტრაცია', portugaliacork: 'ბუნებრივი საცობები', agglotap: 'აგლომერირებული საცობები' },
  },
  en: {
    companies: 'Companies', all: 'All companies', partners: 'International partners',
    product: 'Production and packaging', education: 'International education',
    map: 'Vineyard, winery, bottling area and distribution warehouse',
    more: 'Choose a stage', ask: 'Get in touch', close: 'Close',
    active: 'Companies for this stage',
    tour: { playing: 'Pause the tour', paused: 'Resume the tour', finished: 'Replay the tour' },
    services: { vidrala: 'Glass bottles', filtrox: 'Filtration', portugaliacork: 'Natural corks', agglotap: 'Agglomerated corks' },
  },
}
