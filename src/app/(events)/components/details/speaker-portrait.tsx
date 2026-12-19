/* eslint-disable @next/next/no-img-element */
import type { EventSpeaker } from '@/lib/events/types'

// Subtle film grain over the green backdrop ("editable grain" in Figma).
const GRAIN =
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='250'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.35'/%3E%3C/svg%3E\")"

/**
 * "Semicircle portrait · Green template" from Figma: green card with two light
 * semicircles behind a transparent-background photo, masked to a curved base.
 */
const SpeakerPortrait = ({ speaker }: { speaker: EventSpeaker }) => (
    <div
        className='relative h-[250px] w-full shrink-0 overflow-clip rounded-[24px] bg-[#00C159] sm:w-[200px]'
        style={{ backgroundImage: GRAIN, backgroundBlendMode: 'soft-light' }}
    >
        {/* Fixed 200 × 250 composition, centred when the card is wider (phones). */}
        <div className='absolute left-1/2 top-0 h-[250px] w-[200px] -translate-x-1/2'>
            <img
                src='/icons/events/portrait-upper.svg'
                alt=''
                className='absolute left-[41.56px] top-[68.22px] h-[60.391px] w-[120.782px]'
            />
            <img
                src='/icons/events/portrait-lower.svg'
                alt=''
                className='absolute left-[22.25px] top-[128.61px] h-[79.707px] w-[159.413px]'
            />
            {speaker.photoUrl ? (
                <div
                    className='absolute left-[22.25px] top-[40.1px] h-[168.215px] w-[159.413px] overflow-clip'
                    style={{
                        maskImage: "url('/icons/events/portrait-mask.svg')",
                        WebkitMaskImage: "url('/icons/events/portrait-mask.svg')",
                        maskSize: '100% 100%',
                        WebkitMaskSize: '100% 100%',
                        maskRepeat: 'no-repeat',
                        WebkitMaskRepeat: 'no-repeat',
                    }}
                >
                    <img
                        src={speaker.photoUrl}
                        alt={speaker.name}
                        className='absolute left-[-7.3px] top-[-7.76px] h-[183.696px] w-[173.913px] max-w-none object-cover object-top'
                    />
                </div>
            ) : (
                <span className='absolute left-[22.25px] top-[128.61px] flex h-[79.707px] w-[159.413px] items-start justify-center pt-2 font-display text-[32px] font-semibold text-[#00C159]'>
                    {speaker.name
                        .split(/\s+/)
                        .slice(0, 2)
                        .map((part) => part[0])
                        .join('')
                        .toUpperCase()}
                </span>
            )}
        </div>
    </div>
)

export default SpeakerPortrait
