import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import Wrapper from '@/components/wrapper'
import Footer from '@/components/footer'
import { getPublicEvent } from '@/lib/events/data'
import { formatEventDate } from '@/lib/events/format'
import EventDetailsView from '../../(events)/components/details/event-details-view'

// An event's details page.
// events.hellocreatives.io/<link-name> is rewritten here by src/middleware.ts;
// on preview links it's /events/<link-name>.

type Props = { params: Promise<{ slug: string }> }

export const revalidate = 60

const getHost = async () => (await headers()).get('host') || ''

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const event = await getPublicEvent((await params).slug)
    if (!event) return { title: 'Event not found | Hello Creatives' }

    const host = await getHost()
    const protocol = host.startsWith('localhost') ? 'http' : 'https'
    const imageUrl = `${protocol}://${host}/api/events/${encodeURIComponent(event.slug)}/share-image`
    const title = `${event.title} | Hello Creatives Events`
    const description = `${formatEventDate(event.startsAt)}. ${event.description}`

    return {
        title,
        description,
        openGraph: { title, description, type: 'website', images: [{ url: imageUrl, alt: event.title }] },
        twitter: { card: 'summary_large_image', title, description, images: [imageUrl] },
    }
}

export default async function EventDetailsPage({ params }: Props) {
    const event = await getPublicEvent((await params).slug)
    if (!event) notFound()

    const onEventsSubdomain = (await getHost()).startsWith('events.')

    return (
        <>
            <Wrapper>
                <EventDetailsView event={event} eventsListHref={onEventsSubdomain ? '/' : '/events'} />
            </Wrapper>
            <Footer />
        </>
    )
}
