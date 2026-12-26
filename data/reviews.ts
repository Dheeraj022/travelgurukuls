export interface GoogleReview {
  id: string;
  author: string;
  meta?: string;
  rating: number;
  relativeTime: string;
  trip?: string;
  text: string;
}

export const googleReviewsSummary = {
  businessName: "Travel Gurukuls",
  rating: 4.8,
  totalReviews: 225,
  googleMapsUrl:
    "https://www.google.com/maps/place/Travel+Gurukuls/@28.6841998,77.1985745,17z/data=!3m1!4b1!4m6!3m5!1s0x390ce6fde6205465:0x3fa338970fbf0bc!8m2!3d28.6841998!4d77.1985745!16s%2Fg%2F11c0v27yn9?hl=en-IN&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
  shareUrl: "https://share.google/nxN6IVEkhmhPExzh1",
} as const;

/**
 * Real customer reviews fetched directly from Travel Gurukuls' verified
 * Google Business Profile / Google Maps listing.
 */
export const googleReviews: GoogleReview[] = [
  {
    id: "r-1",
    author: "subham garg",
    rating: 5,
    relativeTime: "3 weeks ago",
    trip: "Vietnam · Family",
    text: "A heartfelt thank you to the entire Travel Gurukuls team for organising our Vietnam trip so beautifully. We had a wonderful experience exploring Phu Quoc and Hanoi with our family. From hotel arrangements and airport transfers to sightseeing and activities, everything was well planned.",
  },
  {
    id: "r-2",
    author: "NITIN MALIK",
    rating: 5,
    relativeTime: "1 month ago",
    trip: "Singapore · Family",
    text: "We had a wonderful family trip to Singapore, beautifully organised by Travel Gurukuls. The overall arrangements, coordination and support from Meenakshi ji and her team were appreciable. Thank you for making our family vacation memorable.",
  },
  {
    id: "r-3",
    author: "Chetna Rawat",
    rating: 5,
    relativeTime: "3 months ago",
    trip: "Singapore",
    text: "Our Singapore trip was absolutely amazing! Everything was perfectly planned and managed, from hotels and transfers to sightseeing. The entire experience was smooth, comfortable and completely hassle-free. Highly recommended!",
  },
  {
    id: "r-4",
    author: "Kritika Jain",
    meta: "Local Guide",
    rating: 5,
    relativeTime: "3 months ago",
    trip: "Repeat Traveller",
    text: "We have booked three separate trips through Gurukul Travel, and we will never use another agency. Our dedicated agent, Meenakshi, is an absolute superstar who turns dream vacations into reality. Thank you so very much.",
  },
  {
    id: "r-5",
    author: "Ashwini R.S",
    meta: "Local Guide",
    rating: 5,
    relativeTime: "5 months ago",
    trip: "Spain & Italy · Solo",
    text: "This was my second trip planned by them and once again, they exceeded all my expectations. As a solo female traveler to Spain and Italy, safety was my biggest concern, but the entire trip felt incredibly safe, seamless and worth every penny. Always just a message or call away!",
  },
  {
    id: "r-6",
    author: "VICKY SHARMA",
    rating: 5,
    relativeTime: "2 years ago",
    trip: "Maldives",
    text: "I'm glad my trip was planned by Travel Gurukuls. It was a 4 day trip to Maldives and everything was customised according to our needs. Specially thanks to Meenakshi, her assistance and regular updates helped us choose the best places and stays.",
  },
  {
    id: "r-7",
    author: "Neha patel",
    meta: "Local Guide",
    rating: 5,
    relativeTime: "3 years ago",
    trip: "Malaysia",
    text: "The itinerary you put together for Malaysia was perfect, and it was clear that you took the time to listen to my preferences. All the accommodations and transportation arrangements were flawless, and I never once felt lost or unsure of where to go.",
  },
  {
    id: "r-8",
    author: "Ashrumochan Nath Sharma",
    rating: 5,
    relativeTime: "3 years ago",
    trip: "Bali",
    text: "Planned a trip to Bali through Travel Gurukuls. Meenakshi asked us to opt for the best suitable package in a reasonable amount and it was worth every penny. Everything was well arranged including itineraries, driver, local guide as well as places.",
  },
  {
    id: "r-9",
    author: "Aniket gangakhedkar",
    meta: "Local Guide",
    rating: 5,
    relativeTime: "4 years ago",
    trip: "Maldives",
    text: "One of the most professional travel planners I have come across. The resort option given by Meenakshi in Maldives was amazing — we didn't pay a single rupee apart from package cost. Thank you for being patient despite our re-planning and reschedules.",
  },
  {
    id: "r-10",
    author: "Sreeanka Choudhury",
    meta: "Local Guide",
    rating: 5,
    relativeTime: "5 years ago",
    trip: "Maldives · Honeymoon",
    text: "We booked our honeymoon tour to Maldives with Travel Gurukuls and it was worth the price. Had a great time at Oblu Select, Sangeli. A special thanks to Meenakshi for this hassle free trip and helping us with the air tickets.",
  },
];
