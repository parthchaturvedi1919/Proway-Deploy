// src/data/data.js

// Canonical service list used by cards, detail sections, and navbar dropdown
export const services = [
  {
    id: 'ftl-bulk-transport',
    title: 'FTL & Bulk Transport',
    short: 'Full-truck, high-volume freight across regions.',
    content:
      `Proway's FTL & Bulk Transport service ensures reliable, end-to-end freight movement for large-volume cargo. We combine route optimization, real-time tracking, service level agreements, and high safety standards to deliver time-critical shipments with maximum efficiency.`,
    features: [
      'Dedicated trucks with no load mixing to minimize handling delays',
      'Smart route planning and dynamic scheduling to reduce empty runs',
      'Live telematics and GPS tracking for real-time visibility',
      'Insurance-backed liability and comprehensive damage claims support',
      'Cross-dock and transfer coordination for complex multi-leg journeys',
      'Scalable capacity to support seasonal surges and special projects'
    ],
    image: '/img/ev.png',
  },
  {
    id: 'ev-last-mile',
    title: 'EV-Powered Last-Mile Delivery',
    short: 'Sustainable, efficient doorstep deliveries.',
    content:
      `With rising demand for greener logistics, Proway's EV Last-Mile service offers clean, quiet, and efficient deliveries in urban areas. Our electric fleet, combined with smart dispatching technology, guarantees both speed and environmental sustainability.`,
    features: [
      'Zero-emission vehicles reducing carbon footprint and urban pollution',
      'Geofenced delivery zones to optimize route efficiency',
      'Flexible time-slot booking system for customer convenience',
      'Real-time proof-of-delivery with digital signatures and GPS verification',
      'Advanced battery management to ensure zero service downtime',
      'Hyperlocal routing optimization to minimize delivery times'
    ],
    image: '/img/cng.png',
  },
  {
    id: 'warehousing-fulfillment',
    title: 'Warehousing & Fulfillment',
    short: 'Complete storage, pick-pack, and dispatch operations.',
    content:
      `Proway's Warehousing & Fulfillment service supports e-commerce, B2B, and omni-channel businesses by handling the complete backend fulfillment operations. We seamlessly integrate inventory management with logistics for optimized supply chain flows.`,
    features: [
      'Multi-tenant and dedicated warehouse facilities across strategic locations',
      'Real-time Inventory Management System integrated with client platforms',
      'Complete batch, lot, and expiry traceability for regulated products',
      'Professional pick, pack, kitting, and labeling services to specification',
      'Advanced order batching and wave-based dispatching for efficiency',
      'Same-day and next-day dispatch options with transport partner integration',
      'Comprehensive reverse logistics and returns processing',
      'Climate-controlled and cold storage zones for specialized goods'
    ],
    image: '/img/ev.png',
  },
  {
    id: 'manpower-labour',
    title: 'Manpower & Labour Support',
    short: 'Trained workforce on demand for logistics operations.',
    content:
      `Logistics success depends on skilled people. Proway's Manpower & Labour Support provides certified, trained workforce for every stage of your supply chain operations, ensuring safety, efficiency, and reliability in all handling processes.`,
    features: [
      'Professional loading and unloading teams with specialized equipment',
      'Trained warehouse staff including pickers, packers, and sorters',
      'Specialized handling crews for fragile, heavy, and hazardous materials',
      'Flexible surge staffing during peak seasons and special campaigns',
      'Comprehensive safety training, compliance, and PPE provisioning',
      'Onsite supervision and quality audits to maintain process standards',
      'Flexible contracting options: per-shift, daily, or project-based'
    ],
    image: '/img/lng.png',
  },
  {
    id: 'premium-by-air',
    title: 'Premium Air Freight Services',
    short: 'Time-definite air cargo solutions.',
    content:
      `For urgent or high-value shipments, Proway's Premium Air Freight service ensures your cargo travels on the earliest available flights with priority handling throughout the entire journey, from pickup to final delivery.`,
    features: [
      'Next-flight-out booking with guaranteed space allocation',
      'Comprehensive door-to-door and airport-to-airport service options',
      'Expert customs clearance support including documentation and duties',
      'Dedicated handling with enhanced security for valuable cargo',
      'Efficient shipment consolidation and deconsolidation services',
      'Time-critical delivery for medical, electronics, and perishable goods',
      'Real-time tracking with proactive status updates and alerts'
    ],
    image: '/img/port.png',
  },
];

// Derived list for Navbar dropdown linking to deep sections on /services
export const serviceLinks = services.map(s => ({
  title: s.title,
  href: `/services#${s.id}`,
}));

// Site links
export const usefulLinks = [
  { id: 1, title: 'Home', url: '/' },
  { id: 2, title: 'About Us', url: '/about' },
  { id: 3, title: 'Services', url: '/services' },
  { id: 4, title: 'Contact Us', url: '/contact' },
  { id: 5, title: 'Sustainability', url: '/sustainability' },
  { id: 6, title: 'Privacy Policy', url: '/privacy-policy' },
];

// Stats/facts
export const factList = [
  {
    id: 1,
    value: 758,
    url: '/img/transportation.png',
    title: '+ Importers / Exporters Pan India',
    alt: 'Importers / Exporters Pan India',
  },
  {
    id: 2,
    value: 65485,
    url: '/img/cargo-ship.png',
    title: '+ Containers Booked Across India',
    alt: 'Containers Booked Across India',
  },
  {
    id: 3,
    value: 76,
    url: '/img/port.png',
    title: '+ Indian Train Route Covered',
    alt: 'Indian Ports Covered',
  },
  {
    id: 4,
    value: 3254,
    url: '/img/business.png',
    title: 'Pan-India Air Freight Support',
    alt: 'Air logistics services across India',
  },
];
