import { Reveal } from '../../components/motion/Reveal'
import { Magnetic } from '../../components/motion/Magnetic'
import { Button } from '../../components/ui/Button'

/** Dark invitation card. A soft light follows the cursor across it, like a torch over an old photo. */
export function CtaBanner() {
  return (
    <section className="mx-auto max-w-[1216px] px-6 pb-24 lg:pb-32">
      <Reveal>
        <div
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
            e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
          }}
          className="group relative isolate overflow-hidden rounded-[40px] bg-[#0b1030] px-6 py-20 text-center text-white [--mx:50%] [--my:50%]"
        >
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(70%_90%_at_30%_40%,#1f2f7a_0%,transparent_70%)]" />
          <div aria-hidden className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(360px_circle_at_var(--mx)_var(--my),rgb(61_92_252/0.35),transparent_70%)]" />
          <h2 className="font-display text-3xl sm:text-4xl">Ready to be part of history?</h2>
          <p className="mx-auto mt-4 max-w-lg text-lg font-medium text-[#95969b]">Join thousands of graduates who’ve already created their ClassBook profile.</p>
          <Magnetic className="mt-9 inline-block">
            <Button to="/signup" size="md" className="px-6">
              Get Started — It’s ₦500
            </Button>
          </Magnetic>
        </div>
      </Reveal>
    </section>
  )
}
