export const market = {
  question: "Will Bitcoin reach $100,000 by end of 2024?",
  category: "Crypto",
  image: "https://via.placeholder.com/80",
  description:
    "This market will resolve to 'Yes' if Bitcoin (BTC) reaches or exceeds $100,000 USD at any point before December 31, 2024, 11:59 PM ET, as reported by CoinMarketCap.",
  volume: "$2.5M",
  participants: "12.4K",
  ends: "Dec 31, 2024",
  liquidity: "$450K",
  creator: "0x1234...5678",
  created: "Jan 15, 2024",
};

export const outcomes = [
  {
    id: "yes",
    label: "Yes",
    probability: 67,
    trend: "up",
    change: "+2.3%",
    color: "emerald",
    shares: "125.4K",
    avgPrice: "$0.67",
  },
  {
    id: "no",
    label: "No",
    probability: 33,
    trend: "down",
    change: "-2.3%",
    color: "rose",
    shares: "98.2K",
    avgPrice: "$0.33",
  },
];

export const chartData = [
  { date: "Jan", yes: 45, no: 55 },
  { date: "Feb", yes: 48, no: 52 },
  { date: "Mar", yes: 52, no: 48 },
  { date: "Apr", yes: 55, no: 45 },
  { date: "May", yes: 58, no: 42 },
  { date: "Jun", yes: 62, no: 38 },
  { date: "Jul", yes: 65, no: 35 },
  { date: "Aug", yes: 67, no: 33 },
];

// Order book data
export const orderBook = {
  bids: [
    { price: 0.67, shares: 1500, total: 1005 },
    { price: 0.66, shares: 2300, total: 1518 },
    { price: 0.65, shares: 3100, total: 2015 },
    { price: 0.64, shares: 1800, total: 1152 },
    { price: 0.63, shares: 2500, total: 1575 },
  ],
  asks: [
    { price: 0.68, shares: 1200, total: 816 },
    { price: 0.69, shares: 1800, total: 1242 },
    { price: 0.7, shares: 2200, total: 1540 },
    { price: 0.71, shares: 1500, total: 1065 },
    { price: 0.72, shares: 1900, total: 1368 },
  ],
};
