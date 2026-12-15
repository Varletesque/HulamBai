const CAMPUSES = [
  "University of Mindanao Tagum Campus - Mabini Campus",
  "University of Mindanao Tagum Campus - Visayan Campus"
];

const CATEGORIES = [
  "All Categories",
  "Calculators & Tech",
  "PE & NSTP Uniforms",
  "Lab & Engineering Gear",
  "Textbooks & Reviewers"
];

const INITIAL_LISTINGS = [
  {
    id: "hb-101",
    title: "Casio fx-991EX Classwiz Scientific Calculator",
    category: "Calculators & Tech",
    type: "borrow",
    price: 0,
    depositOrNote: "₱150 refundable deposit • Borrow up to 7 days",
    campus: CAMPUSES[0],
    meetupSpot: "Mabini Campus Main Lobby / Library Entrance",
    condition: "Like New",
    owner: "Maya Santos",
    ownerId: "2024-01842",
    verified: true,
    description: "Solar & battery powered scientific calculator with fresh battery."
  },
  {
    id: "hb-102",
    title: "PATHFit 2 PE Uniform Set (Medium)",
    category: "PE & NSTP Uniforms",
    type: "buy",
    price: 380,
    depositOrNote: "Fixed student price • Ready for campus meetup",
    campus: CAMPUSES[1],
    meetupSpot: "Visayan Campus Covered Court / Student Lounge",
    condition: "Gently Used",
    owner: "Carlo Mendoza",
    ownerId: "2023-01109",
    verified: true,
    description: "Clean one-semester PE set including shirt and jogging pants."
  }
];

const state = {
  listings: [...INITIAL_LISTINGS],
  typeFilter: "all",
  categoryFilter: "All Categories",
  searchQuery: "",
  selectedListingId: null,
  uploadedImageDataUrl: "",
  user: null
};