import { ArrowUpRight, Phone } from 'lucide-react'

export default function MobileActionBar({
  onQuoteClick,
  callHref,
  onCallClick,
}: {
  onQuoteClick: () => void
  callHref: string
  onCallClick?: () => void
}) {
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-black/15 bg-white pb-[env(safe-area-inset-bottom)] text-sm font-semibold shadow-[0_-4px_16px_rgba(0,0,0,0.08)] md:hidden">
        <a
          href={callHref}
          onClick={onCallClick}
          aria-label="Call now"
          className="flex h-14 items-center justify-center gap-2 text-black transition-colors hover:bg-zinc-50"
        >
          <Phone className="h-4 w-4 text-[#886c46]" aria-hidden="true" />
          Call Now
        </a>
        <button
          type="button"
          onClick={onQuoteClick}
          className="flex h-14 items-center justify-center gap-2 bg-[#886c46] text-white transition-colors hover:bg-[#705638]"
        >
          Get Quote
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      <a
        href={callHref}
        onClick={onCallClick}
        aria-label="Call now"
        className="fixed bottom-4 right-4 left-auto z-50 hidden h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition duration-300 hover:bg-blue-700 md:flex"
      >
        <Phone className="h-6 w-6" aria-hidden="true" />
      </a>
    </>
  )
}
