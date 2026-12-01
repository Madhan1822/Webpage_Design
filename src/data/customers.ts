// Sample content for the Customers page. Every value here is placeholder
// content for design purposes — replace with real, verified data before launch.
import villa from "@/assets/story-villa.jpg";
import apartment from "@/assets/story-apartment.jpg";
import business from "@/assets/story-business.jpg";
import retail from "@/assets/story-retail.jpg";

export const googleSummary = {
  rating: "4.X", // [Editable rating]
  totalReviews: "[XXX]", // [Editable count]
  reviewsUrl: "https://www.google.com/maps/search/Intelitor",
};

export const trustStats = [
  {
    title: "24/7 Professional Monitoring",
    text: "Round-the-clock security monitoring to help protect people and properties.",
    icon: "clock",
  },
  {
    title: "In-House C3 Operations",
    text: "Dedicated monitoring and response coordination through Intelitor's own Central Command Centre.",
    icon: "headset",
  },
  {
    title: "Human-Verified Alerts",
    text: "Security alerts are reviewed by trained C3 operators before the appropriate response.",
    icon: "user-check",
  },
  {
    title: "Proactive Device Health Monitoring",
    text: "Monitor security device status and faults to help maintain reliable protection.",
    icon: "gauge",
  },
] as const;

export type Review = { name: string; rating: number; date: string; text: string };
export const reviews: Review[] = [
  {
    name: "[Customer Name 1]",
    rating: 5,
    date: "[Month YYYY]",
    text: "Sample review text. Replace with a genuine customer review copied from Google, describing their installation and monitoring experience.",
  },
  {
    name: "[Customer Name 2]",
    rating: 5,
    date: "[Month YYYY]",
    text: "Sample review text. A short quote about how the team responded to alerts and kept the customer informed goes here.",
  },
  {
    name: "[Customer Name 3]",
    rating: 4,
    date: "[Month YYYY]",
    text: "Sample review text. Use this space for feedback about the app, the equipment quality or the professionalism of the installers.",
  },
  {
    name: "[Customer Name 4]",
    rating: 5,
    date: "[Month YYYY]",
    text: "Sample review text. Replace with a verified customer review about peace of mind while travelling or away from the property.",
  },
  {
    name: "[Customer Name 5]",
    rating: 5,
    date: "[Month YYYY]",
    text: "Sample review text. A placeholder for a business customer's experience with after-hours monitoring and verified alerts.",
  },
  {
    name: "[Customer Name 6]",
    rating: 5,
    date: "[Month YYYY]",
    text: "Sample review text. Replace with a genuine review highlighting support, maintenance or ease of everyday use.",
  },
];

// Sample cards styled like Google reviews. Replace each entry with a real,
// verified review copied from Intelitor's Google Business Profile before launch.
export const googleReviews: Review[] = [
  {
    name: "[Google Reviewer 1]",
    rating: 5,
    date: "[2 weeks ago]",
    text: "Sample Google review text. Replace with a real review copied from Intelitor's Google Business Profile.",
  },
  {
    name: "[Google Reviewer 2]",
    rating: 5,
    date: "[1 month ago]",
    text: "Sample Google review text. A short quote about installation, response time or peace of mind goes here.",
  },
  {
    name: "[Google Reviewer 3]",
    rating: 4,
    date: "[2 months ago]",
    text: "Sample Google review text. Feedback about the app, monitoring or customer support goes here.",
  },
  {
    name: "[Google Reviewer 4]",
    rating: 5,
    date: "[3 months ago]",
    text: "Sample Google review text. A review about 24/7 monitoring and verified alerts goes here.",
  },
  {
    name: "[Google Reviewer 5]",
    rating: 5,
    date: "[4 months ago]",
    text: "Sample Google review text. A review about professionalism and proactive care goes here.",
  },
];

export type StoryCategory = "Villas" | "Apartments" | "Businesses";
export type Story = {
  id: string;
  name: string;
  location: string;
  category: StoryCategory;
  image: string;
  excerpt: string;
  body: string[];
};
export const stories: Story[] = [
  {
    id: "villa",
    name: "[Villa Owner Name]",
    location: "[Area], Coimbatore",
    category: "Villas",
    image: villa,
    excerpt:
      "Sample story: how a family villa moved from standalone cameras to fully monitored, verified protection.",
    body: [
      "Placeholder: describe the property and the customer's original security concerns.",
      "Placeholder: explain the system installed — sensors, cameras and 24/7 monitoring.",
      "Placeholder: share the outcome in the customer's own (approved) words.",
    ],
  },
  {
    id: "apartment",
    name: "[Apartment Community Name]",
    location: "[Area], [City]",
    category: "Apartments",
    image: apartment,
    excerpt:
      "Sample story: a gated residential community securing common areas, entrances and parking.",
    body: [
      "Placeholder: describe the community size and the challenges at gates and common areas.",
      "Placeholder: detail the coverage plan and how residents receive alerts.",
      "Placeholder: summarise results with approved figures.",
    ],
  },
  {
    id: "office",
    name: "[Business Name]",
    location: "[Area], [City]",
    category: "Businesses",
    image: business,
    excerpt:
      "Sample story: an office reception and after-hours perimeter monitored by professionals.",
    body: [
      "Placeholder: describe the business and its after-hours risks.",
      "Placeholder: explain the access, camera and alarm setup.",
      "Placeholder: share the measurable change since going live.",
    ],
  },
  {
    id: "retail",
    name: "[Store Name]",
    location: "[Area], [City]",
    category: "Businesses",
    image: retail,
    excerpt:
      "Sample story: a retail store protected overnight with verified alerts and remote viewing.",
    body: [
      "Placeholder: describe the store and previous incidents, if any.",
      "Placeholder: explain the monitoring and response workflow.",
      "Placeholder: an approved quote from the owner.",
    ],
  },
  {
    id: "villa-garden",
    name: "[Villa Owner Name 2]",
    location: "[Area], Coimbatore",
    category: "Villas",
    image: villa,
    excerpt:
      "Sample story: a garden villa using perimeter sensors and camera verification to protect a young family.",
    body: [
      "Placeholder: describe the property layout and the family's security priorities.",
      "Placeholder: explain the perimeter sensors, cameras and monitoring setup.",
      "Placeholder: share the family's experience after going live.",
    ],
  },
  {
    id: "villa-lake",
    name: "[Villa Owner Name 3]",
    location: "[Area], Coimbatore",
    category: "Villas",
    image: villa,
    excerpt:
      "Sample story: a lakefront home monitored while the owners travel, with verified alerts and remote viewing.",
    body: [
      "Placeholder: describe the property and the risks of an often-unoccupied home.",
      "Placeholder: detail the alarm, camera and notification plan.",
      "Placeholder: summarise the outcome in the owner's approved words.",
    ],
  },
  {
    id: "villa-estate",
    name: "[Villa Owner Name 4]",
    location: "[Area], [City]",
    category: "Villas",
    image: villa,
    excerpt:
      "Sample story: a larger estate combining intrusion detection with around-the-clock professional monitoring.",
    body: [
      "Placeholder: describe the estate size and coverage challenges.",
      "Placeholder: explain the layered detection and response workflow.",
      "Placeholder: share the measurable improvement after installation.",
    ],
  },
  {
    id: "apartment-heights",
    name: "[Apartment Community Name 2]",
    location: "[Area], [City]",
    category: "Apartments",
    image: apartment,
    excerpt:
      "Sample story: a gated tower securing entrances, lifts and parking with resident alerts.",
    body: [
      "Placeholder: describe the community and its shared-area security concerns.",
      "Placeholder: explain the gate, lobby and parking coverage plan.",
      "Placeholder: summarise results with approved figures.",
    ],
  },
  {
    id: "apartment-park",
    name: "[Apartment Community Name 3]",
    location: "[Area], [City]",
    category: "Apartments",
    image: apartment,
    excerpt:
      "Sample story: a residential park using verified alarms to reduce false calls and improve response.",
    body: [
      "Placeholder: describe the community size and previous alarm issues.",
      "Placeholder: detail the verification and monitoring workflow.",
      "Placeholder: share the committee's approved feedback.",
    ],
  },
  {
    id: "apartment-green",
    name: "[Apartment Community Name 4]",
    location: "[Area], [City]",
    category: "Apartments",
    image: apartment,
    excerpt:
      "Sample story: a family community protecting children's play areas, gates and common spaces.",
    body: [
      "Placeholder: describe the community and its family-focused priorities.",
      "Placeholder: explain the camera and sensor coverage across common areas.",
      "Placeholder: summarise the community's experience after go-live.",
    ],
  },
  {
    id: "office-tech",
    name: "[Business Name 2]",
    location: "[Area], [City]",
    category: "Businesses",
    image: business,
    excerpt:
      "Sample story: an office floor monitored after hours with access control and verified alerts.",
    body: [
      "Placeholder: describe the business and its after-hours risks.",
      "Placeholder: explain the access control, camera and alarm setup.",
      "Placeholder: share the measurable change since going live.",
    ],
  },
  {
    id: "retail-boutique",
    name: "[Store Name 2]",
    location: "[Area], [City]",
    category: "Businesses",
    image: retail,
    excerpt:
      "Sample story: a boutique protected overnight with remote viewing and rapid operator response.",
    body: [
      "Placeholder: describe the store and its opening-hours risks.",
      "Placeholder: explain the monitoring and response workflow.",
      "Placeholder: an approved quote from the owner.",
    ],
  },
  {
    id: "villa-ridge",
    name: "[Villa Owner Name 5]",
    location: "[Area], Coimbatore",
    category: "Villas",
    image: villa,
    excerpt:
      "Sample story: a hillside villa using layered perimeter detection and verified alerts.",
    body: [
      "Placeholder: describe the property and its perimeter security concerns.",
      "Placeholder: explain the sensors, cameras and monitoring plan.",
      "Placeholder: share the owner's approved outcome.",
    ],
  },
  {
    id: "villa-meadow",
    name: "[Villa Owner Name 6]",
    location: "[Area], Coimbatore",
    category: "Villas",
    image: villa,
    excerpt:
      "Sample story: a family home monitored while the owners travel, with live app updates.",
    body: [
      "Placeholder: describe the family and how often the home is unoccupied.",
      "Placeholder: explain the alerts, cameras and remote viewing setup.",
      "Placeholder: summarise the family's experience after go-live.",
    ],
  },
  {
    id: "villa-palm",
    name: "[Villa Owner Name 7]",
    location: "[Area], [City]",
    category: "Villas",
    image: villa,
    excerpt:
      "Sample story: a palm-lined property combining cameras with proactive device health checks.",
    body: [
      "Placeholder: describe the property layout and outdoor coverage needs.",
      "Placeholder: explain the camera placement and device health monitoring.",
      "Placeholder: share the owner's approved feedback.",
    ],
  },
  {
    id: "villa-orchid",
    name: "[Villa Owner Name 8]",
    location: "[Area], [City]",
    category: "Villas",
    image: villa,
    excerpt:
      "Sample story: a gated villa protecting entry points and outdoor areas around the clock.",
    body: [
      "Placeholder: describe the gate, entry points and outdoor areas.",
      "Placeholder: explain the detection and professional response workflow.",
      "Placeholder: summarise the measurable improvement.",
    ],
  },
  {
    id: "apartment-skyline",
    name: "[Apartment Community Name 5]",
    location: "[Area], [City]",
    category: "Apartments",
    image: apartment,
    excerpt:
      "Sample story: a high-rise community securing lobbies, lifts and parking with resident alerts.",
    body: [
      "Placeholder: describe the tower and its shared-area security concerns.",
      "Placeholder: explain the lobby, lift and parking coverage plan.",
      "Placeholder: summarise results with approved figures.",
    ],
  },
  {
    id: "apartment-riverside",
    name: "[Apartment Community Name 6]",
    location: "[Area], [City]",
    category: "Apartments",
    image: apartment,
    excerpt:
      "Sample story: a riverside community reducing false alarms with human-verified monitoring.",
    body: [
      "Placeholder: describe the community and its previous alarm issues.",
      "Placeholder: detail the verification and monitoring workflow.",
      "Placeholder: share the committee's approved feedback.",
    ],
  },
  {
    id: "apartment-central",
    name: "[Apartment Community Name 7]",
    location: "[Area], [City]",
    category: "Apartments",
    image: apartment,
    excerpt:
      "Sample story: a central-city residence protecting shared spaces and after-hours entries.",
    body: [
      "Placeholder: describe the residence and its high-traffic shared spaces.",
      "Placeholder: explain the camera and access coverage plan.",
      "Placeholder: summarise the community's experience after go-live.",
    ],
  },
  {
    id: "apartment-lotus",
    name: "[Apartment Community Name 8]",
    location: "[Area], [City]",
    category: "Apartments",
    image: apartment,
    excerpt:
      "Sample story: a family community using cameras and sensors across gates and play areas.",
    body: [
      "Placeholder: describe the community and its family-focused priorities.",
      "Placeholder: explain the gate, sensor and camera coverage.",
      "Placeholder: share the community's approved feedback.",
    ],
  },
  {
    id: "office-hub",
    name: "[Business Name 4]",
    location: "[Area], [City]",
    category: "Businesses",
    image: business,
    excerpt: "Sample story: a coworking hub monitoring reception and after-hours access.",
    body: [
      "Placeholder: describe the workspace and its after-hours risks.",
      "Placeholder: explain the access control, camera and alarm setup.",
      "Placeholder: share the measurable change since going live.",
    ],
  },
  {
    id: "retail-mall",
    name: "[Store Name 3]",
    location: "[Area], [City]",
    category: "Businesses",
    image: retail,
    excerpt: "Sample story: a retail outlet protecting stock and entrances overnight.",
    body: [
      "Placeholder: describe the store and its overnight risks.",
      "Placeholder: explain the monitoring and response workflow.",
      "Placeholder: an approved quote from the owner.",
    ],
  },
  {
    id: "office-campus",
    name: "[Business Name 5]",
    location: "[Area], [City]",
    category: "Businesses",
    image: business,
    excerpt: "Sample story: a campus office with layered access control and verified alerts.",
    body: [
      "Placeholder: describe the campus and its multiple access points.",
      "Placeholder: explain the layered detection and response plan.",
      "Placeholder: summarise the measurable improvement.",
    ],
  },
  {
    id: "retail-market",
    name: "[Store Name 4]",
    location: "[Area], [City]",
    category: "Businesses",
    image: retail,
    excerpt: "Sample story: a market store using remote viewing and rapid operator response.",
    body: [
      "Placeholder: describe the store and its busy trading environment.",
      "Placeholder: explain the camera and alert workflow.",
      "Placeholder: share the owner's approved feedback.",
    ],
  },
];

export const featuredStory = {
  customer: "[Customer Name]",
  propertyType: "[Property Type]",
  location: "[Location]",
  image: villa,
  before: [
    "[Unmonitored cameras recorded but nobody watched]",
    "[False alarms with no verification]",
    "[No visibility while travelling]",
  ],
  after: [
    "[24/7 professional monitoring of every alert]",
    "[Verified alerts within seconds]",
    "[Live status and control from the app]",
  ],
};
