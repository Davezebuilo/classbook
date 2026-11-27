import { Hero } from '../features/landing/Hero'
import { HowItWorks } from '../features/landing/HowItWorks'
import { CtaBanner } from '../features/landing/CtaBanner'
import { Spotlight } from '../features/landing/Spotlight'
import { Audiences } from '../features/landing/Audiences'

export default function Landing() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <CtaBanner />
      <Spotlight />
      <Audiences />
    </>
  )
}
