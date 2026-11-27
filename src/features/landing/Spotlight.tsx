import { Link } from 'react-router'
import { ArrowRight, GraduationCap } from 'lucide-react'
import { Reveal } from '../../components/motion/Reveal'
import { Picture } from '../../components/ui/Picture'
import { Button } from '../../components/ui/Button'
import { spotlight } from '../../data/people'

export function Spotlight() {
  const { lead, members } = spotlight
  return (
    <section className="bg-mist">
      <div className="mx-auto max-w-[1216px] px-6 py-24 lg:py-28">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <h2 className="font-display text-4xl leading-10 text-navy">Spotlight Members</h2>
            <p className="mt-4 text-base text-body">Celebrating our most recent digital profiles from across the continent.</p>
          </Reveal>
          <Link to="/browse" className="group inline-flex items-center gap-2 font-bold text-navy">
            <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1.5px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-out-quint group-hover:bg-[length:100%_1.5px]">View Full Directory</span>
            <ArrowRight className="size-4 transition-transform duration-300 ease-out-quint group-hover:translate-x-1" />
          </Link>
        </div>

        <Reveal.Group className="mt-12 grid gap-6 lg:grid-cols-[604px_1fr]">
          <Reveal.Item>
            <Link to="/u/unilag/2023/adebayo-oluwaseun" className="group block h-full overflow-hidden rounded-lg bg-white shadow-xs transition-shadow duration-500 hover:shadow-lift">
              <div className="aspect-[604/428] overflow-hidden">
                <Picture name={lead.image} alt={`Portrait of ${lead.name}`} className="size-full" imgClassName="transition-transform duration-[1.2s] ease-out-quint group-hover:scale-105" />
              </div>
              <div className="p-8">
                <span className="inline-block rounded-full bg-brand-soft px-3 py-1 font-public text-xs font-bold tracking-[0.1em] text-brand uppercase">Class of {lead.year}</span>
                <h3 className="mt-3 font-display text-3xl text-navy">{lead.name}</h3>
                <p className="mt-2 text-base text-body italic">“{lead.quote}”</p>
                <p className="mt-4 flex items-center gap-2 font-public font-bold text-navy">
                  <GraduationCap className="size-5" /> {lead.meta}
                </p>
              </div>
            </Link>
          </Reveal.Item>
          <div className="grid gap-6 sm:grid-cols-2">
            {members.map((m, i) => (
              <Reveal.Item key={i}>
                <article className="group flex h-full flex-col overflow-hidden rounded-lg bg-white shadow-xs transition-[transform,box-shadow] duration-500 ease-out-quint hover:-translate-y-1 hover:shadow-lift">
                  <div className="aspect-[290/192] overflow-hidden">
                    <Picture name={m.image} alt={`Portrait of ${m.name}`} className="size-full" imgClassName="transition-transform duration-[1.2s] ease-out-quint group-hover:scale-105" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-xl leading-7 text-navy">{m.name}</h3>
                    <p className="text-sm text-body">{m.meta}</p>
                    <Button to="/u/unilag/2024/chinedu-okafor" variant="soft" size="sm" className="mt-4 w-full">
                      View Profile
                    </Button>
                  </div>
                </article>
              </Reveal.Item>
            ))}
          </div>
        </Reveal.Group>
      </div>
    </section>
  )
}
