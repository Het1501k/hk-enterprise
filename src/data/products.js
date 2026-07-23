// src/data/products.js

// ======================================================
// MACHINES
// ======================================================

export const products = [
  // ----------------------------------------------------
  // 1. ULTRASONIC SEWING MACHINE
  // ----------------------------------------------------
  {
    id: "ultrasonic-sewing-machine",
    name: "Ultrasonic Sewing Machine",
    category: "Ultrasonic Machine",
    image: "/catalogue/p06_1.png",

    specs: {
      Capacity: "10 bags/minute",
      Material: "Mild Steel",
      Brand: "H K Enterprise",
      "Model Name/No.": "H K {--}",
      Voltage: "220 V",
      Weight: "80 Kg",
    },

    description:
      "Ultrasonic Sewing Machines operate using high-frequency ultrasonic vibrations instead of traditional needle and thread. Available in both single and double motor configurations, these machines ensure stable performance, efficient power usage, and smooth operation. They bond materials by generating controlled heat through ultrasonic vibrations, producing strong, clean, and stitch-free seams with high precision and minimal material wastage.",

    applications: [
      "Non-Woven Fabrics: Suitable for manufacturing masks, bags, medical garments, filters, and disposable products.",
      "Synthetic Fabrics: Ideal for sealing and hemming nylon, polyester, PP, and similar materials.",
      "Lace & Decorative Work: Produces neat edges and decorative patterns without fraying.",
      "Packaging: Used for sealing edges of flexible packaging materials.",
      "Automotive & Textile Industries: Applied in bonding and sealing interior textile components.",
    ],
  },

  // ----------------------------------------------------
  // 2. BAG CREASING MACHINE
  // ----------------------------------------------------
  {
    id: "bag-creasing-machine",
    name: "Bag Creasing Machine",
    category: "Non-Woven Machine",
    image: "/catalogue/p08_1.png",

    specs: {
      Capacity: "1000 Piece Per Hour",
      Material: "Non Woven",
      Brand: "H K Enterprise",
      "Automation Grade": "Manual",
      Voltage: "220 V",
      "Type Of Bag": "Shopping Bag",
    },

    description:
      "The Bag Creasing Machine is designed to create precise and uniform creases on paper and non-woven bags. It ensures smooth folding lines, improving the overall finish and structural quality of the bags. Built with a robust structure and efficient mechanism, the machine delivers consistent performance, high productivity, and minimal material damage.",

    applications: [
      "Paper Bags: Creasing for clean and accurate folds",
      "Non-Woven Bags: Smooth crease lines for better finishing",
      "Packaging Industry: Pre-folding and shaping materials",
      "Retail Bags: Enhancing appearance and strength",
      "Industrial Use: Bulk bag processing",
    ],
  },

  // ----------------------------------------------------
  // 3. NON-WOVEN D-CUT MACHINE
  // ----------------------------------------------------
  {
    id: "non-woven-d-cut-machine",
    name: "Non-Woven D-Cut Machine",
    category: "Non-Woven Machine",
    image: "/catalogue/p10_1.png",

    specs: {
      Capacity: "40-120pcs/min",
      Material: "Non Woven",
      Brand: "H K Enterprise",
      "Automation Grade": "Full-automatic",
      Voltage: "220 V",
      "Type Of Bag":
        "T-Shirt Bag, Shopping Bag, Non Woven Bag",
    },

    description:
      "The Non-Woven D-Cut Machine is specially designed for efficient cutting and sealing of D-cut handles in non-woven bags. It delivers strong, accurate cuts with smooth and clean finishing, enhancing both the durability and appearance of the bags. Equipped with a robust structure and advanced operating mechanism, the machine ensures stable performance, high productivity, and consistent output. Its user-friendly design allows easy operation while minimizing material wastage, making it ideal for large-scale bag manufacturing.",

    applications: [
      "Non-Woven Bags: Precise D-cut handle making",
      "Shopping Bags: Strong, clean, and durable handle cutting",
      "Packaging Industry: Bag finishing and handle processing",
      "Retail Use: Carry bag production for daily use",
      "Industrial Production: Suitable for high-volume manufacturing",
    ],
  },

  // ----------------------------------------------------
  // 4. NON-WOVEN LOOP HANDLE PUNCHING MACHINE
  // ----------------------------------------------------
  {
    id: "non-woven-loop-handle-punching-machine",
    name: "Non-Woven Loop Handle Punching Machine",
    category: "Non-Woven Machine",
    image: "/catalogue/p12_1.png",

    specs: {
      Capacity: "40-120pcs/min",
      Material: "Non Woven",
      Brand: "H K Enterprise",
      "Automation Grade": "Full-automatic",
      Voltage: "220 V",
      "Type Of Bag":
        "T-Shirt Bag, Shopping Bag, Non Woven Bag",
    },

    description:
      "The Non-Woven Loop Handle Punching Machine is designed for precise punching and fixing of loop handles in non-woven bags. It ensures strong attachment, accurate positioning, and clean finishing, enhancing both the durability and appearance of the bags. Built with a robust structure and advanced mechanism, the machine delivers stable performance, high productivity, and consistent output. Its user-friendly design and efficient operation help reduce material wastage, making it ideal for large-scale bag manufacturing.",

    applications: [
      "Non-Woven Bags: Loop handle punching and fixing",
      "Shopping Bags: Strong and durable handle attachment",
      "Packaging Industry: Bag finishing and handle processing",
      "Retail Use: Carry bag production",
      "Industrial Production: Suitable for high-volume manufacturing",
    ],
  },

  // ----------------------------------------------------
  // 5. TRILOOP HANDLE MAKING MACHINE
  // ----------------------------------------------------
  {
    id: "triloop-handle-making-machine",
    name: "Triloop Handle Making Machine",
    category: "Non-Woven Machine",
    image: "/catalogue/p14_1.png",

    specs: {
      "Production Capacity": "200 PPM",
      Material: "Non Woven",
      "Power Consumption": "1.5 KV",
      "Automation Grade": "Semi-Automatic",
      Frequency: "20 Hz",
      "Type Of Bag": "Loop Handle",
    },

    description:
      "The Tri Loop Handle Making Machine is designed for efficient production of loop handles used in non-woven and carry bags. It ensures precise cutting, uniform shaping, and strong handle formation with smooth finishing. Built with a robust structure and advanced mechanism, the machine delivers high-speed performance, consistent output, and reliable operation. Its user-friendly design minimizes material wastage and enhances productivity, making it ideal for large-scale bag manufacturing.",

    applications: [
      "Non-Woven Bags: Loop handle manufacturing",
      "Shopping Bags: Strong and uniform handle production",
      "Packaging Industry: Handle preparation for bags",
      "Retail Use: Carry bag handle making",
      "Industrial Production: High-volume handle manufacturing",
    ],
  },

  // ----------------------------------------------------
  // 6. NON-WOVEN LOOP HANDLE MAKING MACHINE
  // ----------------------------------------------------
  {
    id: "non-woven-loop-handle-making-machine",
    name: "Non-Woven Loop Handle Making Machine",
    category: "Non-Woven Machine",
    image: "/catalogue/p16_1.png",

    specs: {
      "Production Capacity": "20 pcs/min",
      Material: "Mild Steel",
      Power: "2.5 kw",
      "Automation Grade": "Semi-Automatic",
      Voltage: "220 V",
      Phase: "Single Phase",
      Brand: "H K Enterprise",
      "Machine Weight": "350 kg",
    },

    description:
      "The Non-Woven Loop Handle Making Machine is designed for efficient production of loop handles used in non-woven and carry bags. It ensures precise cutting, uniform shaping, and consistent handle formation with smooth finishing. Built with a robust structure and advanced mechanism, the machine delivers high-speed performance, reliable operation, and minimal material wastage. Its user-friendly design makes it ideal for continuous and large-scale handle manufacturing.",

    applications: [
      "Non-Woven Bags: Loop handle production",
      "Shopping Bags: Strong and uniform handle making",
      "Packaging Industry: Handle preparation for bags",
      "Retail Use: Carry bag handle manufacturing",
      "Industrial Production: High-volume handle production",
    ],
  },

  // ----------------------------------------------------
  // 7. U CUT NON-WOVEN BAG MAKING MACHINE
  // ----------------------------------------------------
  {
    id: "u-cut-non-woven-bag-making-machine",
    name: "U Cut Non-Woven Bag Making Machine",
    category: "Non-Woven Machine",
    image: "/catalogue/p18_1.png",

    specs: {
      "Production Capacity": "80 Pieces/min",
      "Machine Dimension": "30x7x7 Ft",
      "Load Capacity": "13 kW",
      "Bag Length": "580 mm",
      "Bag Width": "700 mm",
      Brand: "H K Enterprise",
    },

    description:
      "The U Cut Non-Woven Bag Making Machine is designed for efficient production of U-cut bags with strong sealing and clean finishing. It performs cutting and sealing operations with high precision, ensuring uniform bag size and smooth edges. Built with a robust structure and advanced mechanism, the machine offers high-speed performance, reliable operation, and minimal material wastage. Its user-friendly design makes it suitable for continuous and large-scale bag manufacturing.",

    applications: [
      "Non-Woven Bags: U-cut bag production",
      "Shopping Bags: Strong and durable carry bags",
      "Packaging Industry: Bag manufacturing and sealing",
      "Retail Use: Daily-use carry bag production",
      "Industrial Production: High-volume bag manufacturing",
    ],
  },

  // ----------------------------------------------------
  // 8. NON-WOVEN W CUT PUNCHING MACHINE
  // ----------------------------------------------------
  {
    id: "non-woven-w-cut-punching-machine",
    name: "Non-Woven W Cut Punching Machine",
    category: "Non-Woven Machine",
    image: "/catalogue/p20_1.png",

    specs: {
      "Machine Type": "Punching Machine",
      "Automation Grade": "Semi Automatic",
      "Motor Phase": "Single Phase",
      "Motor Power": "3 HP",
      Brand: "H K Enterprise",
    },

    description:
      "The Non-Woven W Cut Punching Machine is designed for precise punching of W-cut patterns in non-woven bags, commonly used for creating handle openings. It ensures accurate cutting with smooth edges, enhancing both the strength and appearance of the bags. Built with a robust structure and efficient mechanism, the machine delivers stable performance, high productivity, and minimal material wastage, making it ideal for large-scale bag production.",

    applications: [
      "Non-Woven Bags: W-cut handle punching",
      "Shopping Bags: Clean and strong handle openings",
      "Packaging Industry: Bag finishing processes",
      "Retail Use: Carry bag production",
      "Industrial Production: High-volume manufacturing",
    ],
  },

  // ----------------------------------------------------
  // 9. NON-WOVEN ROLL TO SHEET CUTTING MACHINE
  // ----------------------------------------------------
  {
    id: "non-woven-roll-to-sheet-cutting-machine",
    name: "Non-Woven Roll To Sheet Cutting Machine",
    category: "Non-Woven Machine",
    image: "/catalogue/p22_1.png",

    specs: {
      Capacity: "2000 iph",
      "Automation Grade": "Automatic",
      Phase: "Phase",
      Voltage: "230 V",
      Brand: "H K Enterprise",
      Material: "Stainless Steel",
    },

    description:
      "The Non-Woven Roll To Sheet Cutting Machine is designed for precise cutting of non-woven fabric rolls into uniform sheets. It ensures accurate length control, clean edges, and consistent output, improving overall production efficiency. Built with a robust structure and advanced mechanism, the machine delivers high-speed performance, stable operation, and minimal material wastage. Its user-friendly design makes it ideal for continuous and large-scale manufacturing processes.",

    applications: [
      "Non-Woven Fabric: Roll to sheet cutting",
      "Bag Manufacturing: Raw material preparation",
      "Packaging Industry: Sheet cutting processes",
      "Textile Industry: Fabric processing",
      "Industrial Use: High-volume sheet production",
    ],
  },
];


// ======================================================
// SPARE PARTS & ULTRASONIC COMPONENTS
// ======================================================
//
// The catalogue gives names/images for these products,
// but DOES NOT provide specification tables for them.
// Therefore I am NOT inventing specifications.
// ======================================================
export const spares = [
  {
    id: "20-khz-ultrasonic-box",
    name: "20 KHZ Ultrasonic Box",
    category: "Ultrasonic Component",
    image: "/catalogue/p03_2.png",
  },

  {
    id: "20-khz-ultrasonic-box-horizontal",
    name: "20 KHZ Ultrasonic Box (Horizontal)",
    category: "Ultrasonic Component",
    image: "/catalogue/p03_3.png",
  },

  {
    id: "15-khz-ultrasonic-box",
    name: "15 KHZ Ultrasonic Box",
    category: "Ultrasonic Component",
    image: "/catalogue/p03_img2.png",
  },

  {
    id: "15-khz-ultrasonic-box-horizontal",
    name: "15 KHZ Ultrasonic Box (Horizontal)",
    category: "Ultrasonic Component",
    image: "/catalogue/p03_img3.png",
  },

  {
    id: "ultrasonic-horn-booster",
    name: "Ultrasonic Horn & Booster",
    category: "Ultrasonic Component",
    image: "/catalogue/p03_img5.png",
  },

  {
    id: "20-khz-ceramic-ring",
    name: "20 KHZ Ceramic Ring",
    category: "Ultrasonic Component",
    image: "/catalogue/p03_img6.png",
  },

  {
    id: "15-khz-ceramic-ring",
    name: "15 KHZ Ceramic Ring",
    category: "Ultrasonic Component",
    image: "/catalogue/p04_img1.png",
  },

  {
    id: "15-khz-tuning-coil",
    name: "15 KHZ Tuning Coil",
    category: "Ultrasonic Component",
    image: "/catalogue/p04_img2.png",
  },

  {
    id: "20-khz-tuning-coil",
    name: "20 KHZ Tuning Coil",
    category: "Ultrasonic Component",
    image: "/catalogue/p04_img3.png",
  },

  {
    id: "20-khz-transistor-bank",
    name: "20 KHZ Transistor Bank",
    category: "Electronic Spare",
    image: "/catalogue/p04_img4.png",
  },

  {
    id: "20-khz-power-card",
    name: "20 KHZ Power Card",
    category: "Electronic Spare",
    image: "/catalogue/p04_img5.png",
  },

  {
    id: "20-khz-mother-card",
    name: "20 KHZ Mother Card",
    category: "Electronic Spare",
    image: "/catalogue/p04_img6.png",
  },

  {
    id: "15-khz-mother-card",
    name: "15 KHZ Mother Card",
    category: "Electronic Spare",
    image: "/catalogue/p04_img7.png",
  },

  {
    id: "15-khz-transistor-bank",
    name: "15 KHZ Transistor Bank",
    category: "Electronic Spare",
    image: "/catalogue/p04_img8.png",
  },

  {
    id: "ultrasonic-sewing-machine-motor-card",
    name: "Ultrasonic Sewing Machine Motor Card",
    category: "Electronic Spare",
    image: "/catalogue/p04_img9.png",
  },

  {
    id: "15-khz-power-card",
    name: "15 KHZ Power Card",
    category: "Electronic Spare",
    image: "/catalogue/p05_img1.png",
  },

  {
    id: "resistance",
    name: "Resistance",
    category: "Electronic Spare",
    image: "/catalogue/p05_2.png",
  },

  {
    id: "3998-transistor",
    name: "3998 Transistor",
    category: "Electronic Spare",
    image: "/catalogue/p05_img3.png",
  },

  {
    id: "5570-transistor",
    name: "5570 Transistor",
    category: "Electronic Spare",
    image: "/catalogue/p05_img4.png",
  },

  {
    id: "4237-transistor",
    name: "4237 Transistor",
    category: "Electronic Spare",
    image: "/catalogue/p05_img5.png",
  },

  {
    id: "mf308sd-drive",
    name: "MF308SD Drive",
    category: "Drive",
    image: "/catalogue/p05_img6.png",
  },

  {
    id: "dovol-drive",
    name: "DOVOL Drive",
    category: "Drive",
    image: "/catalogue/p05_img7.png",
  },

  {
    id: "zy-b3-drive",
    name: "ZY-B3 Drive",
    category: "Drive",
    image: "/catalogue/p05_img8.png",
  },

  {
    id: "ultrasonic-machine-roller",
    name: "Ultrasonic Machine Roller",
    category: "Ultrasonic Spare Part",
    image: "/catalogue/p05_img9.png",
  },
];


// ======================================================
// OPTIONAL HELPER
// ======================================================
// Useful for ProductDetail.jsx so machine + spare parts
// can both use /product/:id
// ======================================================

export const allProducts = [...products, ...spares];