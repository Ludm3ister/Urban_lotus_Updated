export type Lang = "en" | "sq"

const en = {
  nav: { home: "Home", about: "About", rooms: "Rooms", contact: "Contact", navigation: "Navigation" },
  footer: {
    tagline: "A refined urban sanctuary in the heart of Tirana. Exceptional comfort, contemporary design, and heartfelt hospitality.",
    payment: "Payment: Pay at the property",
    rights: "All rights reserved.",
  },
  rooms: {
    ourSpaces: "Our Spaces",
    title: "Rooms & Apartments",
    chooseYourStay: "Choose Your Stay",
    twoWord: "Two",
    exceptionalWord: "Exceptional",
    apartmentsWord: "Apartments",
    intro: "Both apartments are thoughtfully designed with premium finishes, fully equipped kitchens, private bathrooms, and private balconies with stunning city views.",
    apartmentLabel: "Apartment",
    maxLabel: "Max",
    guestsLabel: "guests",
    bookRoom: "Book This Room",
    moreLabel: "more",
    gallery: "Gallery",
    aGlimpseInside: "A Glimpse Inside",
    bestRatesOn: "Best rates on Booking.com",
    pricesVary: "Prices vary by date & promotions",
  },
  sidebar: {
    availabilityRates: "Availability & Rates",
    checkLatestPrices: "Check Latest Prices",
    ratesVary: "Rates vary by date and available promotions. View real-time availability and the best current price on Booking.com.",
    perks: [
      "Free cancellation on most rates",
      "No credit card required",
      "Pay at the property",
      "Instant confirmation",
    ],
    reserveNow: "Reserve Now",
  },
}

const sq: typeof en = {
  nav: { home: "Kryefaqja", about: "Rreth Nesh", rooms: "Dhoma", contact: "Kontakt", navigation: "Navigimi" },
  footer: {
    tagline: "Një strehë urbane e rafinuar në zemër të Tiranës. Rehati e jashtëzakonshme, dizajn bashkëkohor dhe mikpritje e sinqertë.",
    payment: "Pagesa: Paguani në pronë",
    rights: "Të gjitha të drejtat e rezervuara.",
  },
  rooms: {
    ourSpaces: "Hapësirat Tona",
    title: "Dhoma & Apartamente",
    chooseYourStay: "Zgjidhni Qëndrimin Tuaj",
    twoWord: "Dy",
    exceptionalWord: "Jashtëzakonshme",
    apartmentsWord: "Apartamente",
    intro: "Të dy apartamentet janë projektuar me kujdes me materiale premium, kuzhina plotësisht të pajisura, banjo private dhe ballkone private me pamje mahnitëse të qytetit.",
    apartmentLabel: "Apartamenti",
    maxLabel: "Maks",
    guestsLabel: "mysafirë",
    bookRoom: "Rezervo Këtë Dhomë",
    moreLabel: "më shumë",
    gallery: "Galeria",
    aGlimpseInside: "Një Vështrim Brenda",
    bestRatesOn: "Çmimet më të mira në Booking.com",
    pricesVary: "Çmimet ndryshojnë sipas datës dhe promocioneve",
  },
  sidebar: {
    availabilityRates: "Disponueshmëria & Çmimet",
    checkLatestPrices: "Kontrolloni Çmimet e Fundit",
    ratesVary: "Çmimet ndryshojnë sipas datës dhe promocioneve të disponueshme. Shikoni disponueshmërinë në kohë reale dhe çmimin më të mirë aktual në Booking.com.",
    perks: [
      "Anulim falas në shumicën e tarifave",
      "Nuk kërkohet kartë krediti",
      "Pagesa në pronë",
      "Konfirmim i menjëhershëm",
    ],
    reserveNow: "Rezervo Tani",
  },
}

export const translations = { en, sq }
export type Translations = typeof en
