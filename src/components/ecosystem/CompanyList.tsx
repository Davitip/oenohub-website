import { ArrowUpRight } from 'lucide-react'
import { useLang } from '@/i18n/LanguageContext'
import type { Company, CompanyId } from '@/lib/companies'
import { isProposedMark } from '@/lib/companyMarks'
import { brandNames } from '@/lib/stages'

export default function CompanyList({ companies, onPreview }: { companies: Company[]; onPreview?: (id: CompanyId | null) => void }) {
  const { d, lang } = useLang()
  return (
    <ul className="company-directory">
      {companies.map(({ id, logo, url }) => (
        <li key={id}>
          <a href={url} target="_blank" rel="noreferrer"
            onMouseEnter={() => onPreview?.(id)} onMouseLeave={() => onPreview?.(null)}
            onFocus={() => onPreview?.(id)} onBlur={() => onPreview?.(null)}>
            <img src={logo} alt="" />
            <div>
              <strong>{brandNames[id]}</strong>
              {isProposedMark(logo) && <small>{lang === 'ka' ? 'ლოგოს ვარიანტი' : 'Proposed logo'}</small>}
              <p>{d.companies.items[id].description}</p>
            </div>
            <ArrowUpRight aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  )
}
