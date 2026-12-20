import { companyMarks } from '@/lib/companyMarks'
import { makers } from '@/lib/partners'
export type Brand = { name: string; logo: string; href?: string }

export const brands: Brand[] = [
  { name: 'WineLens', logo: companyMarks.winelens, href: 'https://winelens.ge' },
  { name: 'VineAI', logo: companyMarks.vineai, href: 'https://vineai.ge' },
  { name: 'AgroAI', logo: companyMarks.agroai, href: 'https://agroai.ge' },
  { name: 'Oeno', logo: companyMarks.oeno, href: 'https://oeno.ge' },
  makers.filtrox,
  makers.vidrala,
  makers.portugaliacork,
  makers.agglotap,
  { name: 'Prime Logistics', logo: companyMarks.primelogistics, href: 'https://primelogistics.ge' },
  { name: 'Global Spirits Consulting', logo: companyMarks.gs, href: 'https://gs.consulting/' },
  { name: 'Wine Hub', logo: companyMarks.winehub, href: 'https://www.facebook.com/winehub.ge' },
]
