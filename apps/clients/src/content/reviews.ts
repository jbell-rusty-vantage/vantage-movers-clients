import type { Review } from "@/types";

export const reviewsIntro = {
  eyebrow: "REAL CUSTOMERS. REAL EXPERIENCES.",
  title: "Trusted to Move What Matters.",
};

export const reviews: Review[] = [
  {
    // Published BBB testimonial and star rating from https://vantagemoves.com/top10#reviews
    name: "Benz B",
    detail: "Jun 2026",
    text: "Amazing team! Amazing job well done! Quick and seamless! Thank you! We will for sure hire you all again!",
    rating: 5,
    bbbReview: true,
  },
  {
    name: "Marcus T.",
    detail: "Austin → Denver",
    rating: 5,
    text: "I had a great experience. I paid close attention to the contract and there were no surprises. All parties were professional, communicative, and I was able to schedule exactly when I needed.",
  },
  {
    name: "Priya N.",
    detail: "Seattle → Boston",
    rating: 5,
    text: "The staff were friendly, responsive, and efficient. They helped make a complicated long-distance move feel much more manageable.",
  },
  {
    name: "Devon & Alyssa",
    detail: "Tampa → Nashville",
    rating: 5,
    text: "From the first person I spoke to through customer service follow-up, Vantage kept communication clear from the first call to delivery day.",
  },
  {
    name: "Renee K.",
    detail: "Chicago → Phoenix",
    rating: 5,
    text: "They helped coordinate a packed schedule across two time zones and kept me informed as the move details came together. Genuinely impressed.",
  },
  {
    name: "Hassan M.",
    detail: "Atlanta → Dallas",
    rating: 5,
    text: "Clear pricing up front and a specialist who actually picked up the phone every time I called. That kind of communication made a stressful move feel manageable.",
  },
  {
    name: "The Okafor Family",
    detail: "Newark → Charlotte",
    rating: 5,
    text: "Moving three kids and a house full of furniture sounded impossible. The crew was careful, fast, and kind. We'd absolutely use Vantage again.",
  },
  {
    name: "Lena V.",
    detail: "Portland → Salt Lake City",
    rating: 5,
    text: "From the first quote to delivery day, the process was clear and easy to follow. I appreciated having someone available when questions came up.",
  },
];
