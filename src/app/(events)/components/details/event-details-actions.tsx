'use client'

import Image from 'next/image'
import { useCallback, useEffect, useState } from 'react'
import type { BookingResult, PublicEvent } from '@/lib/events/types'
import { useEventShare, type ShareOutcome } from '../../use-event-share'
import RegisterModal from '../register-modal'
import BookingSuccessModal from '../booking-success-modal'

const SHARE_MESSAGES: Partial<Record<ShareOutcome, string>> = {
    downloaded: 'Image downloaded. Share it anywhere!',
    failed: 'Couldn’t create the image. Please try again.',
}

const outlineButton =
    'flex h-[56px] w-full cursor-pointer items-center justify-center gap-[10px] rounded-[52px] border border-[#E8E8E8] bg-[#FAFAFA] px-[20px] font-display text-[16px] font-semibold text-black transition-colors hover:bg-white'

/** Register / Share buttons (or the recording link for past events), plus their pop-ups. */
const EventDetailsActions = ({ event, isPast }: { event: PublicEvent; isPast: boolean }) => {
    const { share, prefetch, elementRef } = useEventShare(event)
    const [registering, setRegistering] = useState(false)
    const [booking, setBooking] = useState<BookingResult | null>(null)
    const [toast, setToast] = useState<string | null>(null)

    useEffect(() => {
        if (!toast) return
        const timer = setTimeout(() => setToast(null), 3000)
        return () => clearTimeout(timer)
    }, [toast])

    const handleShared = useCallback((outcome: ShareOutcome) => {
        const message = SHARE_MESSAGES[outcome]
        if (message) setToast(message)
    }, [])
    const closeRegister = useCallback(() => setRegistering(false), [])
    const closeBooking = useCallback(() => setBooking(null), [])

    return (
        <div ref={elementRef as React.Ref<HTMLDivElement>} className='flex flex-col gap-[12px]'>
            {isPast ? (
                event.recordingUrl ? (
                    <a href={event.recordingUrl} target='_blank' rel='noopener noreferrer' className={outlineButton}>
                        Watch Recording
                        <Image src='/icons/events/video.svg' alt='' width={18} height={18} />
                    </a>
                ) : (
                    <p className='flex h-[56px] w-full items-center justify-center gap-[10px] rounded-[52px] bg-[#FCFCFC] font-display text-[16px] font-semibold text-black'>
                        <Image src='/icons/events/video-slash.svg' alt='' width={18} height={18} />
                        No recording available
                    </p>
                )
            ) : (
                <button
                    type='button'
                    onClick={() => setRegistering(true)}
                    className='flex h-[56px] w-full cursor-pointer items-center justify-center gap-[10px] rounded-[52px] bg-black px-[20px] font-display text-[16px] font-semibold text-white transition-opacity hover:opacity-85'
                >
                    Click To Register
                    <Image src='/icons/events/share-white.svg' alt='' width={18} height={18} className='-scale-x-100' />
                </button>
            )}
            <button
                type='button'
                onPointerEnter={prefetch}
                onFocus={prefetch}
                onClick={async () => handleShared(await share())}
                className={outlineButton}
            >
                Share
                <span className='flex size-[24px] items-center justify-center'>
                    <Image src='/icons/events/share-08.svg' alt='' width={20} height={19} />
                </span>
            </button>

            {!isPast && (
                <RegisterModal
                    event={registering ? event : null}
                    onClose={closeRegister}
                    onBooked={(result) => {
                        setBooking(result)
                        setRegistering(false)
                    }}
                />
            )}
            {booking && (
                <BookingSuccessModal event={event} booking={booking} onClose={closeBooking} onShared={handleShared} />
            )}
            {toast && (
                <div
                    role='status'
                    className='fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-[#222] px-5 py-3 text-sm font-medium text-white shadow-lg'
                >
                    {toast}
                </div>
            )}
        </div>
    )
}

export default EventDetailsActions
