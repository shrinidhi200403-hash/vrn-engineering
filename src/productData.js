
// ======================================
// AUTOMATIC IMAGE IMPORTS
// ======================================

const images = import.meta.glob(
  "./assets/**/*.{jpeg,jpg,png,webp,JPEG,JPG,PNG}",
  {
    eager: true,
    import: "default",
  }
);

function getImage(folder, name) {
  const base = `./assets/${folder ? folder + "/" : ""}${name}`;

  const extensions = [
    ".jpeg.png",
    ".jpg.png",
    ".png",
    ".jpeg",
    ".jpg",
    ".webp",
    ".PNG",
    ".JPEG",
    ".JPG",
  ];

  for (const extension of extensions) {
    if (images[base + extension]) {
      return images[base + extension];
    }
  }

  return "";
}

// ======================================
// MACHINED COMPONENTS
// ======================================

export const components = [
  {
    id: 201,
    name: "Flanged Components",
    company: "VRN Engineering",
    type: "CNC Machined Component",
    image:
      getImage("components", "product1") ||
      getImage("", "product1"),
  },
  {
    id: 202,
    name: "Threaded Components",
    company: "VRN Engineering",
    type: "Precision Machined Component",
    image:
      getImage("components", "product2") ||
      getImage("", "product2"),
  },
  {
    id: 203,
    name: "Precision Components",
    company: "VRN Engineering",
    type: "Precision Machined Component",
    image:
      getImage("components", "product3") ||
      getImage("", "product3"),
  },
  {
    id: 204,
    name: "Custom Machined Components",
    company: "VRN Engineering",
    type: "Custom CNC & VMC Component",
    image:
      getImage("components", "product4") ||
      getImage("", "product4"),
  },
];

// ======================================
// MANUFACTURING MACHINERY
// ======================================

export const machinery = [
  {
    id: 1,
    image: getImage("machinery", "vmc"),
    name: "Vertical Machining Center",
    company: "AMS",
    type: "VMC",
    model: "MCV450",
    specification:
      "800 × 510 × 450 mm, U CAM 200 Dia 4th Axis",
    quantity: "2 Nos.",
  },
  {
    id: 2,
    image: getImage("machinery", "cnc-lmw"),
    name: "LMW CNC Machine",
    company: "LMW",
    type: "CNC Turning Center",
  },
  {
    id: 3,
    image: getImage("machinery", "ace-jobber"),
    name: "ACE Jobber EVO",
    company: "ACE",
    type: "CNC Turning Center",
    model: "SJE08",
  },
  {
    id: 4,
    image: getImage("machinery", "ace-elite"),
    name: "ACE Elite",
    company: "ACE",
    type: "CNC Turning Center",
    model: "SJ500 LM",
  },
  {
    id: 5,
    image: getImage("machinery", "ace-super-jobber"),
    name: "ACE Super Jobber",
    company: "ACE",
    type: "CNC Turning Center",
    model: "Super Jobber",
  },
  {
    id: 6,
    image: getImage("machinery", "ace-jobber-junior"),
    name: "ACE Jobber Junior",
    company: "ACE",
    type: "CNC Turning Center",
    model: "Jobber Junior",
  },
];

// ======================================
// PRECISION INSTRUMENTS
// ======================================

export const instruments = [
  {
    id: 101,
    image: getImage("instruments", "digital-vernier"),
    name: "Digital Vernier Caliper",
    type: "Precision Measuring Instrument",
    model: "1108-150",
    specification: "0–150 mm",
  },
  {
    id: 102,
    image: getImage("instruments", "height-gauge"),
    name: "Digital Height Gauge",
    type: "Height Measuring Instrument",
    model: "20463",
    specification: "0–300 mm",
  },
  {
    id: 103,
    image: getImage("instruments", "micrometer"),
    name: "Outside Micrometer",
    type: "Precision Micrometer",
    specification: "Multiple ranges: 0–225 mm",
  },
  {
    id: 104,
    image: getImage("instruments", "digital-micrometer"),
    name: "Digital Micrometer",
    company: "Mitutoyo",
    type: "Digital Measuring Instrument",
    model: "293-240-30",
    specification: "0–25 mm",
  },
  {
    id: 105,
    image: getImage("instruments", "dial-vernier"),
    name: "Dial Vernier Caliper",
    type: "Dial Measuring Instrument",
    specification: "0–200 mm / 0–300 mm",
  },
  {
    id: 106,
    image: getImage("instruments", "vernier-caliper"),
    name: "Vernier Caliper",
    type: "Precision Measuring Instrument",
    specification: "0–200 mm / 0–300 mm",
  },
];
