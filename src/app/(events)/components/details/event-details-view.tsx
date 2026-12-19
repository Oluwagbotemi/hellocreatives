/* eslint-disable @next/next/no-img-element */
import Image from 'next/image'
import Link from 'next/link'
import { isPastEvent } from '@/lib/events/format'
import type { PublicEvent } from '@/lib/events/types'
import { EventDetails } from '../event-card-parts'
import VisitMainSiteButton from '../visit-main-site-button'
import { DetailsCard, Paragraphs } from './details-card'
import EventDetailsActions from './event-details-actions'
import SpeakersCard from './speakers-card'

interface EventDetailsViewProps {
    event: PublicEvent
    /** Link back to the events list: "/" on events.hellocreatives.io, "/events" elsewhere. */
    eventsListHref: string
}

const EventDetailsView = ({ event, eventsListHref }: EventDetailsViewProps) => {
    const isPast = isPastEvent(event)

    return (
        <div className='w-full pb-[72px] pt-[84px] lg:pt-[42px]'>
            <div className='flex flex-wrap items-center gap-[8px]'>
                <Link
                    href={eventsListHref}
                    className='flex h-[33px] items-center gap-[8px] rounded-[108px] border border-[#E1E7EC] bg-white px-[12px] font-display text-[16px] font-semibold text-black'
                >
                    <Image src='/icons/arrow-sm-left.svg' alt='' width={12} height={12} />
                    All events
                </Link>
                <VisitMainSiteButton />
            </div>

            <div className='mt-[40px] grid grid-cols-1 items-start gap-[12px] lg:mt-[58px] lg:grid-cols-[minmax(0,793fr)_minmax(0,387fr)] lg:gap-x-[20px]'>
                {/* Header: banner, title, short description */}
                <DetailsCard className='lg:col-start-1'>
                    <div className='relative h-[120px] w-full overflow-clip rounded-[24px] bg-[#093420]'>
                        {event.graphicUrl && (
                            <img
                                src={event.graphicUrl}
                                alt=''
                                className='absolute left-1/2 top-[calc(50%+27.5px)] h-[141px] w-[311px] max-w-none -translate-x-1/2 -translate-y-1/2 object-contain'
                            />
                        )}
                    </div>
                    <div className='flex flex-col gap-[18px]'>
                        <h1 className='font-sans text-[24px] font-semibold text-black md:text-[30px]'>{event.title}</h1>
                        <hr className='w-full border-0 border-t border-[#E1E7EC]' />
                        <div className='flex flex-col gap-[12px]'>
                            <p className='flex items-center gap-[6px] text-[16px] font-medium text-[#9C9C9C]'>
                                <Image src='/icons/events/calendar.svg' alt='' width={18} height={18} />
                                Description
                            </p>
                            <Paragraphs text={event.description} />
                        </div>
                    </div>
                </DetailsCard>

                {/* Date, location, register and share (right column on desktop, sticky) */}
                <aside className='w-full overflow-clip rounded-[24px] bg-[#FBFBFB] p-[4px] lg:sticky lg:top-6 lg:col-start-2 lg:row-span-3 lg:row-start-1'>
                    <div className='flex flex-col gap-[20px] rounded-[22px] bg-white p-[12px] md:p-[16px]'>
                        <EventDetails event={event} />
                        <EventDetailsActions event={event} isPast={isPast} />
                    </div>
                </aside>

                {event.speakers.length > 0 && (
                    <div className='min-w-0 lg:col-start-1'>
                        <SpeakersCard speakers={event.speakers} />
                    </div>
                )}

                {event.details && (
                    <DetailsCard className='lg:col-start-1'>
                        <h2 className='font-sans text-[20px] font-semibold text-black'>Description</h2>
                        <Paragraphs text={event.details} />
                    </DetailsCard>
                )}
            </div>
        </div>
    )
}

export default EventDetailsView
