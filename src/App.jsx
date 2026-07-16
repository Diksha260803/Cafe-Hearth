import { lazy, Suspense, useState } from "react"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import AnnouncementBar from "./components/layout/AnnouncementBar/AnnouncementBar"
import Navbar from "./components/layout/Navbar/Navbar"
import MobileMenu from "./components/layout/MobileMenu/MobileMenu"
import Footer from "./components/layout/Footer/Footer"
import ScrollToTop from "./components/common/ScrollToTop/ScrollToTop"
import LoadingSpinner from "./components/common/LoadingSpinner/LoadingSpinner"
import ErrorBoundary from "./components/common/ErrorBoundary/ErrorBoundary"
import ReservationModal from "./components/forms/ReservationModal/ReservationModal"
import { cafeInfo } from "./data/cafeInfo"

const Home = lazy(() => import("./pages/Home/Home"))
const Menu = lazy(() => import("./pages/Menu/Menu"))
const About = lazy(() => import("./pages/About/About"))
const Gallery = lazy(() => import("./pages/Gallery/Gallery"))
const Contact = lazy(() => import("./pages/Contact/Contact"))
const NotFound = lazy(() => import("./pages/NotFound/NotFound"))

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [reservationOpen, setReservationOpen] = useState(false)

  return (
    <BrowserRouter>
      <a className="skipLink" href="#main-content">Skip to content</a>
      <ErrorBoundary>
        <AnnouncementBar />
        <Navbar onOpenMenu={setMenuOpen} onReserve={() => setReservationOpen(true)} menuOpen={menuOpen} />
        <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} onReserve={() => setReservationOpen(true)} />
        <main id="main-content">
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "CafeOrCoffeeShop",
              name: cafeInfo.name,
              description: cafeInfo.description,
              address: cafeInfo.address,
              telephone: cafeInfo.phone,
              email: cafeInfo.email
            })}
          </script>
          <Suspense fallback={<div style={{ display: "grid", placeItems: "center", minHeight: "50vh" }}><LoadingSpinner /></div>}>
            <Routes>
              <Route path="/" element={<Home onReserve={() => setReservationOpen(true)} />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/about" element={<About />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <ScrollToTop />
        <ReservationModal isOpen={reservationOpen} onClose={() => setReservationOpen(false)} />
      </ErrorBoundary>
    </BrowserRouter>
  )
}

export default App
