import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'
import { MotionConfig } from 'framer-motion'
import { ToastProvider } from './components/ui/Toast'
import { SiteLayout } from './components/layout/SiteLayout'
import { DashboardLayout } from './components/layout/DashboardLayout'
import { ScrollTrigger } from './lib/gsap'
import Landing from './pages/Landing'
const SignIn = lazy(() => import('./pages/SignIn'))
const SignUp = lazy(() => import('./pages/SignUp'))
const RegisterUniversity = lazy(() => import('./pages/RegisterUniversity'))
const RequestUniversity = lazy(() => import('./pages/RequestUniversity'))
const Payment = lazy(() => import('./pages/Payment'))
const PaymentSuccess = lazy(() => import('./pages/PaymentSuccess'))
const ProfileBuilder = lazy(() => import('./pages/ProfileBuilder'))
const YearbookBrowse = lazy(() => import('./pages/YearbookBrowse'))
const PublicProfile = lazy(() => import('./pages/PublicProfile'))
const ShareCard = lazy(() => import('./pages/ShareCard'))
const Overview = lazy(() => import('./pages/dashboard/Overview'))
const DashboardProfile = lazy(() => import('./pages/dashboard/Profile'))
const Nudges = lazy(() => import('./pages/dashboard/Nudges'))
const ArchiveVault = lazy(() => import('./pages/dashboard/Archive'))
const NotFound = lazy(() => import('./pages/NotFound'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    // Layout changed under every ScrollTrigger — let them re-measure after the page transition.
    const id = setTimeout(() => ScrollTrigger.refresh(), 500)
    return () => clearTimeout(id)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Suspense fallback={<div className="min-h-dvh bg-canvas" />}>
          <Routes>
            <Route element={<SiteLayout />}>
              <Route index element={<Landing />} />
              <Route path="request-university" element={<RequestUniversity />} />
              <Route path="payment" element={<Payment />} />
              <Route path="payment/success" element={<PaymentSuccess />} />
              <Route path="builder" element={<ProfileBuilder />} />
              <Route path="browse" element={<YearbookBrowse />} />
              <Route path="u/:uni/:year/:slug" element={<PublicProfile />} />
              <Route path="*" element={<NotFound />} />
            </Route>
            <Route path="signin" element={<SignIn />} />
            <Route path="signup" element={<SignUp />} />
            <Route path="register-university" element={<RegisterUniversity />} />
            <Route path="card/:slug" element={<ShareCard />} />
            <Route path="dashboard" element={<DashboardLayout />}>
              <Route index element={<Overview />} />
              <Route path="profile" element={<DashboardProfile />} />
              <Route path="nudges" element={<Nudges />} />
              <Route path="archive" element={<ArchiveVault />} />
            </Route>
          </Routes>
          </Suspense>
        </BrowserRouter>
      </ToastProvider>
    </MotionConfig>
  )
}
