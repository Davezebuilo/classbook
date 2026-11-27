import { BadgeCheck, ChartColumn, CloudUpload, LockKeyhole, ShieldCheck, Signature, Users } from 'lucide-react'
import { Reveal } from '../../components/motion/Reveal'
import { Button } from '../../components/ui/Button'

const students = [
  { icon: BadgeCheck, text: 'Verified digital certificate of graduation' },
  { icon: Users, text: 'Access to private classmate directory' },
  { icon: Signature, text: 'Digital yearbook signatures & memories' },
]
const unis = [
  { icon: ShieldCheck, text: 'Secure administrative control panel' },
  { icon: ChartColumn, text: 'Alumni engagement & career tracking' },
  { icon: CloudUpload, text: 'Bulk upload graduating class data' },
]

export function Audiences() {
  return (
    <section className="mx-auto max-w-[1216px] px-6 py-24 lg:py-32">
      <Reveal>
        <div className="grid overflow-hidden rounded-2xl lg:grid-cols-2">
          <div className="flex flex-col bg-cloud p-8 sm:p-16">
            <h2 className="font-display text-4xl text-navy">For Students</h2>
            <p className="mt-6 text-lg leading-[29px] text-body">Join your class archives today. A permanent digital profile that showcases your achievements, bio, and social links to classmates and future employers.</p>
            <Reveal.Group as="ul" className="mt-8 space-y-4" gap={0.1}>
              {students.map(({ icon: Icon, text }) => (
                <Reveal.Item as="li" key={text} className="flex items-center gap-3 font-medium text-[#191c1d]">
                  <Icon className="size-5 shrink-0 text-brand" /> {text}
                </Reveal.Item>
              ))}
            </Reveal.Group>
            <div className="mt-10 rounded-xl border border-outline/40 bg-brand-soft/60 p-5 transition-colors hover:bg-brand-soft">
              <p className="flex items-baseline gap-1.5">
                <span className="font-public text-2xl font-bold text-ink">₦500</span>
                <span className="text-sm text-body">One-time fee</span>
              </p>
              <p className="mt-1 text-sm font-bold text-brand">Lifetime access and profile hosting included.</p>
            </div>
            <Button to="/signup" size="lg" className="mt-8 w-full font-public text-lg font-bold">
              Create My Profile
            </Button>
          </div>
          <div className="relative isolate flex flex-col overflow-hidden bg-ink p-8 text-white sm:p-16">
            <div aria-hidden className="absolute -right-24 -bottom-24 -z-10 size-96 rounded-full bg-brand/20 blur-[100px]" />
            <h2 className="font-display text-4xl">For Universities</h2>
            <p className="mt-6 text-lg leading-[29px] text-[#708ab5]">Modernize your alumni records. Our platform provides institutional dashboards to verify graduates and manage digital yearbooks for your departments.</p>
            <Reveal.Group as="ul" className="mt-8 space-y-4" gap={0.1}>
              {unis.map(({ icon: Icon, text }) => (
                <Reveal.Item as="li" key={text} className="flex items-center gap-3 font-medium">
                  <Icon className="size-5 shrink-0 text-[#7c93ff]" /> {text}
                </Reveal.Item>
              ))}
            </Reveal.Group>
            <Button to="/register-university" size="lg" className="mt-auto w-full font-public text-lg font-bold max-lg:mt-10" icon={<LockKeyhole className="size-4.5 opacity-70" />}>
              Register Institution
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
