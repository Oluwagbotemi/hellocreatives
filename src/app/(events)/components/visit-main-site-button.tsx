'use client'

import Image from 'next/image'
import { toggleDomain } from '@/lib/helpers/getSubdomain'

/** "Visit HelloCreative.io" pill: from the events section back to the main site. */
const VisitMainSiteButton = () => (
    <button
        type='button'
        onClick={() => toggleDomain('events')}
        className='flex h-[33px] w-fit cursor-pointer items-center gap-[8px] rounded-[108px] border border-[#E1E7EC] bg-white px-[12px] font-display text-[16px] font-semibold text-black'
    >
        <Image src='/icons/globe.svg' alt='' width={16} height={16} />
        Visit HelloCreative.io
    </button>
)

export default VisitMainSiteButton
