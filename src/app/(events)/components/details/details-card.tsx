import { cn } from '@/lib/utils'

/** Card frame used on the event details page (left column). */
export const DetailsCard = ({ children, className, ...rest }: React.HTMLAttributes<HTMLElement>) => (
    <section {...rest} className={cn('w-full min-w-0 overflow-clip rounded-[24px] bg-[#FBFBFB] p-[4px]', className)}>
        <div className='flex flex-col gap-[24px] rounded-[22px] bg-white p-[16px] md:p-[28px]'>{children}</div>
    </section>
)

/** Splits text on blank lines into paragraphs. */
export const Paragraphs = ({ text, className }: { text: string; className?: string }) => (
    <div className={cn('flex flex-col gap-[12px] text-[16px] font-medium text-[#6D7786]', className)}>
        {text
            .split(/\n\s*\n/)
            .map((p) => p.trim())
            .filter(Boolean)
            .map((p, i) => (
                <p key={i} className='whitespace-pre-line'>
                    {p}
                </p>
            ))}
    </div>
)
