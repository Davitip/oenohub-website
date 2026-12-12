import { institutes } from '@/lib/partners'

export default function InstituteLogo({ id }: { id: keyof typeof institutes }) {
  const { name, logo } = institutes[id]
  // EWA provides white lettering on a transparent background.
  return (
    <img
      src={logo}
      alt={name}
      loading="lazy"
      className={id === 'ewa'
        ? 'h-16 w-[242px] max-w-full rounded-md bg-[#192635] px-4 py-3 object-contain'
        : 'h-16 w-auto object-contain'}
    />
  )
}
