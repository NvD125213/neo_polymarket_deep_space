export const markets = [
  {
    id: 1,
    category: "Politics",
    image: "/currency/bitcoin.jpg",
    question: "Will Trump win 2024?",
    volume: "$2.5M",
    participants: 12500,
    ends: "Nov 2024",
    // --- OPTIONS BỔ SUNG ---
    options: [
      {
        id: "yes",
        label: "Yes",
        probability: 67, // 67%
        change: "+0.5%",
        trend: "up",
        color: "emerald",
      },
      {
        id: "no",
        label: "No",
        probability: 33, // 33%
        change: "-0.5%",
        trend: "down",
        color: "rose",
      },
    ],
  },
  {
    id: 2,
    category: "Crypto",
    question: "Will Bitcoin reach $100k in 2024?",
    volume: "$1.8M",
    ends: "Dec 2024",
    participants: 9800,
    // --- OPTIONS BỔ SUNG ---
    options: [
      {
        id: "yes",
        label: "Yes",
        probability: 55,
        change: "+1.2%",
        trend: "up",
        color: "emerald",
      },
      {
        id: "no",
        label: "No",
        probability: 45,
        change: "-1.2%",
        trend: "down",
        color: "rose",
      },
    ],
  },
  {
    id: 3,
    category: "Sports",
    question: "Will Argentina win Copa America?",
    volume: "$900K",
    ends: "Jul 2024",
    participants: 4500,
    // --- OPTIONS BỔ SUNG ---
    options: [
      {
        id: "yes",
        label: "Yes",
        probability: 80,
        change: "+0.1%",
        trend: "up",
        color: "emerald",
      },
      {
        id: "no",
        label: "No",
        probability: 20,
        change: "-0.1%",
        trend: "down",
        color: "rose",
      },
    ],
  },
  {
    id: 4,
    category: "Business",
    question: "Will Tesla stock hit $300?",
    volume: "$1.2M",
    participants: 6100,
    ends: "Aug 2024",
    // --- OPTIONS BỔ SUNG ---
    options: [
      {
        id: "yes",
        label: "Yes",
        probability: 40,
        change: "-0.8%",
        trend: "down",
        color: "rose",
      },
      {
        id: "no",
        label: "No",
        probability: 60,
        change: "+0.8%",
        trend: "up",
        color: "emerald",
      },
    ],
  },
  {
    id: 5,
    category: "Politics",
    question: "Will Biden drop out?",
    volume: "$3.1M",
    ends: "Sep 2024",
    participants: 12500,
    // --- OPTIONS BỔ SUNG ---
    options: [
      {
        id: "yes",
        label: "Yes",
        probability: 30,
        change: "+2.0%",
        trend: "up",
        color: "emerald",
      },
      {
        id: "no",
        label: "No",
        probability: 70,
        change: "-2.0%",
        trend: "down",
        color: "rose",
      },
    ],
  },
  {
    id: 6,
    category: "Crypto",
    question: "Will Ethereum reach $5k?",
    volume: "$1.5M",
    participants: 7200,
    ends: "Oct 2024",
    // --- OPTIONS BỔ SUNG ---
    options: [
      {
        id: "yes",
        label: "Yes",
        probability: 75,
        change: "+0.3%",
        trend: "up",
        color: "emerald",
      },
      {
        id: "no",
        label: "No",
        probability: 25,
        change: "-0.3%",
        trend: "down",
        color: "rose",
      },
    ],
  },
];
