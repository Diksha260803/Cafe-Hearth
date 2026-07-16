import { getImageAsset } from "../utils/media"

export const galleryItems = [
  {
    id: 1,
    title: "Iced Coffee & Pastry",
    category: "Coffee",
    caption: "A relaxed table moment with a chilled coffee and a sweet side.",
    image: getImageAsset("iced-coffee-pastry.jpg"),
    fileName: "iced-coffee-pastry.jpg",
    alt: "Iced coffee and pastry arranged on a cafe table."
  },
  {
    id: 2,
    title: "Fresh Pour",
    category: "Moments",
    caption: "Fresh coffee poured slowly and served with care.",
    image: getImageAsset("coffee-pour.jpg"),
    fileName: "coffee-pour.jpg",
    alt: "Coffee being poured into a glass with a green outdoor background."
  },
  {
    id: 3,
    title: "Cafe Interior",
    category: "Interior",
    caption: "A welcoming room shaped for quiet mornings and long catch-ups.",
    image: getImageAsset("cafe-interior.jpg"),
    fileName: "cafe-interior.jpg",
    alt: "The interior atmosphere and wall details inside Hearth Cafe."
  },
  {
    id: 4,
    title: "Evening Ambience",
    category: "Moments",
    caption: "Warm lighting and open seating that carry the cafe into the evening.",
    image: getImageAsset("cafe-ambience-poster.jpg"),
    fileName: "cafe-ambience-poster.jpg",
    alt: "Warm evening cafe ambience with glowing lights and relaxed seating."
  },
  {
    id: 5,
    title: "Coffee Art Moment",
    category: "Coffee",
    caption: "A refined coffee detail that adds a quieter, premium note to the gallery.",
    image: getImageAsset("coffee-art.jpg"),
    fileName: "coffee-art.jpg",
    alt: "Close-up coffee art served with a small pastry."
  },
  {
    id: 6,
    title: "Food & Drinks Spread",
    category: "Food",
    caption: "Shareable favorites, colorful drinks, and casual comfort food.",
    image: getImageAsset("food-and-drinks.jpg"),
    fileName: "food-and-drinks.jpg",
    alt: "Pizza, fries, burgers, and colorful drinks served together."
  }
]
