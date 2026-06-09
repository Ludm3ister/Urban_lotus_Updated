export const ROOMS_DATA = [
  {
    id: "room-1",
    slug: "one-bedroom-apartment-view",
    name: "One-Bedroom Apartment with View",
    description:
      "A beautifully designed one-bedroom apartment featuring a luxurious extra-large double bed, a fully equipped kitchen with marble countertops and teal cabinetry, and a private balcony with stunning panoramic views. Perfect for couples seeking a refined urban retreat.",
    maxGuests: 2,
    pricePerNight: 80,
    bedType: "1 Extra-Large Double Bed",
    images: [
      "/room1-bedroom.jpg",
      "/room1-kitchen.jpg",
      "/room1-kitchen-2.jpg",
      "/room-bathroom-1.jpg",
      "/room-bathroom-2.jpg",
      "/room-balcony-1.jpg",
      "/room-balcony-2.jpg",
      "/room-kitchen-cabinets.jpg"
    ],
    amenities: [
      "Free WiFi",
      "Air conditioning",
      "Balcony",
      "City view",
      "Kitchen",
      "Flat-screen TV",
      "Washing machine",
      "Private bathroom",
      "Bath",
      "Shower",
      "Hairdryer",
      "Dressing room",
      "Sofa",
      "Fan",
      "Iron",
      "Heating",
      "Family rooms"
    ]
  },
  {
    id: "room-2",
    slug: "apartment-city-view",
    name: "Apartment with City View",
    description:
      "A spacious apartment ideal for small families or groups of friends. Featuring an extra-large double bed in the bedroom, a comfortable sofa bed in the living area, a fully equipped kitchen, and breathtaking city views from the balcony. Modern, elegant, and full of light.",
    maxGuests: 3,
    pricePerNight: 100,
    bedType: "1 Extra-Large Double Bed + 1 Sofa Bed",
    images: [
      "/room2-bedroom-1.jpg",
      "/room2-bedroom-2.jpg",
      "/room2-living.jpg",
      "/room-bathroom-1.jpg",
      "/room-bathroom-2.jpg",
      "/room-balcony-1.jpg",
      "/room-balcony-2.jpg",
      "/room-kitchen-cabinets.jpg"
    ],
    amenities: [
      "Free WiFi",
      "Air conditioning",
      "Balcony",
      "City view",
      "Kitchen",
      "Flat-screen TV",
      "Washing machine",
      "Private bathroom",
      "Bath",
      "Shower",
      "Hairdryer",
      "Dressing room",
      "Sofa",
      "Seating Area",
      "Fan",
      "Iron",
      "Heating",
      "Family rooms"
    ]
  }
]

export const FACILITIES = [
  { category: "Highlights", items: ["Free WiFi", "Family rooms", "Private bathroom", "Balcony", "Air conditioning", "Bath", "View", "Kitchen", "Flat-screen TV", "Washing machine"] },
  { category: "Parking", items: ["No parking available"] },
  { category: "Internet", items: ["WiFi is available in all areas and is free of charge"] },
  { category: "Kitchen", items: ["Kitchen", "Washing machine"] },
  { category: "Bedroom", items: ["Dressing room"] },
  { category: "Bathroom", items: ["Toilet paper", "Towels", "Bidet", "Towels/sheets (extra fee)", "Bath or shower", "Private bathroom", "Toilet", "Hairdryer", "Bath", "Shower"] },
  { category: "Living Area", items: ["Sofa", "Seating Area"] },
  { category: "Media & Technology", items: ["Flat-screen TV", "TV"] },
  { category: "Room Amenities", items: ["Fan", "Iron"] },
  { category: "Outdoors", items: ["Balcony"] },
  { category: "Outdoor & View", items: ["City view", "View"] },
  { category: "Miscellaneous", items: ["Air conditioning", "Heating", "Family rooms"] },
  { category: "Languages Spoken", items: ["English"] }
]

export const REVIEWS = {
  score: 10,
  label: "Exceptional",
  count: 10,
  categories: [
    { name: "Staff", score: 9.7 },
    { name: "Facilities", score: 10 },
    { name: "Cleanliness", score: 10 },
    { name: "Comfort", score: 10 },
    { name: "Value for money", score: 9.7 },
    { name: "Location", score: 9.7 }
  ]
}
