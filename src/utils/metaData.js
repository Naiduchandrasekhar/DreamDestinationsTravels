import { siteConfig } from "./siteConfig";

const DEFAULT_OG_PATH = "/";

export const meta = {
  home: {
    title: "Dream Destinations Travels | Luxury Car Rentals & Tour Packages in Vizag",
    description:
      "Book premium car rentals, Vizag airport pickups, and curated tour packages to Araku Valley, Lambasingi, Vanajangi, Temples, and Odisha. Trusted chauffeurs & transparent pricing.",
    path: "/",
    ogUrl: `${siteConfig.siteUrl}${DEFAULT_OG_PATH}`,
  },
  ourCars: {
    title: "Our Fleet | Chauffeur & Car Rentals in Visakhapatnam | Dream Destinations",
    description:
      "Browse our full fleet in Vizag: Swift Dzire, Honda Amaze, Ertiga, Innova Crysta, Hycross, Fortuner, 17-seater Tempo Traveller, and 45-seater coach.",
    path: "/OurCars",
    ogUrl: `${siteConfig.siteUrl}/OurCars`,
  },
  contact: {
    title: "Contact Us | Dream Destinations Travels Visakhapatnam",
    description:
      "Contact Dream Destinations Travels for Vizag airport pickups, outstation cabs, and curated tour packages. Call +91 87905 35149 or chat on WhatsApp.",
    path: "/Contact",
    ogUrl: `${siteConfig.siteUrl}/Contact`,
  },
  araku: {
    title: "Araku Valley Tour Packages | Vizag to Araku Cab & Sightseeing",
    description:
      "Explore Araku Valley, Borra Caves, coffee plantations, and waterfalls with comfortable private cabs from Visakhapatnam. Transparent pricing & experienced drivers.",
    path: "/araku-package",
    ogUrl: `${siteConfig.siteUrl}/araku-package`,
  },
  lambasingi: {
    title: "Lambasingi Tour Packages | Kashmir of Andhra Cab Packages",
    description:
      "Experience misty mornings and scenic valleys in Lambasingi with private sedans, SUVs, and vans from Visakhapatnam. Safe hill-driving chauffeurs.",
    path: "/lambasingi-package",
    ogUrl: `${siteConfig.siteUrl}/lambasingi-package`,
  },
  vanajangi: {
    title: "Vanajangi Sunrise Tour Packages | Vizag to Vanajangi Cab",
    description:
      "Catch the iconic sunrise above the clouds at Vanajangi Hills. Book early-morning private cab packages from Visakhapatnam.",
    path: "/vanajangi-package",
    ogUrl: `${siteConfig.siteUrl}/vanajangi-package`,
  },
  temple: {
    title: "Visakhapatnam Temple Tour Packages | Simhachalam & City Darshan",
    description:
      "Guided temple tour packages in Vizag covering Simhachalam, Sri Kanaka Mahalakshmi, ISKCON, and sacred coastal shrines in comfortable AC vehicles.",
    path: "/temple-package",
    ogUrl: `${siteConfig.siteUrl}/temple-package`,
  },
  vizagTour: {
    title: "Visakhapatnam City Sightseeing Tour Packages | RK Beach & Kailasagiri",
    description:
      "Full-day Vizag sightseeing covering RK Beach, Kailasagiri, Submarine Museum, Rushikonda Beach, Yarada Beach, and Tenneti Park.",
    path: "/vizag-tour-package",
    ogUrl: `${siteConfig.siteUrl}/vizag-tour-package`,
  },
  odisha: {
    title: "Odisha Tour Packages | Konark, Puri, Bhubaneswar & Koraput Cabs",
    description:
      "Discover Odisha's heritage and natural beauty including Konark Sun Temple, Jagannath Puri, Bhubaneswar, and Chilika Lake with private chauffeur-driven vehicles.",
    path: "/odisha-package",
    ogUrl: `${siteConfig.siteUrl}/odisha-package`,
  },
  notFound: {
    title: "Page Not Found | Dream Destinations Travels",
    description: "The page you are looking for could not be found. Return to Dream Destinations Travels.",
    path: "/404",
    ogUrl: siteConfig.siteUrl,
  },
};
