import Container from "../../common/Container/Container"
import VideoSection from "../../media/VideoSection/VideoSection"
import { getImageAsset, getVideoAsset } from "../../../utils/media"

function ExperienceVideo() {
  return (
    <section className="section">
      <Container>
        <VideoSection
          title="Experience the Warmth of Hearth"
          description="A calm corner for morning coffee, shared meals, and easy conversations throughout the day."
          videoSrc={getVideoAsset("cafe-ambience.mp4")}
          posterSrc={getImageAsset("cafe-ambience-poster.jpg")}
          posterAlt="Warm evening ambience inside and around Hearth Cafe."
        />
      </Container>
    </section>
  )
}

export default ExperienceVideo
