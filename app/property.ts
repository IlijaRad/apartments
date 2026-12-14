export const apartments = [
  {
    id: 1,
    title: "Green Leaf Studio Apartment 1",
    description:
      "A calm, garden-view studio for up to three guests, with a kitchen, air conditioning, Netflix TV and free on-site parking.",
    image: "/img/apartments/1.jpg",
    alt: "Bedroom and seating area in Green Leaf Studio Apartment 1",
    amenities: [
      "Wi-Fi",
      "Netflix TV",
      "Air conditioning",
      "Free parking",
      "Kitchen",
      "Dryer",
    ],
  },
  {
    id: 2,
    title: "Green Leaf Studio Apartment 2",
    description:
      "A comfortable garden-view studio for up to three guests, with a private patio or balcony, kitchen, air conditioning and free parking.",
    image: "/img/apartments/2.webp",
    alt: "Bed and kitchenette of Green Leaf Studio Apartment 2",
    amenities: [
      "Wi-Fi",
      "Netflix TV",
      "Private patio or balcony",
      "Air conditioning",
      "Free parking",
      "Kitchen",
    ],
  },
];
export const heroPhotos = [
  { src: "/img/home/6.jpg", alt: "Pebble beach beside the calm Adriatic" },
  {
    src: "/img/home/1.jpg",
    alt: "Studio bedroom with exposed beams and a sofa",
  },
  {
    src: "/img/home/2.jpg",
    alt: "Boats on the bay seen through waterfront trees",
  },
  {
    src: "/img/home/5.jpg",
    alt: "Bathroom with a glass shower and wooden vanity",
  },
  { src: "/img/home/3.jpg", alt: "Small white boat in Cavtat harbour" },
];

export const photos = [
  ...heroPhotos,
  { src: "/img/home/4.jpg", alt: "Studio dining table and sofa by the window" },
  ...apartments.map(({ image, alt }) => ({ src: image, alt })),
];
