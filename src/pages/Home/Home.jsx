import HeroSection from "../../components/home/HeroSection/HeroSection"
import FeaturedCategories from "../../components/home/FeaturedCategories/FeaturedCategories"
import AboutPreview from "../../components/home/AboutPreview/AboutPreview"
import FeaturedMenu from "../../components/home/FeaturedMenu/FeaturedMenu"
import CoffeeStory from "../../components/home/CoffeeStory/CoffeeStory"
import FoodShowcase from "../../components/home/FoodShowcase/FoodShowcase"
import ExperienceVideo from "../../components/home/ExperienceVideo/ExperienceVideo"
import WhyChooseUs from "../../components/home/WhyChooseUs/WhyChooseUs"
import GalleryPreview from "../../components/home/GalleryPreview/GalleryPreview"
import Testimonials from "../../components/home/Testimonials/Testimonials"
import ReservationCTA from "../../components/home/ReservationCTA/ReservationCTA"
import LocationPreview from "../../components/home/LocationPreview/LocationPreview"
import { useDocumentMeta } from "../../hooks/useDocumentMeta"

function Home({ onReserve }) {
  useDocumentMeta({
    title: "Hearth Cafe | Good Food. Great Coffee. Warm Moments.",
    description: "Discover handcrafted drinks, comforting meals, and a warm cafe atmosphere at Hearth Cafe.",
    path: "/"
  })

  return (
    <>
      <HeroSection />
      <FeaturedCategories />
      <AboutPreview />
      <FeaturedMenu />
      <CoffeeStory />
      <FoodShowcase />
      <ExperienceVideo />
      <WhyChooseUs />
      <GalleryPreview />
      <Testimonials />
      <ReservationCTA onReserve={onReserve} />
      <LocationPreview />
    </>
  )
}

export default Home
