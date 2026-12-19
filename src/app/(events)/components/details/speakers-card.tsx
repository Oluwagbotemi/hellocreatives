'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import type { EventSpeaker } from '@/lib/events/types'
import { DetailsCard } from './details-card'
import SpeakerPortrait from './speaker-portrait'

/** How long each speaker stays on screen while the green bar fills. */
const SLIDE_MS = 8000

/**
 * Speakers, one at a time. The green bar fills, then the card swipes to the next
 * speaker and the next dot stretches into the bar. With one speaker, the bar just
 * fills and restarts. Hovering (or focusing) the card pauses it.
 */
const SpeakersCard = ({ speakers }: { speakers: EventSpeaker[] }) => {
    const trackRef = useRef<HTMLDivElement | null>(null)
    const scrollTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
    const [active, setActive] = useState(0)
    // Changing this restarts the bar's animation.
    const [cycle, setCycle] = useState(0)
    const [paused, setPaused] = useState(false)
    const multiple = speakers.length > 1

    const show = useCallback(
        (index: number) => {
            const next = (index + speakers.length) % speakers.length
            setActive(next)
            setCycle((c) => c + 1)
            const track = trackRef.current
            if (track) track.scrollTo({ left: next * track.clientWidth, behavior: 'smooth' })
        },
        [speakers.length]
    )

    // When someone swipes the track themselves, follow it once the scrolling stops.
    useEffect(() => {
        const track = trackRef.current
        if (!track || !multiple) return
        const onScroll = () => {
            if (scrollTimer.current) clearTimeout(scrollTimer.current)
            scrollTimer.current = setTimeout(() => {
                const index = Math.round(track.scrollLeft / track.clientWidth)
                setActive((current) => {
                    if (index !== current) setCycle((c) => c + 1)
                    return index
                })
            }, 120)
        }
        track.addEventListener('scroll', onScroll, { passive: true })
        return () => {
            track.removeEventListener('scroll', onScroll)
            if (scrollTimer.current) clearTimeout(scrollTimer.current)
        }
    }, [multiple])

    // Keep the right speaker in view if the window is resized.
    useEffect(() => {
        const onResize = () => {
            const track = trackRef.current
            if (track) track.scrollTo({ left: active * track.clientWidth })
        }
        window.addEventListener('resize', onResize)
        return () => window.removeEventListener('resize', onResize)
    }, [active])

    const onBarFilled = () => (multiple ? show(active + 1) : setCycle((c) => c + 1))

    return (
        <DetailsCard
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
        >
                <div className='flex items-center gap-[6px]'>
                    <h2 className='flex-1 font-sans text-[20px] font-semibold text-black'>
                        {multiple ? 'Speakers' : 'Speaker'}
                    </h2>

                    {/* Progress: the active speaker's bar fills up in green */}
                    <div className='flex h-[23px] items-center gap-[4px] rounded-[60px] bg-[#F5F5F5] px-[8px] py-[4px]'>
                        {speakers.map((speaker, index) => {
                            const isActive = index === active
                            return (
                                <button
                                    key={index}
                                    type='button'
                                    disabled={!multiple}
                                    onClick={() => show(index)}
                                    aria-label={`Show ${speaker.name}`}
                                    aria-current={isActive}
                                    className={cn(
                                        'relative h-[6px] shrink-0 overflow-hidden rounded-[60px] bg-[#E5E5E5] transition-[width] duration-500 ease-out',
                                        isActive ? 'w-[30px]' : 'w-[6px]',
                                        multiple && 'cursor-pointer'
                                    )}
                                >
                                    {isActive && (
                                        <span
                                            key={cycle}
                                            className='absolute left-0 top-0 h-[6px] rounded-[60px] bg-[#00C159]'
                                            style={{
                                                animation: `speaker-progress ${SLIDE_MS}ms linear forwards`,
                                                animationPlayState: paused ? 'paused' : 'running',
                                            }}
                                            onAnimationEnd={onBarFilled}
                                        />
                                    )}
                                </button>
                            )
                        })}
                    </div>

                    {/* Previous / next (disabled with one speaker) */}
                    <div className='flex h-[23px] items-center rounded-[60px] bg-[#F5F5F5]'>
                        <button
                            type='button'
                            onClick={() => show(active - 1)}
                            disabled={!multiple}
                            aria-label='Previous speaker'
                            className='flex h-full items-center pl-[8px] pr-[4px] opacity-40 transition-opacity enabled:cursor-pointer enabled:hover:opacity-100 disabled:opacity-20'
                        >
                            <Image src='/icons/events/chevron-left.svg' alt='' width={12} height={12} />
                        </button>
                        <span className='h-[14px] w-px bg-[#EBEBEB]' />
                        <button
                            type='button'
                            onClick={() => show(active + 1)}
                            disabled={!multiple}
                            aria-label='Next speaker'
                            className='flex h-full items-center pl-[4px] pr-[8px] opacity-40 transition-opacity enabled:cursor-pointer enabled:hover:opacity-100 disabled:opacity-20'
                        >
                            <Image src='/icons/events/chevron-right.svg' alt='' width={12} height={12} />
                        </button>
                    </div>
                </div>

                <div
                    ref={trackRef}
                    className={cn(
                        'flex [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
                        multiple ? 'snap-x snap-mandatory overflow-x-auto' : 'overflow-hidden'
                    )}
                >
                    {speakers.map((speaker, index) => (
                        <div
                            key={index}
                            className='flex w-full shrink-0 snap-start flex-col gap-[8px] sm:flex-row'
                            aria-roledescription='slide'
                            aria-label={`${index + 1} of ${speakers.length}`}
                            aria-hidden={index !== active}
                        >
                            <SpeakerPortrait speaker={speaker} />
                            <div className='flex min-h-[250px] flex-1 flex-col justify-between gap-[20px] rounded-[24px] bg-[#F7F7F7] p-[18px]'>
                                <p className='whitespace-pre-line text-[16px] font-medium text-[#6D7786]'>{speaker.bio}</p>
                                <div className='flex items-center justify-between gap-3'>
                                    <p className='font-display text-[20px] font-medium text-[#23C872]'>{speaker.name}</p>
                                    {speaker.linkedinUrl && (
                                        <a
                                            href={speaker.linkedinUrl}
                                            target='_blank'
                                            rel='noopener noreferrer'
                                            tabIndex={index === active ? 0 : -1}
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
