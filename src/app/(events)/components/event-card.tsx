import Image from 'next/image'
import Link from 'next/link'
import { getEventDetailsPath } from '@/lib/events/urls'
import type { PublicEvent } from '@/lib/events/types'
import { CardShell, EventDetails, EventSummary } from './event-card-parts'

interface EventCardProps {
    event: PublicEvent
    /** "" on events.hellocreatives.io, "/events" elsewhere. */
    detailsBasePath: string
    onRegister: (event: PublicEvent) => void
}

const EventCard = ({ event, detailsBasePath, onRegister }: EventCardProps) => (
    <CardShell id={`event-${event.slug}`}>
        <EventSummary event={event} />
        <EventDetails event={event} />
        <div className='mt-auto flex flex-col gap-[12px] md:flex-row'>
            <button
                type='button'
                onClick={() => onRegister(event)}
                className='flex h-[56px] shrink-0 cursor-pointer items-center justify-center gap-[10px] rounded-[52px] bg-black md:flex-1 px-[20px] font-display text-[16px] font-semibold text-white transition-opacity hover:opacity-85'
            >
                Click To Register
            </button>
            <Link
                href={getEventDetailsPath(detailsBasePath, event.slug)}
                className='flex h-[56px] items-center justify-center gap-[10px] rounded-[52px] border border-[#E8E8E8] bg-[#FAFAFA] px-[48px] font-display text-[16px] font-semibold text-black transition-colors hover:bg-white'
            >
                See Details
                <Image src='/icons/events/chevron-right-double.svg' alt='' width={18} height={18} />
            </Link>
        </div>
    </CardShell>
)

export default EventCard
