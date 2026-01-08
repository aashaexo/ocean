export type AppCard = {
  id: string;
  logo: string;
  name: string;
  description: string;
  category: string;
  builder: string;
  likes: number;
  users: number;
  token: {
    symbol: string;
    mcap: number;
    mcapChange: number;
    volume: number;
  };
  socials: {
    ocean?: string;
    twitter?: string;
    website?: string;
  };
  badges?: string[];
};

export const mockApps: AppCard[] = [
  {
    id: "1",
    logo: "/logos/taskflow.png",
    name: "taskflow",
    description: "automate your daily workflows with ai-powered task management",
    category: "utility",
    builder: "0x1234...5678",
    likes: 234,
    users: 12400,
    token: {
      symbol: "TASK",
      mcap: 67200,
      mcapChange: 24.5,
      volume: 12400
    },
    socials: {
      twitter: "https://twitter.com/taskflow",
      website: "https://taskflow.app"
    },
    badges: ["NEW"]
  },
  {
    id: "2", 
    logo: "/logos/pixelquest.png",
    name: "pixelquest",
    description: "play2earn retro rpg game built entirely with ai",
    category: "gaming",
    builder: "gamer.eth",
    likes: 567,
    users: 45200,
    token: {
      symbol: "PIXEL",
      mcap: 234000,
      mcapChange: -8.2,
      volume: 89200
    },
    socials: {
      twitter: "https://twitter.com/pixelquest",
      website: "https://pixelquest.game"
    },
    badges: ["FEATURED"]
  },
  {
    id: "3",
    logo: "/logos/codebuddy.png", 
    name: "codebuddy",
    description: "ai pair programmer that actually understands your codebase",
    category: "ai",
    builder: "dev.sol",
    likes: 89,
    users: 5600,
    token: {
      symbol: "CODE",
      mcap: 45100,
      mcapChange: 156.3,
      volume: 34500
    },
    socials: {
      twitter: "https://twitter.com/codebuddy"
    },
    badges: ["IPO"]
  },
  {
    id: "4",
    logo: "/logos/chatspace.png",
    name: "chatspace", 
    description: "decentralized group chat with token-gated communities",
    category: "social",
    builder: "social.eth",
    likes: 432,
    users: 28900,
    token: {
      symbol: "CHAT",
      mcap: 156000,
      mcapChange: 12.1,
      volume: 67800
    },
    socials: {
      twitter: "https://twitter.com/chatspace",
      website: "https://chatspace.io"
    },
    badges: []
  },
  {
    id: "5",
    logo: "/logos/yieldmax.png",
    name: "yieldmax",
    description: "automated yield farming across 50+ defi protocols",
    category: "defi",
    builder: "defi.eth",
    likes: 678,
    users: 8900,
    token: {
      symbol: "YIELD",
      mcap: 890000,
      mcapChange: -3.4,
      volume: 234500
    },
    socials: {
      website: "https://yieldmax.fi"
    },
    badges: ["FEATURED"]
  },
  {
    id: "6",
    logo: "/logos/artgen.png",
    name: "artgen",
    description: "generate and mint ai art directly to your wallet",
    category: "nft",
    builder: "0xart...1234",
    likes: 321,
    users: 15600,
    token: {
      symbol: "ART",
      mcap: 78000,
      mcapChange: 45.6,
      volume: 23400
    },
    socials: {
      twitter: "https://twitter.com/artgen"
    },
    badges: ["NEW"]
  }
];

export const categories = [
  { id: "all", label: "all", icon: "🔥" },
  { id: "gaming", label: "gaming", icon: "🎮" },
  { id: "ai", label: "ai", icon: "🤖" },
  { id: "utility", label: "utility", icon: "🔧" },
  { id: "social", label: "social", icon: "💬" },
  { id: "defi", label: "defi", icon: "💰" },
  { id: "nft", label: "nft", icon: "🎨" },
  { id: "other", label: "other", icon: "🎯" }
];

export const sortOptions = [
  { id: "hot", label: "what's hot" },
  { id: "newest", label: "newest" },
  { id: "treasury", label: "top treasury" },
  { id: "holders", label: "most holders" },
  { id: "volume", label: "most volume" }
];
