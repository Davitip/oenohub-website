import { companyMarks } from '@/lib/companyMarks'
import { makers } from '@/lib/partners'
export type CompanyCategory = 'tech' | 'distribution' | 'packaging' | 'logistics' | 'education'
export type CompanyId =
  | 'winehub'
  | 'winelens'
  | 'vineai'
  | 'agroai'
  | 'oeno'
  | 'vidrala'
  | 'agglotap'
  | 'portugaliacork'
  | 'filtrox'
  | 'primelogistics'
  | 'gs'

export interface Company {
  id: CompanyId
  name: string
  logo: string
  category: CompanyCategory
  url: string
}

/** Accent color per category (badge / card top strip) */
export const CATEGORY_COLORS: Record<CompanyCategory, string> = {
  tech: '#5A6B3F',
  distribution: '#6B1530',
  packaging: '#C9A227',
  logistics: '#8A1E42',
  education: '#DDBC4E',
}

export const COMPANIES: Company[] = [
  {
    id: 'winehub',
    name: 'Wine Hub',
    logo: companyMarks.winehub,
    category: 'distribution',
    url: 'https://www.facebook.com/winehub.ge',
  },
  {
    id: 'winelens',
    name: 'WineLens.ge',
    logo: companyMarks.winelens,
    category: 'tech',
    url: 'https://www.winelens.ge/',
  },
  {
    id: 'vineai',
    name: 'VineAI.ge',
    logo: companyMarks.vineai,
    category: 'tech',
    url: 'https://www.vineai.ge/',
  },
  {
    id: 'agroai',
    name: 'AgroAI.ge',
    logo: companyMarks.agroai,
    category: 'tech',
    url: 'https://www.agroai.ge/',
  },
  {
    id: 'oeno',
    name: 'Oeno.ge',
    logo: companyMarks.oeno,
    category: 'tech',
    url: 'https://oeno.ge',
  },
  {
    id: 'vidrala',
    name: 'Vidrala.ge',
    logo: makers.vidrala.logo,
    category: 'packaging',
    url: makers.vidrala.href,
  },
  {
    id: 'agglotap',
    name: 'AggloTap.ge',
    logo: makers.agglotap.logo,
    category: 'packaging',
    url: makers.agglotap.href,
  },
  {
    id: 'portugaliacork',
    name: 'PortugaliaCork.ge',
    logo: makers.portugaliacork.logo,
    category: 'packaging',
    url: makers.portugaliacork.href,
  },
  {
    id: 'filtrox',
    name: 'Filtrox.ge',
    logo: makers.filtrox.logo,
    category: 'packaging',
    url: makers.filtrox.href,
  },
  {
    id: 'primelogistics',
    name: 'Prime Logistics',
    logo: companyMarks.primelogistics,
    category: 'logistics',
    url: 'https://www.primelogistics.ge/',
  },
  {
    id: 'gs',
    name: 'Global Spirits Consulting',
    logo: companyMarks.gs,
    category: 'logistics',
    url: 'https://gs.consulting/',
  },
]
