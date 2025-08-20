import electricBlue from "../assets/bikecolor/electric-blue.png";
import forestGreen from "../assets/bikecolor/forest-green.png";
import sunsetOrange from "../assets/bikecolor/sunset-orange.png";
import midnightBlack from "../assets/bikecolor/midnight-black.png";

import {
  benefitIcon1,
  benefitIcon2,
  benefitIcon3,
  benefitIcon4,
  benefitImage2,
  chromecast,
  file02,
  framer,
  homeSmile,
  instagram,
  notification2,
  notification3,
  notification4,
  notion,
  photoshop,
  plusSquare,
  protopie,
  raindrop,
  recording01,
  recording03,
  roadmap1,
  roadmap2,
  roadmap3,
  roadmap4,
  searchMd,
  slack,
  sliders04,
  yourlogo,
  service1,
  service2,
  service3,
  service144, youtube
} from "../assets";

export const navigation = [
  {
    id: "0",
    title: "Features",
    url: "#features",
  },
  {
    id: "1",
    title: "Pricing",
    url: "#pricing",
  },
  {
    id: "2",
    title: "Colors",
    url: "#colors",
  },
  {
    id: "3",
    title: "Specifications",
    url: "#specs",
  },
  {
    id: "4",
    title: "Contact",
    url: "#contact",
    onlyMobile: true,
  },
  {
    id: "5",
    title: "Book Test Ride",
    url: "#test-ride",
    onlyMobile: true,
  },
];

export const heroIcons = [homeSmile, file02, searchMd, plusSquare];

export const notificationImages = [notification4, notification3, notification2];

export const companyLogos = [yourlogo, yourlogo, yourlogo, yourlogo, yourlogo];

export const govvServices = [
  "36V Li-ion Battery",
  "35-40km Range",
  "25km/hr Speed",
];

export const govvServicesIcons = [
  recording03,
  recording01,
  
  chromecast,
  sliders04,
];

export const roadmap = [
  {
    id: "0",
    title: "Voice recognition",
    text: "Enable the chatbot to understand and respond to voice commands, making it easier for users to interact with the app hands-free.",
    date: "May 2023",
    status: "done",
    imageUrl: roadmap1,
    colorful: true,
  },
  {
    id: "1",
    title: "Gamification",
    text: "Add game-like elements, such as badges or leaderboards, to incentivize users to engage with the chatbot more frequently.",
    date: "May 2023",
    status: "progress",
    imageUrl: roadmap2,
  },
  {
    id: "2",
    title: "Chatbot customization",
    text: "Allow users to customize the chatbot's appearance and behavior, making it more engaging and fun to interact with.",
    date: "May 2023",
    status: "done",
    imageUrl: roadmap3,
  },
  {
    id: "3",
    title: "Integration with APIs",
    text: "Allow the chatbot to access external data sources, such as weather APIs or news APIs, to provide more relevant recommendations.",
    date: "May 2023",
    status: "progress",
    imageUrl: roadmap4,
  },
];

export const collabText =
  "Engineered to address India's acute urban transport challenges at scale. Our rugged, zero-emission vehicles and unified smart-mobility platform deliver seamless, cost-effective travel while driving down carbon footprints.";

export const collabContent = [
  {
    id: "0",
    title: "Last Mile Connectivity",
    text: collabText,
  },
  {
    id: "1",
    title: "Zero Emissions",
  },
  {
    id: "2",
    title: "Smart Fleet Management",
  },
];



export const pricing = [
  {
    id: "0",
    title: "Campus Rider",
    description: "Perfect for campus mobility and urban commuting",
    price: "25,999",
    currency: "₹",
    features: [
      "36V Li-ion Battery with 35-40km range",
      "25km/hr speed with pedal assist",
      "Steel step-through frame with front suspension",
      "4 stunning color options",
      "LED lighting with horn",
      "1 year warranty",
    ],
  },
  {
    id: "1",
    title: "Business Solutions",
    description: "Fleet management for institutions and corporates",
    price: "Contact",
    currency: "",
    features: [
      "Bulk pricing for fleet orders",
      "Comprehensive fleet management software",
      "Charging hub infrastructure setup",
      "Real-time tracking and analytics",
      
      "Maintenance contracts",
      "Training and deployment support",
    ],
  },
];

export const campusRiderColors = [
  {
    id: "0",
    name: "Electric Blue",
    hex: "#0066CC",
    description: "Bold and modern blue for the tech-savvy rider",
    image: electricBlue,
  },
  {
    id: "1",
    name: "Forest Green",
    hex: "#2E8B57",
    description: "Eco-friendly green reflecting sustainability",
    image: forestGreen,
  },
  {
    id: "2",
    name: "Sunset Orange",
    hex: "#FF6B35",
    description: "Vibrant orange for the adventurous spirit",
    image: sunsetOrange,
  },
  {
    id: "3",
    name: "Midnight Black",
    hex: "#1A1A1A",
    description: "Classic black for timeless elegance",
    image: midnightBlack,
  },
];

export const campusRiderSpecs = [
  {
    category: "Battery & Power",
    specs: [
      "BATTERY: 36V, 9Ah, Li-ion, In-built battery",
      "RANGE: 35-40kms (with pedal assist)",
      "CHARGER: 2 amp, 42V max",
      "CHARGING TIME: 5 hours",
    ],
  },
  {
    category: "Motor & Control",
    specs: [
      "MOTOR: 36V, 250W, BLDC Hub Motor",
      "CONTROLLER: BLDC Motor speed controller, 36V/250W",
      "THROTTLE: Twist type, Battery indicator with Ignition Key",
      "PAS: Dust proof single level pedal assist sensor",
    ],
  },
  {
    category: "Performance & Safety",
    specs: [
      "SPEED: 25km/hr",
      "BRAKES: 3F ebrake levers, Dual disc brakes",
      "LIGHT & HORN: LED light with in-built horn",
      "LIGHT & HORN SWITCH: Push button switch",
    ],
  },
  {
    category: "Frame & Wheels",
    specs: [
      "FRAME: Steel - Step Through",
      "WHEELS: 27.5*2.25 or 2.40 inches Nylon Tyres",
      "RIM: Double Wall Rim",
      "SUSPENSION: Front Suspension",
    ],
  },
];

export const benefits = [
  {
    id: "0",
    title: "Quality & Accessibility",
    text: "Rigorous QA and high-grade components ensure every ride is safe and durable. Cost-efficient design makes electric mobility truly accessible.",
    backgroundUrl: "./src/assets/benefits/card-1.svg",
    iconUrl: benefitIcon1,
    imageUrl: benefitImage2,
  },
  {
    id: "1",
    title: "Innovative Design",
    text: "Modular frame and long-lasting rechargeable battery system deliver unmatched adaptability and ease of use with sleek ergonomics.",
    backgroundUrl: "./src/assets/benefits/card-2.svg",
    iconUrl: benefitIcon2,
    imageUrl: benefitImage2,
    light: true,
  },
  {
    id: "2",
    title: "Environmental Protection",
    text: "Zero-emission rides and recyclable materials. Reducing urban pollution and promoting sustainable manufacturing for cleaner commutes.",
    backgroundUrl: "./src/assets/benefits/card-3.svg",
    iconUrl: benefitIcon3,
    imageUrl: benefitImage2,
  },
  {
    id: "3",
    title: "Smart Technology",
    text: "App-enabled ride tracking, integrated smart interface, and fleet management software for seamless campus mobility.",
    backgroundUrl: "./src/assets/benefits/card-4.svg",
    iconUrl: benefitIcon4,
    imageUrl: benefitImage2,
    light: true,
  },
  {
    id: "4",
    title: "Last Mile Connectivity",
    text: "Addressing India's acute urban transport challenges with comprehensive e-mobility ecosystem for universities and tech parks.",
    backgroundUrl: "./src/assets/benefits/card-5.svg",
    iconUrl: benefitIcon1,
    imageUrl: benefitImage2,
  },
  {
    id: "5",
    title: "Durability & Safety",
    text: "Steel step-through frame, dual disc brakes, LED lighting with horn, and dust-proof pedal assist sensor for reliable performance.",
    backgroundUrl: "./src/assets/benefits/card-6.svg",
    iconUrl: benefitIcon2,
    imageUrl: benefitImage2,
  },
];

export const socials = [
  
  {
    id: "2",
    title: "Instagram",
    iconUrl: instagram,
    url: "https://www.instagram.com/govv.cycles/?igsh=MXhuMnN1Yjh2ZWpsYQ%3D%3D&utm_source=qr#",
  },
  {
    id: "3",
    title: "Youtube",
    iconUrl: youtube,
    url: "https://www.youtube.com/@GOVVcycles",
  },
];
