export const SITE = {
  name: "Lenskarei Opticals",
  brandWordmark: "LENSKAREi",
  tagline: "Optical Store · Virugambakkam, Chennai",
  phoneDisplay: "+91 98844 68233",
  phoneRaw: "9884468233",
  telHref: "tel:+919884468233",
  whatsappHref: `https://wa.me/919884468233?text=${encodeURIComponent(
    "Hello Power Optics, I would like to know more about your eyewear. Please share the details."
  )}`,
  email: "Lenskare2024@gmail.com",
  mailtoHref: "mailto:Lenskare2024@gmail.com",
  address: {
    line1: "No. 83, Kaliamman Koil Street",
    locality: "Virugambakkam, Chennai 600092",
    full: "No. 83, Kaliamman Koil Street, Virugambakkam, Chennai 600092",
  },
  hours: {
    regular: "Monday to Friday: 10:00 AM to 9:30 PM",
    weekend: "Saturday to Sunday: 10:00 AM to 9:30 PM",
    note: "Timings are indicative. Please call or WhatsApp 98844 68233 to confirm before visiting.",
  },
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=No.+83+Kaliamman+Koil+Street+Virugambakkam+Chennai+600092",
  socials: [
    {
      label: "Google Business",
      href: "https://www.google.com/maps/search/?api=1&query=No.+83+Kaliamman+Koil+Street+Virugambakkam+Chennai+600092",
      icon: "/images/social/google.svg",
    },
  ],
  nav: [
    { label: "Home", href: "/" },
    { label: "Power Optics", href: "/power" },
    { label: "Coolers", href: "/coolers" },
    { label: "Frames", href: "/frames" },
    { label: "About Us", href: "/about" },
    { label: "FAQs", href: "/faqs" },
    { label: "Contact Us", href: "/contact" },
  ],
} as const;
