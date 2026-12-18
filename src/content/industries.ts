import type { StaticImageData } from "next/image";
import type { IndustrySlug } from "./route-slugs";
import banquetBalcony from "@/assets/images/banquet-hall-balcony.jpg";
import cafeCorner from "@/assets/images/cafe-corner.jpg";
import eventStage from "@/assets/images/event-hall-stage.jpg";
import garden from "@/assets/images/garden-courtyard.jpg";
import loft from "@/assets/images/heritage-loft.jpg";
import waterfront from "@/assets/images/waterfront-architecture.jpg";
import gymFloor from "@/assets/images/gym-floor.jpg";
import hostelBunks from "@/assets/images/hostel-bunks.jpg";
import salonChairs from "@/assets/images/salon-chairs.jpg";
import coworkingHall from "@/assets/images/coworking-hall.jpg";

export type IndustryIconName =
  | "hotel"
  | "cafe"
  | "venue"
  | "property"
  | "retail"
  | "education"
  | "gym"
  | "hostel"
  | "salon"
  | "coworking";

export type Industry = {
  slug: IndustrySlug;
  name: string;
  /** Card copy on the homepage. */
  cardDescription: string;
  cardCta: string;
  /** Photo for cards and the page header. Leave out to show the icon panel instead. */
  image?: StaticImageData;
  imageAlt?: string;
  /** Icon shown when there is no photo (and as a small badge). */
  icon: IndustryIconName;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  intro: string;
  /** What customers in this industry want to see before they visit. */
  customerQuestions: string[];
  /** Areas we typically capture. */
  whatToCapture: string[];
  useCases: { title: string; body: string }[];
  recommendedServices: { label: string; href: string }[];
  tips: string[];
  faqs: { question: string; answer: string }[];
};

export const industries: Industry[] = [
  {
    slug: "hotels-resorts",
    icon: "hotel",
    name: "Hotels & resorts",
    cardDescription:
      "Let guests walk through room categories, lobbies, pools, spas and dining before they book — and see exactly what each upgrade offers.",
    cardCta: "Explore hotel tours",
    image: garden,
    imageAlt: "Landscaped garden courtyard with a pond, rockery and pavilion — illustrative resort setting",
    metaTitle: "Virtual Tours for Hotels & Resorts in India",
    metaDescription:
      "Multi-room 360° virtual tours for hotels, resorts, homestays and boutique stays. Show room categories, amenities and event spaces before guests book.",
    headline: "Show guests their stay before they book it",
    intro:
      "Guests compare properties on photos that are often cropped, wide-angle or out of date. A multi-room virtual tour lets them look around each room category, follow the route from reception to the pool, and see your restaurant and event spaces in context. SpotVibe captures hotels, resorts, homestays and boutique stays, and builds tours you can use on your website, in sales enquiries and with event clients.",
    customerQuestions: [
      "How big is the room, and what's the view from the window?",
      "What's the difference between the deluxe room and the suite?",
      "Is the pool, spa or restaurant as it appears in the photos?",
      "Is the property suitable for families, accessibility needs or groups?",
    ],
    whatToCapture: [
      "Entrance, lobby and reception",
      "Each room category, including bathroom",
      "Views from balconies and windows",
      "Pool, spa, gym and recreation areas",
      "Restaurants, bars and breakfast areas",
      "Banquet halls, lawns and meeting rooms",
    ],
    useCases: [
      {
        title: "Room-category comparison",
        body: "Link each room type in your tour so guests can see what an upgrade includes before choosing.",
      },
      {
        title: "Event and wedding sales",
        body: "Share banquet and lawn scenes with planners and families who can't visit in person.",
      },
      {
        title: "Direct-website experience",
        body: "Embed the tour on your own website alongside your booking or enquiry options.",
      },
    ],
    recommendedServices: [
      { label: "360° virtual tours for websites", href: "/services/360-virtual-tours" },
      { label: "Google Maps virtual tours", href: "/services/google-maps-virtual-tours" },
      { label: "3D tours for large properties", href: "/services/3d-virtual-tours" },
    ],
    tips: [
      "Prepare every room category to the same standard as a guest arrival.",
      "Schedule outdoor areas for good daylight and indoor areas when they're empty.",
      "Decide which upgrade or package you most want guests to notice — we can open the tour there.",
    ],
    faqs: [
      {
        question: "Can guests move between rooms in the tour?",
        answer:
          "Yes. Scenes are connected with navigation points, so guests can move from the lobby to rooms, dining and outdoor areas.",
      },
      {
        question: "Can you capture a resort spread over a large area?",
        answer:
          "Yes. Larger sites need more capture points and possibly more time on site, which we include in the quote.",
      },
    ],
  },
  {
    slug: "restaurants-cafes",
    icon: "cafe",
    name: "Restaurants & cafés",
    cardDescription:
      "Show ambience, seating options and private dining areas so diners know what to expect — from a quick coffee to a celebration dinner.",
    cardCta: "Explore restaurant tours",
    image: cafeCorner,
    imageAlt: "Café corner with a small table for two, framed botanical prints and a staircase",
    metaTitle: "360° Virtual Tours for Restaurants & Cafés",
    metaDescription:
      "Show your restaurant or café's ambience, seating and private dining through a 360° virtual tour on Google Maps and your website.",
    headline: "Let diners feel the ambience before they reserve",
    intro:
      "Diners choose a restaurant for the food and the atmosphere. Menus and plated photos show the first; a 360° tour shows the second. SpotVibe captures your dining room, terraces, private areas and entrance so people know whether you're right for a date night, a family lunch or a group celebration.",
    customerQuestions: [
      "Is it suitable for a date, a family meal or a large group?",
      "Is there outdoor or rooftop seating?",
      "Is there a private dining room for celebrations?",
      "How easy is it to find the entrance?",
    ],
    whatToCapture: [
      "Street-level entrance and signage",
      "Main dining room and bar",
      "Outdoor, terrace or rooftop seating",
      "Private dining and event areas",
      "Open kitchen or signature features",
    ],
    useCases: [
      {
        title: "Google Maps discovery",
        body: "Many diners decide from Google Maps. 360° imagery published there helps them recognise your space.",
      },
      {
        title: "Group and party enquiries",
        body: "Share private dining scenes with people planning birthdays, office dinners and celebrations.",
      },
      {
        title: "Menu and story hotspots",
        body: "Add hotspots for your menu, chef's story or event packages inside the tour.",
      },
    ],
    recommendedServices: [
      { label: "Google Maps virtual tours", href: "/services/google-maps-virtual-tours" },
      { label: "360° virtual tours for websites", href: "/services/360-virtual-tours" },
    ],
    tips: [
      "Shoot before opening hours so tables are set and the room is empty.",
      "Use your service lighting, not cleaning lights, so the mood matches the evening experience.",
      "Set a few signature tables exactly as you would for guests.",
    ],
    faqs: [
      {
        question: "How long does a café or small restaurant shoot take?",
        answer:
          "Compact spaces can often be captured in a single short session. We confirm timing once we know the number of areas.",
      },
      {
        question: "Can the tour link to my menu or reservations?",
        answer:
          "In a website tour, yes — hotspots can link to your menu, reservation page or WhatsApp. Google Maps imagery can't include links.",
      },
    ],
  },
  {
    slug: "wedding-venues",
    icon: "venue",
    name: "Wedding & event venues",
    cardDescription:
      "Help couples and planners explore halls, lawns, mandap areas and entrances, and picture layouts for every function.",
    cardCta: "Explore venue tours",
    image: banquetBalcony,
    imageAlt: "Ornate banquet hall with columns, gilded details, a balcony and parquet flooring",
    metaTitle: "Virtual Tours for Wedding Venues & Banquet Halls",
    metaDescription:
      "360° virtual tours for wedding venues, banquet halls, lawns and event spaces. Help families and planners explore layouts and capacities remotely.",
    headline: "Help couples and planners explore every function space",
    intro:
      "Wedding decisions involve families, planners and guests who are often in different cities. A virtual tour lets everyone explore the banquet hall, lawns, mandap area, bridal rooms, parking and entrance without arranging multiple site visits. SpotVibe captures venues so people can understand layouts and picture each function before they commit.",
    customerQuestions: [
      "Will the hall accommodate our guest list comfortably?",
      "Where would the stage, mandap, dining and dance floor go?",
      "What do the lawns and outdoor areas look like?",
      "Are there bridal rooms, green rooms and enough parking?",
    ],
    whatToCapture: [
      "Approach, entrance and parking",
      "Banquet halls, empty and dressed if possible",
      "Lawns, poolside and outdoor function areas",
      "Mandap, stage and dining areas",
      "Bridal and green rooms",
      "Accommodation, if available on site",
    ],
    useCases: [
      {
        title: "Remote family decisions",
        body: "Share a single link with relatives and planners in other cities and abroad.",
      },
      {
        title: "Capacity and layout hotspots",
        body: "Add hotspots with seating capacities, dimensions or layout options for each space.",
      },
      {
        title: "Fewer wasted site visits",
        body: "Shortlisted families arrive already familiar with the venue, so visits focus on details.",
      },
    ],
    recommendedServices: [
      { label: "360° virtual tours for websites", href: "/services/360-virtual-tours" },
      { label: "3D tours & floor-plan experiences", href: "/services/3d-virtual-tours" },
      { label: "Google Maps virtual tours", href: "/services/google-maps-virtual-tours" },
    ],
    tips: [
      "If possible, capture key spaces both empty and dressed for an event.",
      "Plan shoots around bookings so halls are clean and accessible.",
      "Have capacity figures and dimensions ready for hotspot panels.",
    ],
    faqs: [
      {
        question: "Can you capture the venue during an event?",
        answer:
          "Usually we capture when the venue is empty for privacy and clarity. Capturing a dressed setup is possible with the client's consent and when guests are not present.",
      },
      {
        question: "Can couples see floor plans?",
        answer:
          "Floor-plan style experiences are possible with some 3D capture approaches, scoped on request.",
      },
    ],
  },
  {
    slug: "real-estate",
    icon: "property",
    name: "Real estate & property",
    cardDescription:
      "Give buyers and tenants a clear sense of layout, light and flow — including NRI buyers and investors who can't visit easily.",
    cardCta: "Explore property tours",
    image: loft,
    imageAlt: "Sunlit heritage room with a green wall, leather armchair, writing desk and tall windows",
    metaTitle: "Real Estate Virtual Tours for Agents & Developers",
    metaDescription:
      "360° and 3D virtual tours for property listings, show flats and commercial spaces. Help buyers, tenants and NRI investors understand layouts remotely.",
    headline: "Help buyers understand a property before the site visit",
    intro:
      "Listing photos rarely show how rooms connect or how much light a home gets. A virtual tour lets buyers and tenants walk through a property at their own pace, which is especially useful for out-of-town and NRI buyers. SpotVibe works with agents, owners and developers on resale homes, rentals, show flats and commercial spaces.",
    customerQuestions: [
      "How do the rooms connect, and how big do they feel?",
      "Which direction does the balcony face, and what's the view?",
      "What condition are the kitchen and bathrooms in?",
      "What do the amenities and common areas look like?",
    ],
    whatToCapture: [
      "Entrance, living and dining areas",
      "Bedrooms, kitchen and bathrooms",
      "Balconies, terraces and views",
      "Common areas, amenities and parking",
      "Sample flats and sales galleries for projects",
    ],
    useCases: [
      {
        title: "Remote and NRI buyers",
        body: "Share a tour link so buyers abroad or in other cities can shortlist with confidence.",
      },
      {
        title: "Show flats and launches",
        body: "Keep a show flat available online long after the physical setup changes.",
      },
      {
        title: "Better-qualified site visits",
        body: "Buyers who have toured online arrive with clearer questions.",
      },
    ],
    recommendedServices: [
      { label: "3D tours & digital twins", href: "/services/3d-virtual-tours" },
      { label: "360° virtual tours for websites", href: "/services/360-virtual-tours" },
    ],
    tips: [
      "Declutter surfaces and remove personal items before the shoot.",
      "Open curtains and switch on all lights for even exposure.",
      "Note the facing direction and key dimensions for hotspot panels.",
    ],
    faqs: [
      {
        question: "Do you provide measurements?",
        answer:
          "Some 3D capture approaches show approximate measurements. They are for visualisation only and are not a substitute for a survey or approved drawings.",
      },
      {
        question: "Can tours be added to property portals?",
        answer:
          "Many portals accept a tour link or embed. Support varies by portal, so we check the requirements for the platforms you use.",
      },
    ],
  },
  {
    slug: "retail-showrooms",
    icon: "retail",
    name: "Retail & showrooms",
    cardDescription:
      "Let shoppers browse your floor, displays and product zones online, and recognise your store when they arrive.",
    cardCta: "Explore retail tours",
    image: waterfront,
    imageAlt: "Modern glass-fronted commercial building beside a river, viewed from a paved plaza",
    metaTitle: "Virtual Tours for Retail Stores & Showrooms",
    metaDescription:
      "360° virtual tours for showrooms, retail stores and commercial spaces. Let customers browse displays and product zones before they visit.",
    headline: "Open your showroom to customers who haven't visited yet",
    intro:
      "Furniture, automobile, jewellery, lighting and lifestyle showrooms sell experiences that are hard to convey in product photos. A 360° tour lets customers browse your floor, see displays in context and recognise your store when they arrive. Hotspots can point to product categories, catalogues or a WhatsApp enquiry.",
    customerQuestions: [
      "How large is the range on display?",
      "Which products are on the floor to see in person?",
      "Is the store easy to find, with parking?",
      "Is there a private consultation or trial area?",
    ],
    whatToCapture: [
      "Storefront and entrance",
      "Main floor and product zones",
      "Feature displays and experience areas",
      "Consultation, trial or demo areas",
    ],
    useCases: [
      {
        title: "Product-zone hotspots",
        body: "Link areas of the floor to catalogues, price lists or enquiry options.",
      },
      {
        title: "Multi-location consistency",
        body: "Capture each branch in a consistent style for a single, comparable experience.",
      },
      {
        title: "Launch and seasonal displays",
        body: "Keep a record of special displays after they change.",
      },
    ],
    recommendedServices: [
      { label: "360° virtual tours for websites", href: "/services/360-virtual-tours" },
      { label: "Google Maps virtual tours", href: "/services/google-maps-virtual-tours" },
    ],
    tips: [
      "Restock and face up shelves before the shoot.",
      "Capture before opening so the floor is clear of customers.",
      "Decide which product categories deserve hotspots.",
    ],
    faqs: [
      {
        question: "Can you capture multiple branches?",
        answer:
          "Yes. Multi-location projects are scheduled through our photographer network where coverage allows, with a consistent capture standard.",
      },
      {
        question: "Can tours link to my online store?",
        answer: "Yes, website tours can include hotspots linking to product or catalogue pages.",
      },
    ],
  },
  {
    slug: "education-institutions",
    icon: "education",
    name: "Education & institutions",
    cardDescription:
      "Give prospective students and parents a campus visit from anywhere — classrooms, labs, libraries, hostels and sports facilities.",
    cardCta: "Explore campus tours",
    image: eventStage,
    imageAlt: "Large empty hall with a stage, teal curtains and patterned flooring — illustrative auditorium",
    metaTitle: "Virtual Campus Tours for Schools & Colleges",
    metaDescription:
      "360° virtual campus tours for schools, colleges, coaching institutes and training centres. Show classrooms, labs, hostels and facilities to students and parents.",
    headline: "A campus visit for every applicant, wherever they live",
    intro:
      "Parents and students increasingly shortlist institutions online, often from other cities. A virtual campus tour shows classrooms, labs, libraries, hostels, sports grounds and transport areas so families can understand the environment before admissions visits. SpotVibe captures schools, colleges, coaching institutes and training centres with attention to privacy and safeguarding.",
    customerQuestions: [
      "What are the classrooms, labs and library like?",
      "What are the hostel rooms and mess facilities like?",
      "What sports and activity facilities are available?",
      "Is the campus safe and well maintained?",
    ],
    whatToCapture: [
      "Main gate, reception and administration",
      "Classrooms, labs and libraries",
      "Auditoriums and activity spaces",
      "Hostels, dining and common rooms",
      "Sports grounds and facilities",
    ],
    useCases: [
      {
        title: "Admissions season",
        body: "Share the tour with applicants and parents who can't travel for an open day.",
      },
      {
        title: "Facility hotspots",
        body: "Add descriptions of labs, equipment and programmes at the relevant locations.",
      },
      {
        title: "International and out-of-state applicants",
        body: "Give distant applicants a clear picture of campus life.",
      },
    ],
    recommendedServices: [
      { label: "360° virtual tours for websites", href: "/services/360-virtual-tours" },
      { label: "Google Maps virtual tours", href: "/services/google-maps-virtual-tours" },
    ],
    tips: [
      "Schedule shoots during holidays or outside class hours to protect student privacy.",
      "Coordinate access to labs, hostels and restricted areas in advance.",
      "Prepare short descriptions for each facility hotspot.",
    ],
    faqs: [
      {
        question: "How do you handle student privacy?",
        answer:
          "We capture when spaces are empty wherever possible and blur any identifiable people that remain in the final imagery.",
      },
      {
        question: "Can large campuses be captured in phases?",
        answer: "Yes. Large campuses can be captured in phases, starting with the facilities that matter most to applicants.",
      },
    ],
  },
  {
    slug: "gyms-fitness",
    icon: "gym",
    name: "Gyms & fitness studios",
    cardDescription:
      "Show your floor, machines, studios and changing rooms so new members know what they're signing up for before the trial visit.",
    cardCta: "Explore gym tours",
    image: gymFloor,
    imageAlt: "Gym floor with rows of dumbbells and training equipment by large windows",
    metaTitle: "360° Virtual Tours for Gyms & Fitness Studios",
    metaDescription:
      "360° Google Maps tours for gyms, CrossFit boxes, yoga and dance studios. Let people see your equipment, space and facilities before their first visit.",
    headline: "Let new members see the gym before the trial visit",
    intro:
      "Choosing a gym is a commitment. People want to know how big the floor is, which machines you have, whether it gets crowded and what the changing rooms are like — and most gyms only show a few close-up photos. A 360° view on Google Maps lets them walk your floor before they walk in. SpotVibe captures gyms, fitness studios, CrossFit boxes, yoga and dance studios, and martial arts academies.",
    customerQuestions: [
      "Is there enough equipment, and which brands and machines are there?",
      "How big is the space — will it feel crowded at peak hours?",
      "Are there separate areas for cardio, weights and functional training?",
      "What are the changing rooms, showers and lockers like?",
      "Is there a studio for classes such as yoga, Zumba or spinning?",
    ],
    whatToCapture: [
      "Entrance and reception",
      "Cardio zone",
      "Free weights and strength area",
      "Functional / CrossFit area",
      "Group class studios",
      "Changing rooms and lockers (empty, with permission)",
    ],
    useCases: [
      {
        title: "Fewer wasted trial visits",
        body: "People who already like what they saw online come in ready to join, not just to look around.",
      },
      {
        title: "Stand out on Google Maps",
        body: "When someone compares gyms nearby, a walk-through of your floor makes your listing easier to choose.",
      },
      {
        title: "Show off new equipment",
        body: "Just upgraded your machines or opened a new studio? A fresh 360° shows it to everyone searching.",
      },
    ],
    recommendedServices: [
      { label: "Google Maps virtual tours", href: "/services/google-maps-virtual-tours" },
      { label: "360° virtual tours for websites", href: "/services/360-virtual-tours" },
    ],
    tips: [
      "Shoot early morning or at a quiet hour, so the floor is empty and members' privacy is protected.",
      "Rack the weights, wipe down mirrors and switch on all lights and screens.",
      "Capture changing rooms only when empty and only if you're happy to show them.",
    ],
    faqs: [
      {
        question: "Will members appear in the photos?",
        answer:
          "We shoot when the gym is empty or quiet. Anyone still visible is blurred before anything is published.",
      },
      {
        question: "How long does a gym shoot take?",
        answer:
          "Most gyms take 30–60 minutes, depending on the number of floors and zones.",
      },
    ],
  },
  {
    slug: "hostels-coliving",
    icon: "hostel",
    name: "Hostels, PGs & co-living",
    cardDescription:
      "Help students and young professionals see the rooms, beds, kitchen and common areas before they visit or pay a deposit.",
    cardCta: "Explore hostel tours",
    image: hostelBunks,
    imageAlt: "Hostel dorm with wooden bunk beds and privacy curtains",
    metaTitle: "360° Virtual Tours for Hostels, PGs & Co-living",
    metaDescription:
      "360° Google Maps tours for backpacker hostels, PGs, student housing and co-living spaces. Show rooms, beds, common areas and facilities before booking.",
    headline: "Show the room before they book the bed",
    intro:
      "Hostel guests, students and young professionals often book from another city, and their biggest worry is whether the room will match the photos. A 360° view answers that: they can see the dorm or private room, the bathroom, the kitchen and the common areas exactly as they are. SpotVibe captures backpacker hostels, PGs, student housing and co-living spaces.",
    customerQuestions: [
      "How many beds are in the room, and how much space is there?",
      "Is there storage, a locker, a desk or a window?",
      "What do the bathrooms and kitchen look like?",
      "Is there a common room, rooftop or work area?",
      "Does it feel safe and clean?",
    ],
    whatToCapture: [
      "Entrance, reception and security",
      "Each room type (dorm, private, single, double sharing)",
      "Bathrooms",
      "Kitchen and dining area",
      "Common room, terrace or rooftop",
      "Laundry and work or study areas",
    ],
    useCases: [
      {
        title: "Out-of-town bookings",
        body: "Students and travellers can choose a room from another city without guessing.",
      },
      {
        title: "Parents' peace of mind",
        body: "Families can see where their child will live before paying a deposit.",
      },
      {
        title: "Fewer complaints on arrival",
        body: "Guests who saw the real room arrive with the right expectations.",
      },
    ],
    recommendedServices: [
      { label: "Google Maps virtual tours", href: "/services/google-maps-virtual-tours" },
      { label: "360° virtual tours for websites", href: "/services/360-virtual-tours" },
    ],
    tips: [
      "Prepare one room of each type with fresh bedding and personal belongings removed.",
      "Open curtains and switch on all lights so rooms look as bright as they really are.",
      "Choose a time when common areas are empty to protect residents' privacy.",
    ],
    faqs: [
      {
        question: "Do residents need to move out for the shoot?",
        answer:
          "No. We only capture the rooms you choose, with the occupants' agreement, and common areas when they're quiet.",
      },
      {
        question: "Can you capture several branches?",
        answer: "Yes. Each property gets its own 360° view on its own Google Maps listing.",
      },
    ],
  },
  {
    slug: "salons-spas",
    icon: "salon",
    name: "Salons, spas & clinics",
    cardDescription:
      "Let clients see a clean, calm, well-equipped space before they book — chairs, treatment rooms and the waiting area.",
    cardCta: "Explore salon tours",
    image: salonChairs,
    imageAlt: "Salon with styling chairs facing a long mirror",
    metaTitle: "360° Virtual Tours for Salons, Spas & Clinics",
    metaDescription:
      "360° Google Maps tours for hair and beauty salons, spas, nail studios and wellness clinics. Show your hygiene, ambience and facilities before clients book.",
    headline: "Show clients a space they'll trust",
    intro:
      "For salons, spas and clinics, trust comes from what clients see: clean stations, calm treatment rooms and a welcoming reception. A 360° view on Google Maps lets new clients check your space before they book. SpotVibe captures hair and beauty salons, spas, nail studios, barbershops and wellness or dental clinics.",
    customerQuestions: [
      "Is the place clean and hygienic?",
      "Is it calm and private, or busy and noisy?",
      "Are there private rooms for treatments?",
      "Is there a comfortable waiting area?",
    ],
    whatToCapture: [
      "Entrance and reception",
      "Styling stations or chairs",
      "Treatment, massage or therapy rooms",
      "Waiting and relaxation area",
      "Washroom, if you'd like to show it",
    ],
    useCases: [
      {
        title: "Win first-time clients",
        body: "A visible, clean space makes people more comfortable booking with someone new.",
      },
      {
        title: "Show premium interiors",
        body: "If you've invested in your décor, a 360° shows it better than any single photo.",
      },
      {
        title: "Help people find you",
        body: "Clients can recognise your entrance and storefront before they arrive.",
      },
    ],
    recommendedServices: [
      { label: "Google Maps virtual tours", href: "/services/google-maps-virtual-tours" },
      { label: "360° virtual tours for websites", href: "/services/360-virtual-tours" },
    ],
    tips: [
      "Shoot before opening, with stations tidy and products neatly arranged.",
      "Use your normal ambient lighting so the mood comes through.",
      "Never capture clients during treatments; we shoot only empty rooms.",
    ],
    faqs: [
      {
        question: "Can you avoid showing private treatment rooms?",
        answer: "Yes. You choose which rooms appear; we only capture those.",
      },
      {
        question: "Is this suitable for clinics?",
        answer:
          "Yes, for reception, waiting and consultation areas. We never capture patients or medical records.",
      },
    ],
  },
  {
    slug: "coworking-spaces",
    icon: "coworking",
    name: "Coworking & offices",
    cardDescription:
      "Let freelancers and teams compare desks, cabins, meeting rooms and the café before they book a visit.",
    cardCta: "Explore coworking tours",
    image: coworkingHall,
    imageAlt: "Open coworking hall with shared desks and string lights",
    metaTitle: "360° Virtual Tours for Coworking Spaces & Offices",
    metaDescription:
      "360° Google Maps tours for coworking spaces, business centres and offices for rent. Show hot desks, private cabins, meeting rooms and amenities.",
    headline: "Let teams choose their desk from their phone",
    intro:
      "People choosing a coworking space compare many options quickly. They want to see the desks, the private cabins, the meeting rooms, the café and how busy it feels. A 360° view on Google Maps gives them that walk-through without a site visit. SpotVibe captures coworking spaces, business centres, serviced offices and office spaces for rent.",
    customerQuestions: [
      "What are the hot desks and dedicated desks like?",
      "How big are the private cabins for a team?",
      "Is there a meeting room or phone booth?",
      "Is there a pantry or café, and natural light?",
    ],
    whatToCapture: [
      "Entrance and reception",
      "Open seating and hot desks",
      "Private cabins in each size",
      "Meeting and conference rooms",
      "Pantry, café and breakout areas",
    ],
    useCases: [
      {
        title: "Faster decisions",
        body: "Teams can shortlist your space without arranging a visit for everyone.",
      },
      {
        title: "Fill empty cabins",
        body: "Show each cabin size so the right team finds the right space.",
      },
      {
        title: "Share with clients",
        body: "Send the 360° link to companies and freelancers who ask for photos.",
      },
    ],
    recommendedServices: [
      { label: "Google Maps virtual tours", href: "/services/google-maps-virtual-tours" },
      { label: "360° virtual tours for websites", href: "/services/360-virtual-tours" },
      { label: "3D tours & floor plans", href: "/services/3d-virtual-tours" },
    ],
    tips: [
      "Shoot after hours or on a weekend, so desks are empty and members' screens aren't visible.",
      "Clear whiteboards and hide anything confidential.",
      "Switch on all lights and open blinds to show the natural light.",
    ],
    faqs: [
      {
        question: "Will members' screens or documents be visible?",
        answer:
          "We shoot when the space is empty and blur anything sensitive that remains visible.",
      },
      {
        question: "Can you capture several floors or centres?",
        answer: "Yes. Larger spaces simply need more capture points; we'll quote accordingly.",
      },
    ],
  },
];

export function getIndustry(slug: string) {
  return industries.find((i) => i.slug === slug);
}
