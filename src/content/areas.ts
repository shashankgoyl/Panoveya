/**
 * Neighbourhood pages (/areas/<slug>). Each lists the shoots whose `area` matches one of
 * `matchAreas`, so new shoots in the same place appear automatically.
 */
export type Area = {
  slug: string;
  name: string;
  city: string;
  /** Text matched (case-insensitive) against a shoot's area. */
  matchAreas: string[];
  metaTitle: string;
  metaDescription: string;
  headline: string;
  intro: string;
  /** Why a 360° view matters here, in local terms. */
  whyItMatters: string;
  businessKinds: string[];
  nearby: string[];
  faqs: { question: string; answer: string }[];
};

export const areas: Area[] = [
  {
    slug: "connaught-place",
    name: "Connaught Place",
    city: "New Delhi",
    matchAreas: ["connaught place"],
    metaTitle: "360° Google Maps Virtual Tours in Connaught Place, Delhi",
    metaDescription:
      "360° virtual tours on Google Maps for cafés, restaurants, bars and shops in Connaught Place (CP), New Delhi. See our CP shoots: Pishori Dhaba, The Ice Cream House and The Darzi Bar & Kitchen.",
    headline: "360° Virtual Tours in Connaught Place.",
    intro:
      "In CP, every block of the colonnade has a dozen places competing for the same walk-ins. A 360° view on Google Maps lets people step inside yours before they choose.",
    whyItMatters:
      "Most people in Connaught Place decide on their phone while standing in the outer or inner circle. Places with a 360° view show their seating, bar and ambience right there in Maps, so the choice is made before they walk past your door. We've shot restaurants, bars and dessert shops across the colonnade.",
    businessKinds: ["Restaurants and dhabas", "Bars and pubs", "Cafés and dessert shops", "Showrooms and retail", "Offices and coworking"],
    nearby: ["Janpath", "Barakhamba Road", "Gole Market", "Paharganj"],
    faqs: [
      {
        question: "Can you shoot in Connaught Place before opening hours?",
        answer:
          "Yes. Most CP shoots happen in the morning before the first customers, and take 30–90 minutes depending on the size of the space.",
      },
      {
        question: "Can you include the colonnade outside my shop?",
        answer:
          "Yes. We usually add one 360° spot from the colonnade so people can see your entrance and find it easily, as we did for Pishori Dhaba and The Darzi Bar & Kitchen.",
      },
      {
        question: "Do you cover multi-floor restaurants in CP?",
        answer: "Yes. We shoot each floor and connect them, so customers can move from the entrance to upstairs seating in the 360° view.",
      },
    ],
  },
  {
    slug: "old-rajinder-nagar",
    name: "Old Rajinder Nagar",
    city: "New Delhi",
    matchAreas: ["old rajinder nagar", "rajinder nagar"],
    metaTitle: "360° Google Maps Virtual Tours in Old Rajinder Nagar, Delhi",
    metaDescription:
      "360° Google Maps virtual tours for libraries, reading halls, cafés and PGs in Old Rajinder Nagar (ORN), Delhi. Let students see your space before they visit. See our Araba Coffee shoot.",
    headline: "360° Virtual Tours in Old Rajinder Nagar.",
    intro:
      "Old Rajinder Nagar is full of students comparing libraries, PGs and study cafés. A 360° view on Google Maps shows them your seats, space and AC before they climb the stairs.",
    whyItMatters:
      "Aspirants in ORN visit five or six libraries before choosing one, and many places are on upper floors. A 360° view lets them compare from their room: the desks, the lighting, the washrooms and how crowded it feels. That means fewer wasted visits for you and more serious enquiries.",
    businessKinds: ["Self-study libraries and reading halls", "Study cafés and coffee shops", "PGs and hostels", "Coaching centres", "Mess and food joints"],
    nearby: ["Karol Bagh", "Rajendra Place", "Patel Nagar", "Pusa Road"],
    faqs: [
      {
        question: "Do you shoot libraries and reading halls?",
        answer:
          "Yes. Libraries are one of the best fits for a 360° view: students can see the seating, lockers and lighting before paying a monthly fee.",
      },
      {
        question: "Can you shoot while students are studying?",
        answer: "We prefer a quiet hour or before opening. If people are present, we blur every face before anything goes online.",
      },
      {
        question: "My library is on the 3rd floor. Does that matter?",
        answer: "That's exactly where a 360° view helps most: students can see the space without climbing up first.",
      },
    ],
  },
  {
    slug: "majnu-ka-tilla",
    name: "Majnu-ka-tilla",
    city: "New Delhi",
    matchAreas: ["majnu-ka-tilla", "majnu ka tilla", "aruna nagar"],
    metaTitle: "360° Google Maps Virtual Tours in Majnu-ka-tilla, Delhi",
    metaDescription:
      "360° Google Maps virtual tours for rooftop cafés, restaurants and guesthouses in Majnu-ka-tilla (New Aruna Colony), Delhi. See our Roaffees Coffee House shoot.",
    headline: "360° Virtual Tours in Majnu-ka-tilla.",
    intro:
      "Majnu-ka-tilla's lanes hide some of Delhi's best rooftop cafés, but from the street you can't see the view. A 360° view on Google Maps shows it before people climb up.",
    whyItMatters:
      "Most cafés here are several floors up a narrow staircase, and the rooftop or the Signature Bridge view is the whole reason people come. A 360° view puts that view, the seating and the vibe on your Google Maps listing, so visitors pick your café before they enter the lanes.",
    businessKinds: ["Rooftop cafés", "Tibetan and Asian restaurants", "Bakeries and dessert cafés", "Guesthouses and homestays", "Shops and boutiques"],
    nearby: ["Civil Lines", "Timarpur", "North Campus", "Kashmere Gate"],
    faqs: [
      {
        question: "Can you capture the rooftop and the river view?",
        answer: "Yes. We shoot each level, including the rooftop, so customers can see the view and the seating in 360°.",
      },
      {
        question: "Can you show the way in from the lane?",
        answer: "Yes. A 360° spot at your entrance helps people find you in the narrow lanes, which is a common problem in Majnu-ka-tilla.",
      },
      {
        question: "How long does a shoot take for a multi-floor café?",
        answer: "Usually 45–90 minutes for three or four floors, before you open.",
      },
    ],
  },
  {
    slug: "civil-lines",
    name: "Civil Lines",
    city: "New Delhi",
    matchAreas: ["civil lines"],
    metaTitle: "360° Google Maps Virtual Tours in Civil Lines, Delhi",
    metaDescription:
      "360° Google Maps virtual tours for restaurants, cafés, clinics and shops in Civil Lines, Delhi. See our Moets Civil Lines shoot.",
    headline: "360° Virtual Tours in Civil Lines.",
    intro:
      "Civil Lines has long-running restaurants and newer cafés side by side. A 360° view on Google Maps shows families and groups your space before they plan a visit.",
    whyItMatters:
      "Families and groups in Civil Lines and North Delhi often plan meals ahead and want to know about seating, parking and space. A 360° view answers those questions on your Google Maps listing, from the storefront and parking to the dining room.",
    businessKinds: ["Family restaurants", "Cafés and bakeries", "Clinics and salons", "Banquet and event spaces", "Shops and showrooms"],
    nearby: ["Majnu-ka-tilla", "Kamla Nagar", "Model Town", "Kashmere Gate"],
    faqs: [
      {
        question: "Can you show our parking and entrance?",
        answer: "Yes. We add a 360° spot outside so people can see the entrance and parking, as we did for Moets.",
      },
      {
        question: "Do you shoot large dining halls?",
        answer: "Yes. Bigger spaces get more 360° spots so every area is covered, and the price is confirmed before the shoot.",
      },
      {
        question: "Do you also cover Kamla Nagar and Model Town?",
        answer: "Yes, we shoot across North Delhi. Message us with your location.",
      },
    ],
  },
  {
    slug: "gurugram",
    name: "Gurugram",
    city: "Gurugram",
    matchAreas: ["gurugram", "gurgaon", "galleria"],
    metaTitle: "360° Google Maps Virtual Tours in Gurugram (Gurgaon)",
    metaDescription:
      "360° Google Maps virtual tours for cafés, bakeries, restaurants, gyms, offices and showrooms in Gurugram (Gurgaon). See our Grata Bakehouse shoot in DLF Galleria Market.",
    headline: "360° Virtual Tours in Gurugram.",
    intro:
      "From DLF Galleria to Golf Course Road, Gurugram's cafés, gyms and offices compete on look and feel. A 360° view on Google Maps shows yours before people drive over.",
    whyItMatters:
      "In Gurugram most visits start with a drive, so people check Google Maps carefully first: how the place looks, whether it's worth the trip, where to park. A 360° view answers that on your listing, from the terrace to the upper floor.",
    businessKinds: ["Cafés and bakeries", "Restaurants and bars", "Gyms and fitness studios", "Offices and coworking", "Showrooms and salons"],
    nearby: ["DLF Galleria", "Sector 29", "Cyber Hub", "Golf Course Road"],
    faqs: [
      {
        question: "Do you travel to Gurugram for shoots?",
        answer: "Yes. We shoot across Gurugram, including DLF Galleria, Sector 29, Cyber Hub and Golf Course Road.",
      },
      {
        question: "Can you shoot offices and coworking spaces?",
        answer: "Yes. A 360° view helps candidates, clients and members see the workspace before they visit.",
      },
      {
        question: "Is the price different for Gurugram?",
        answer: "No. The same pricing applies: ₹199 to book, then a one-time shoot price based on the size of the space.",
      },
    ],
  },
];

export function getArea(slug: string) {
  return areas.find((a) => a.slug === slug);
}
