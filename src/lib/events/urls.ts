/**
 * The public address of the events page.
 * Production: https://events.hellocreatives.io
 * Previews / local without the subdomain: <origin>/events
 */
export const getEventsBaseUrl = (origin: string) => {
    const configured = process.env.NEXT_PUBLIC_EVENTS_URL
    if (configured) return configured.replace(/\/$/, '')

    const url = new URL(origin)
    return url.hostname.startsWith('events.') ? url.origin : `${url.origin}/events`
}

/** Link to an event's details page, e.g. https://events.hellocreatives.io/my-event */
export const getEventShareUrl = (origin: string, slug: string) =>
    `${getEventsBaseUrl(origin)}/${encodeURIComponent(slug)}`

/**
 * Path to an event's details page from the current site:
 * "/my-event" on events.hellocreatives.io, "/events/my-event" elsewhere (previews, local).
 */
export const getEventDetailsPath = (basePath: string, slug: string) =>
    `${basePath}/${encodeURIComponent(slug)}`

/** Same link without "https://", for printing on the share image. */
export const prettyUrl = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/\?/, '?')
