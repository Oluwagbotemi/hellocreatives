'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import type { EventSpeaker } from '@/lib/events/types'
import { DetailsCard } from './details-card'
import SpeakerPortrait from './speaker-portrait'

/** Speakers, one at a time. Swipe/scroll sideways or use the dots. */
const SpeakersCard = ({ speakers }: { speakers: EventSpeaker[] }) => {
    const trackRef = useRef<HTMLDivElement | null>(null)
    const [active, setActive] = useState(0)

    useEffect(() => {
        const track = trackRef.current
        if (!track) return
        const onScroll = () => setActive(Math.round(track.scrollLeft / track.clientWidth))
        track.addEventListener('scroll', onScroll, { passive: true })
        return () => track.removeEventListener('scroll', onScroll)
    }, [])

    const goTo = (index: number) => {
        const track = trackRef.current
        if (track) track.scrollTo({ left: index * track.clientWidth, behavior: 'smooth' })
    }

    return (
        <DetailsCard>
            <div className='flex items-center gap-[6px]'>
                <h2 className='flex-1 font-sans text-[20px] font-semibold text-black'>
                    {speakers.length === 1 ? 'Speaker' : 'Speakers'}
                </h2>
                {speakers.length > 1 && (
                    <div className='flex items-center gap-[4px] rounded-[60px] bg-[#F5F5F5] px-[8px] py-[4px]'>
                        {speakers.map((speaker, index) => (
                            <button
                                key={index}
                                type='button'
                                onClick={() => goTo(index)}
                                aria-label={`Show ${speaker.name}`}
                                aria-current={index === active}
                                className={cn(
                                    'relative h-[6px] cursor-pointer overflow-hidden rounded-[60px] bg-[#E5E5E5] transition-all',
                                    index === active ? 'w-[30px]' : 'w-[6px]'
                                )}
                            >
                                {index === active && (
                                    <span className='absolute left-0 top-0 h-[6px] w-[19px] rounded-[60px] bg-[#00C159]' />
                                )}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            <div
                ref={trackRef}
                className='flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
            >
                {speakers.map((speaker, index) => (
                    <div
                        key={index}
                        className='flex w-full shrink-0 snap-start flex-col gap-[8px] sm:flex-row'
                        aria-roledescription='slide'
                        aria-label={`${index + 1} of ${speakers.length}`}
                    >
                        <SpeakerPortrait speaker={speaker} />
                        <div className='flex min-h-[250px] flex-1 flex-col justify-between gap-[20px] rounded-[24px] bg-[#F7F7F7] p-[18px]'>
                            <p className='whitespace-pre-line text-[16px] font-medium text-[#6D7786]'>
                                {speaker.bio}
                            </p>
                            <div className='flex items-center justify-between gap-3'>
                                <p className='font-display text-[20px] font-medium text-[#23C872]'>{speaker.name}</p>
                                {speaker.linkedinUrl && (
                                    <a
                                        href={speaker.linkedinUrl}
                                        target='_blank'
                                        rel='noopener noreferrer'
                                        aria-label={`${speaker.name} on LinkedIn`}
                                        className='flex shrink-0 items-center justify-center rounded-[40px] border border-[#F1F1F1] bg-white p-[8px] transition-colors hover:bg-[#F5F5F5]'
                                    >
                                        <span className='flex size-[18px] items-center justify-center'>
                                            <Image src='/icons/events/linkedin.svg' alt='' width={16} height={16} />
                                        </span>
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </DetailsCard>
    )
}

export default SpeakersCard
