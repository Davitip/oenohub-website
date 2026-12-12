import { Play, X } from 'lucide-react'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { useLang } from '@/i18n/LanguageContext'

export default function BrandFilm() {
  const { d: { home: { film } }, lang } = useLang()

  return (
    <Dialog>
      <DialogTrigger className="group inline-flex items-center gap-2 text-[13px] sm:gap-3 sm:text-sm font-medium">
        <span className="grid size-10 sm:size-12 place-items-center rounded-full border border-white/70 transition-colors group-hover:bg-white group-hover:text-burgundy-900">
          <Play className="ml-0.5 size-4 fill-current" aria-hidden />
        </span>
        <span className="max-[389px]:sr-only">{film.watch}</span>
      </DialogTrigger>
      <DialogContent showCloseButton={false} className="overflow-hidden rounded-xl border-none bg-black p-0 text-white sm:max-w-[min(90vw,1100px)]">
        <DialogTitle className="sr-only">{film.heading}</DialogTitle>
        <DialogDescription className="sr-only">{film.sub}</DialogDescription>
        <video controls autoPlay playsInline className="aspect-video max-h-[85dvh] w-full"
          src="/brand-film.mp4" poster="/brand-film-poster.jpg" aria-label={film.videoAria} />
        <DialogClose aria-label={lang === 'ka' ? 'დახურვა' : 'Close'}
          className="absolute right-3 top-3 rounded-full bg-black/70 p-2.5 hover:bg-black">
          <X size={20} />
        </DialogClose>
      </DialogContent>
    </Dialog>
  )
}
