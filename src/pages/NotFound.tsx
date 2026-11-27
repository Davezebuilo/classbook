import { Button } from '../components/ui/Button'

export default function NotFound() {
  return (
    <div className="grid min-h-[60dvh] place-items-center px-6 text-center">
      <div>
        <p className="font-stat text-7xl font-semibold text-brand">404</p>
        <h1 className="mt-4 font-display text-3xl">This page isn’t in the archive.</h1>
        <Button to="/" variant="soft" className="mt-8">Back to home</Button>
      </div>
    </div>
  )
}
