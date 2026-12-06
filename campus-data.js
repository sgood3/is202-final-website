// UMBC Campus Navigator - Structured Campus Database
const UMBC_CENTER = [39.2554, -76.7111];

const CAMPUS_BUILDINGS = [
  {
    id: "ite",
    name: "Information Technology / Engineering (ITE)",
    shortName: "ITE",
    code: "ITE",
    coords: [39.2537, -76.7143],
    restricted: false,
    floors: 4,
    patioRoofAccess: "2nd Floor Outdoor Terrace & East Bridge Patio (Open 7:00 AM – 10:00 PM); Roof Access Restricted to Authorized Personnel",
    departments: [
      "Computer Science & Electrical Engineering (CSEE) – Suite 325",
      "Information Systems (IS) Department – Suite 404",
      "College of Engineering & IT Dean's Office – Suite 215"
    ],
    rooms: [
      "ITE 102 – Lecture Hall",
      "ITE 104 – Lecture Hall",
      "ITE 227 – Systems Analysis Lab",
      "ITE 231 – Networking Lab",
      "ITE 325 – CSEE Faculty Offices",
      "ITE 404 – IS Faculty Offices"
    ],
    keywords: ["ite", "information technology", "engineering", "ite 102", "ite 104", "ite 227", "ite 325", "ite 404", "is department", "csee"]
  },
  {
    id: "library",
    name: "Albin O. Kuhn Library & Gallery",
    shortName: "AOK Library",
    code: "LIB",
    coords: [39.2563, -76.7116],
    restricted: false,
    floors: 7,
    patioRoofAccess: "7th Floor Atrium Overlook & Ground Level South Plaza Patio (Open to Students & Visitors); Roof Mechanical Deck Closed",
    departments: [
      "Reference & Research Services – 1st Floor",
      "Special Collections & University Archives – 1st Floor",
      "Academic Success Center Tutoring – 1st Floor",
      "Graduate Study Commons – 7th Floor"
    ],
    rooms: [
      "LIB 101 – Main Circulation & Help Desk",
      "LIB 216 – Digital Media Lab",
      "LIB 354 – Quiet Study Reading Room",
      "LIB 701 – 7th Floor Quiet Atrium"
    ],
    keywords: ["library", "aok", "albin o kuhn", "lib 101", "lib 216", "lib 354", "lib 701", "tutoring", "study"]
  },
  {
    id: "commons",
    name: "The Commons",
    shortName: "The Commons",
    code: "COM",
    coords: [39.2549, -76.7109],
    restricted: false,
    floors: 3,
    patioRoofAccess: "Main Street Outdoor Dining Patio & 2nd Floor Terrace Balcony (Open 7:30 AM – 11:00 PM); Roof Access Closed",
    departments: [
      "Campus Life & Student Organizations – Suite 2B23",
      "UMBC Bookstore – 1st Floor",
      "Commonvision Print & Design – 1st Floor",
      "Game Room & Retriever Lounge – Ground Floor"
    ],
    rooms: [
      "COM 101 – Main Street Food Court",
      "COM 204 – Skylight Lounge",
      "COM 318 – Skylight Meeting Room",
      "COM 329 – Student Government Association (SGA)"
    ],
    keywords: ["commons", "the commons", "bookstore", "food court", "com 101", "com 204", "com 318", "sga"]
  },
  {
    id: "admin",
    name: "Administration Building",
    shortName: "Admin Building",
    code: "ADM",
    coords: [39.2531, -76.7133],
    restricted: false,
    floors: 10,
    patioRoofAccess: "Ground Entrance Plaza Only; 10th Floor Observation Balcony & Roof Access Restricted",
    departments: [
      "Office of the President – 10th Floor",
      "Office of Undergraduate Admissions – 1st Floor",
      "Registrar's Office & Financial Aid – 2nd Floor",
      "Student Business Services – 3rd Floor"
    ],
    rooms: [
      "ADM 101 – Admissions Welcome Center",
      "ADM 202 – Registrar Counter",
      "ADM 210 – Financial Aid Counseling",
      "ADM 305 – Billing & Cashier"
    ],
    keywords: ["admin", "administration", "admissions", "registrar", "financial aid", "adm 101", "adm 202", "adm 210"]
  },
  {
    id: "uc",
    name: "University Center (UC)",
    shortName: "University Center",
    code: "UC",
    coords: [39.2543, -76.7132],
    restricted: false,
    floors: 3,
    patioRoofAccess: "2nd Floor Brick Breezeway Patio (Open); Roof Access Closed",
    departments: [
      "Career Center – Suite 201",
      "True Grit's Dining Hall – 1st Floor",
      "Undergraduate Advising – Suite 115"
    ],
    rooms: [
      "UC 101 – Chick-fil-A & Dining Express",
      "UC 115 – Academic Advising Office",
      "UC 201 – Career Center Interview Suites",
      "UC 310 – Ballroom"
    ],
    keywords: ["uc", "university center", "career center", "chick-fil-a", "uc 101", "uc 201", "uc 310", "advising"]
  },
  {
    id: "biosci",
    name: "Biological Sciences Building (Under Maintenance)",
    shortName: "Biological Sciences",
    code: "BS",
    coords: [39.2547, -76.7122],
    restricted: true,
    maintenanceReason: "HVAC & laboratory wing renovation in progress. Interior floor plans and room directories are temporarily offline.",
    floors: 4,
    patioRoofAccess: "Restricted",
    departments: ["Department of Biological Sciences"],
    rooms: [],
    keywords: ["bio", "biological sciences", "bs", "biology"]
  }
];

const CAMPUS_PARKING = [
  {
    id: "walker-garage",
    name: "Walker Avenue Garage",
    permitType: "Visitor Paid Parking & Permit A / C",
    coords: [39.2572, -76.7139],
    liveOnline: true,
    totalCapacity: 650,
    openSpaces: 142,
    keywords: ["walker", "walker avenue garage", "walker garage", "visitor parking"]
  },
  {
    id: "admin-garage",
    name: "Administration Drive Garage",
    permitType: "Visitor Hourly & Faculty/Staff Permit B",
    coords: [39.2524, -76.7136],
    liveOnline: true,
    totalCapacity: 480,
    openSpaces: 38,
    keywords: ["admin garage", "administration drive garage", "visitor garage"]
  },
  {
    id: "lot-8",
    name: "Lot 8 – Commons Commuter Lot",
    permitType: "Student Commuter Permit A",
    coords: [39.2558, -76.7093],
    liveOnline: true,
    totalCapacity: 310,
    openSpaces: 64,
    keywords: ["lot 8", "commuter lot", "commons lot"]
  },
  {
    id: "lot-22",
    name: "Lot 22 – Stadium & Event Lot",
    permitType: "General Overflow & Event Parking",
    coords: [39.2518, -76.7088],
    liveOnline: false,
    totalCapacity: 520,
    openSpaces: null,
    keywords: ["lot 22", "stadium lot", "event parking"]
  }
];

const CAMPUS_SERVICES = [
  // Restrooms
  {
    id: "srv-rest-1",
    category: "restrooms",
    categoryLabel: "Restroom",
    name: "Accessible All-Gender & Multi-Stall Restrooms",
    buildingId: "commons",
    buildingName: "The Commons",
    zone: "Central Campus",
    floor: "1st Floor",
    room: "Room 112 (Near Main Street)",
    coords: [39.2550, -76.7108]
  },
  {
    id: "srv-rest-2",
    category: "restrooms",
    categoryLabel: "Restroom",
    name: "ITE Main Lobby Restrooms",
    buildingId: "ite",
    buildingName: "ITE Building",
    zone: "West Academic Quad",
    floor: "1st Floor",
    room: "Room 118 (East Corridor)",
    coords: [39.2538, -76.7141]
  },
  {
    id: "srv-rest-3",
    category: "restrooms",
    categoryLabel: "Restroom",
    name: "AOK Library Atrium Restrooms",
    buildingId: "library",
    buildingName: "AOK Library",
    zone: "Central Campus",
    floor: "2nd Floor",
    room: "Room 205",
    coords: [39.2562, -76.7115]
  },

  // Dining Spots
  {
    id: "srv-dine-1",
    category: "dining",
    categoryLabel: "Dining Spot",
    name: "Main Street Dining (2.Mato, Halai Shack, Starbucks)",
    buildingId: "commons",
    buildingName: "The Commons",
    zone: "Central Campus",
    floor: "1st Floor",
    room: "COM 101",
    coords: [39.2548, -76.7111]
  },
  {
    id: "srv-dine-2",
    category: "dining",
    categoryLabel: "Dining Spot",
    name: "Chick-fil-A & Einstein Bros. Bagels",
    buildingId: "uc",
    buildingName: "University Center",
    zone: "West Academic Quad",
    floor: "1st Floor",
    room: "UC 101",
    coords: [39.2543, -76.7130]
  },
  {
    id: "srv-dine-3",
    category: "dining",
    categoryLabel: "Dining Spot",
    name: "The Skylight Cafe & Grab-and-Go",
    buildingId: "library",
    buildingName: "AOK Library",
    zone: "Central Campus",
    floor: "1st Floor",
    room: "LIB 110",
    coords: [39.2564, -76.7118]
  },

  // Administrative Offices
  {
    id: "srv-adm-1",
    category: "admin",
    categoryLabel: "Administrative Office",
    name: "Undergraduate Admissions & Campus Tours",
    buildingId: "admin",
    buildingName: "Administration Building",
    zone: "South Campus",
    floor: "1st Floor",
    room: "ADM 101",
    coords: [39.2531, -76.7133]
  },
  {
    id: "srv-adm-2",
    category: "admin",
    categoryLabel: "Administrative Office",
    name: "Registrar & Financial Aid Office",
    buildingId: "admin",
    buildingName: "Administration Building",
    zone: "South Campus",
    floor: "2nd Floor",
    room: "ADM 202",
    coords: [39.2532, -76.7131]
  },
  {
    id: "srv-adm-3",
    category: "admin",
    categoryLabel: "Administrative Office",
    name: "IS & CSEE Departmental Advising",
    buildingId: "ite",
    buildingName: "ITE Building",
    zone: "West Academic Quad",
    floor: "3rd & 4th Floors",
    room: "ITE 325 / ITE 404",
    coords: [39.2536, -76.7144]
  },

  // Quiet Reflection & Study Spaces
  {
    id: "srv-study-1",
    category: "study",
    categoryLabel: "Quiet Reflection & Study",
    name: "7th Floor Silent Study Atrium",
    buildingId: "library",
    buildingName: "AOK Library",
    zone: "Central Campus",
    floor: "7th Floor",
    room: "LIB 701",
    coords: [39.2563, -76.7114]
  },
  {
    id: "srv-study-2",
    category: "study",
    categoryLabel: "Quiet Reflection & Study",
    name: "Interfaith Reflection & Meditation Room",
    buildingId: "commons",
    buildingName: "The Commons",
    zone: "Central Campus",
    floor: "3rd Floor",
    room: "COM 308",
    coords: [39.2551, -76.7107]
  },
  {
    id: "srv-study-3",
    category: "study",
    categoryLabel: "Quiet Reflection & Study",
    name: "ITE 2nd Floor Terrace Study Alcove",
    buildingId: "ite",
    buildingName: "ITE Building",
    zone: "West Academic Quad",
    floor: "2nd Floor",
    room: "ITE 210 Lounge",
    coords: [39.2538, -76.7145]
  }
];
