export interface ReviewData {
  content: string;
  author: string;
  institute: string;
  rating: number;
  image: string;
  className?: string;
}

export interface ReviewRow {
  direction: "normal" | "reverse";
  speed: number;
  reviews: ReviewData[];
}

export const reviewRows: ReviewRow[] = [
  {
    direction: "normal",
    speed: 80,
    reviews: [
      {
        content:
          "I'm extremely satisfied with the supportive staff and excellent facilities at Delight Boys Hostel. The peaceful environment is perfect for studying.",
        author: "Muhammad Ahmad",
        institute: "COMSATS University Islamabad",
        rating: 5,
        image: "https://randomuser.me/api/portraits/men/32.jpg",
        className: "bg-delight-lavender/5",
      },
      {
        content:
          "Safe and comfortable accommodation with 24/7 security. It truly feels like my second home while studying in Islamabad.",
        author: "Ali Hassan",
        institute: "Shifa College of Medicine",
        rating: 5,
        image: "https://randomuser.me/api/portraits/men/45.jpg",
        className: "bg-delight-peach/5",
      },
      {
        content:
          "The management is professional and always ready to help. I highly recommend Delight Boys Hostel to every student.",
        author: "Usman Khan",
        institute: "COMSATS University Islamabad",
        rating: 5,
        image: "https://randomuser.me/api/portraits/men/52.jpg",
        className: "bg-delight-softPink/5",
      },
    ],
  },
  {
    direction: "reverse",
    speed: 90,
    reviews: [
      {
        content:
          "The rooms are clean, the Wi-Fi is fast, and the environment is excellent for study.",
        author: "Hamza Ali",
        institute: "The CSS Institute Islamabad",
        rating: 5,
        image: "https://randomuser.me/api/portraits/men/61.jpg",
        className: "bg-delight-lavender/5",
      },
      {
        content:
          "As a student from another city, I found this hostel comfortable, secure, and affordable. Highly recommended.",
        author: "Bilal Ahmed",
        institute: "Iqra University",
        rating: 5,
        image: "https://randomuser.me/api/portraits/men/71.jpg",
        className: "bg-delight-peach/5",
      },
    ],
  },
];