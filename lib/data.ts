export const company = {
  name: "K B Engineering Enterprises Private Limited",
  email: "info@kbenggepc.in",
  phone: "+91 73395 17139",
  address:
    "Survey No. 5B/12, Lalapet Road, Vanapadi, Ranipet – 632404, Tamil Nadu, India",
  whatsapp: "https://wa.me/917339517139",
  map: "https://www.google.com/maps/search/?api=1&query=Survey+No+5B%2F12+Lalapet+Road+Vanapadi+Ranipet+632404",
};
export const products = [
  {
    slug: "skid-mounted-packages",
    name: "Skid Mounted Packages",
    image: "skid-mounted-packages",
    imageAlt:
      "Illustration of a skid-mounted process package with pumps, vessel and pipework",
    description:
      "Integrated packages arranged around your process requirements.",
    items: [
      "CI Skids",
      "Metering Skids",
      "PR Skids",
      "Desalter and Dehydrator Packages",
      "Fuel Gas Skids",
      "Separation Skids",
      "Modular Skids",
      "Containerized Packages",
      "Water Treatment Skids",
      "Deluge Skids",
    ],
  },
  {
    slug: "well-testing-units",
    name: "Well Testing Units",
    image: "well-testing",
    imageAlt:
      "Illustrative gas flare stack, one equipment type in the well testing range",
    description: "Equipment and packages for well testing requirements.",
    items: [
      "Separators",
      "Surge Tanks",
      "Flare Stacks",
      "Burner Booms",
      "DNV Skids and Baskets",
      "Steam Exchangers",
      "Water Bath Heaters",
      "Trailer-Mounted Packages",
    ],
  },
  {
    slug: "sludge-treatment-plant",
    name: "Sludge Treatment Plant",
    image: "sludge-treatment-plant",
    imageAlt:
      "Illustration of a sludge treatment plant with thickener basin and dewatering equipment",
    description:
      "Discuss your sludge treatment plant equipment and fabrication requirements with our team.",
    items: [],
  },
  {
    slug: "process-equipment",
    name: "Process Equipment",
    image: "client-process-equipment",
    imageAlt:
      "Industrial process columns, vessels, piping and access platforms",
    description: "Equipment for industrial process and thermal applications.",
    items: ["Pressure Vessels", "Boilers", "Heat Exchangers", "Evaporators"],
  },
  {
    slug: "power-plant-equipment",
    name: "Power Plant Equipment",
    image: "power",
    imageAlt: "Illustrative power generation facility with boiler stacks",
    description:
      "Fabricated equipment and systems for power plant applications.",
    items: [
      "Storage Tanks",
      "Boiler Stacks",
      "Air Fin Coolers",
      "Pressure Piping",
      "Inlet and Exhaust Systems",
    ],
  },
];
export const industrialCategories = [
  {
    slug: "pressure-vessels",
    name: "PRESSURE VESSELS",
    href: "/products/process-equipment",
    image: "client-pressure-vessels",
    imageAlt: "Horizontal cylindrical pressure vessel with flanged connections",
  },
  {
    slug: "heat-exchangers",
    name: "HEAT EXCHANGERS",
    href: "/products/process-equipment",
    image: "client-heat-exchangers",
    imageAlt: "Shell-and-tube heat exchanger with exposed tube openings",
  },
  {
    slug: "piping",
    name: "PIPING",
    href: "/products/power-plant-equipment",
    image: "client-piping",
    imageAlt:
      "Industrial piping with valves, flanges and connected process equipment",
  },
  {
    slug: "process-equipments",
    name: "PROCESS EQUIPMENTS",
    href: "/products/process-equipment",
    image: "client-process-equipment",
    imageAlt:
      "Industrial process columns, vessels, piping and access platforms",
  },
  {
    slug: "power-plant-inlet-exhaust-duct-systems",
    name: "POWER PLANT INLET & EXHAUST DUCT SYSTEMS",
    href: "/products/power-plant-equipment",
    image: "client-power-plant-duct-systems",
    imageAlt: "Large industrial ductwork and an exhaust stack at a power plant",
  },
  {
    slug: "heavy-structures",
    name: "HEAVY STRUCTURES",
    href: "/services",
    image: "client-heavy-structures",
    imageAlt: "Structural steel building frame with columns, beams and bracing",
  },
];
export const services = [
  {
    name: "Engineering",
    description: "Technical planning and engineering solutions.",
    detail:
      "Bring your process requirements, drawings and specifications. We work with you to define the engineering scope for your industrial equipment.",
    image: "engineering.jpg",
    imageAlt: "Technical drawings with a pencil and measurement ruler",
  },
  {
    name: "Procurement",
    description:
      "Sourcing materials and equipment for industrial requirements.",
    detail:
      "Material and equipment sourcing aligned with the requirements of your project. Discuss specifications, quantities and procurement scope with our team.",
    image: "materials.jpg",
    imageAlt: "Stocked metal pipe sections in a warehouse",
  },
  {
    name: "Fabrication",
    description:
      "Manufacturing and assembling industrial equipment and heavy structures.",
    detail:
      "Fabrication and assembly for industrial equipment and packages, developed around the agreed engineering scope and project requirements.",
    image: "fabrication-service.png",
    imageAlt: "Welder fabricating a metal vessel in an industrial workshop",
  },
];

export const sectors = [
  { name: "Oil & Gas", image: "well-testing.jpg", slug: "oil-gas" },
  { name: "Power & Energy", image: "power.jpg", slug: "power" },
  { name: "Petrochemical", image: "refinery.jpg", slug: "petrochemical" },
  { name: "Water Treatment", image: "water.jpg", slug: "water" },
  {
    name: "Industrial Manufacturing",
    image: "plant.jpg",
    slug: "manufacturing",
  },
  {
    name: "Infrastructure",
    image: "client-heavy-structures.jpg",
    slug: "infrastructure",
  },
];

export const socialProfiles = [
  { name: "LinkedIn", url: process.env.NEXT_PUBLIC_KB_LINKEDIN },
  { name: "Facebook", url: process.env.NEXT_PUBLIC_KB_FACEBOOK },
  { name: "YouTube", url: process.env.NEXT_PUBLIC_KB_YOUTUBE },
];
