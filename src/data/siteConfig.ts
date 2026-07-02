/**
 * ============================================================
 * GLEN'S CHIP WAGON — SITE CONFIGURATION
 * ============================================================
 * Edit this file to update business info across the entire site.
 * All sections pull from this single config object.
 * ============================================================
 */

export const siteConfig = {
  businessName: "Glen's Chip Wagon",
  tagline: "Always Fresh, Always Delicious",
  heroHeadline: "Kanata's Classic Chip Wagon",
  heroSubheadline:
    "Fresh-cut fries, loaded poutine, and neighbourhood favourites served with a smile.",

  address: {
    street: "8181 Campeau Drive",
    city: "Kanata",
    province: "Ontario",
    postalCode: "K2T 1B7",
    landmark: "Near Canadian Tire in Kanata",
  },

  links: {
    facebook: "https://www.facebook.com/GlensFries",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Glen's+Chip+Wagon+8181+Campeau+Drive+Kanata+ON+K2T+1B7",
    googleMapsEmbed:
      "https://www.google.com/maps?q=8181+Campeau+Drive,+Kanata,+ON+K2T+1B7&output=embed",
  },

  /** @todo Update hours each season */
  hours: [
    { day: "Monday", time: "Closed", closed: true },
    { day: "Tuesday", time: "10:30 a.m. – 6:00 p.m.", closed: false },
    { day: "Wednesday", time: "10:30 a.m. – 6:00 p.m.", closed: false },
    { day: "Thursday", time: "10:30 a.m. – 6:00 p.m.", closed: false },
    { day: "Friday", time: "10:30 a.m. – 6:00 p.m.", closed: false },
    { day: "Saturday", time: "10:30 a.m. – 6:00 p.m.", closed: false },
    { day: "Sunday", time: "10:30 a.m. – 5:00 p.m.", closed: false },
  ],

  hoursDisclaimer:
    "Hours may change due to weather, holidays, or seasonal operations. Please check our latest Facebook update before visiting.",

  /** @todo Update prices if they change — sourced from the posted menu board */
  menu: {
    priceNote: "All prices include tax",
    sections: [
      {
        title: "Fries",
        items: [
          { name: "Small Fries", price: "$6.00" },
          { name: "Medium Fries", price: "$8.00" },
          { name: "Large Fries", price: "$11.00" },
          { name: "Gravy", price: "$2.75" },
          { name: "Baby Poutine", price: "$9.00", note: "+$2.00 extra cheese" },
          { name: "Small Poutine", price: "$10.00", note: "+$2.50 extra cheese" },
          { name: "Medium Poutine", price: "$12.00", note: "+$3.00 extra cheese" },
          { name: "Large Poutine", price: "$17.00", note: "+$3.50 extra cheese" },
          { name: "Pogo", price: "$3.75" },
        ],
      },
      {
        title: "From the Grill",
        items: [
          { name: "Hot Dog", price: "$6.00" },
          { name: "Cheese Dog", price: "$6.50" },
          { name: "Polish Mild Sausage", price: "$8.00" },
          { name: "Italian Spicy Sausage", price: "$8.00" },
          { name: "German Bratwurst", price: "$8.00" },
          { name: "Hamburger", price: "$8.00" },
          { name: "Cheeseburger", price: "$8.50" },
          { name: "Bacon Cheeseburger", price: "$11.50" },
          { name: "Bacon (add-on)", price: "$3.00" },
        ],
      },
      {
        title: "Drinks",
        items: [
          { name: "Pepsi, Diet Pepsi, 7 Up, Root Beer, Coke, Diet Coke, Ginger Ale, Orange, Ice Tea", price: "$2.50" },
          { name: "Water", price: "$2.00" },
          { name: "Orange Juice / Apple Juice", price: "$2.50" },
        ],
      },
      {
        title: "Combos",
        description: "Each combo includes fries and a drink.",
        items: [
          { name: "#1 Hot Dog Combo", price: "$13.00", note: "With poutine: $17.00" },
          { name: "#2 Hamburger Combo", price: "$15.00", note: "With poutine: $19.00" },
          { name: "#3 Sausage Combo", price: "$15.00", note: "With poutine: $19.00" },
          { name: "#4 Pogo Combo", price: "$10.75", note: "With poutine: $13.75" },
        ],
      },
    ],
  },

  /** @todo Update review count periodically from Google */
  reviews: {
    rating: 4.5,
    totalReviews: 460,
    testimonials: [
      {
        text: "Some of the best fries in Kanata — crispy on the outside, fluffy inside. We keep coming back!",
        author: "Happy Customer",
      },
      {
        text: "The poutine is absolutely loaded. Crispy fries, squeaky cheese curds, and incredible gravy. A local gem.",
        author: "Poutine Fan",
      },
      {
        text: "Super friendly owners who always greet you with a smile. You can tell they really care about what they serve.",
        author: "Regular Visitor",
      },
      {
        text: "Generous portions every time. You always get your money's worth at Glen's.",
        author: "Local Foodie",
      },
      {
        text: "Our family's favourite food truck in Kanata. The kids love the hot dogs and we can't resist the poutine.",
        author: "Neighbourhood Family",
      },
      {
        text: "Been coming here for years. There's a reason there's always a line — it's just that good!",
        author: "Long-time Customer",
      },
    ],
  },

  whyLocalsLove: [
    {
      title: "Fresh-Cut Fries",
      description: "Real potatoes, hand-cut and fried fresh to order. No frozen fries here.",
      icon: "fries",
    },
    {
      title: "Generous Portions",
      description: "Heaping servings that keep customers coming back hungry for more.",
      icon: "portions",
    },
    {
      title: "Friendly Local Service",
      description: "Warm, welcoming service with a smile — the kind you only get from a neighbourhood favourite.",
      icon: "service",
    },
    {
      title: "A Kanata Favourite",
      description: "Trusted by locals for years. Glen's is part of the Kanata community.",
      icon: "favourite",
    },
  ],

  visitInfo: [
    {
      title: "Payment",
      detail: "Cash only",
      icon: "cash",
    },
    {
      title: "Seating",
      detail: "Outdoor picnic tables available",
      icon: "seating",
    },
    {
      title: "Pet Friendly",
      detail: "Dogs welcome in the outdoor area",
      icon: "pets",
    },
    {
      title: "Languages",
      detail: "Service in English and French",
      icon: "languages",
    },
  ],

  seo: {
    title: "Glen's Chip Wagon | Fresh Fries & Poutine in Kanata",
    description:
      "Visit Glen's Chip Wagon in Kanata for fresh-cut fries, classic poutine, burgers, hot dogs, and friendly local service at 8181 Campeau Drive.",
  },
} as const;
