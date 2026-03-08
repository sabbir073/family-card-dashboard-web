export interface TcbInventoryItem {
  id: string;
  item_bn: string;
  item_en: string;
  quantity: number;
  unit_bn: string;
  unit_en: string;
  warehouse_bn: string;
  warehouse_en: string;
  last_restocked: string;
  min_threshold: number;
  price_per_unit: number;
}

export const tcbInventory: TcbInventoryItem[] = [
  { id: "INV-001", item_bn: "চাল (মোটা)", item_en: "Rice (Coarse)", quantity: 45000, unit_bn: "কেজি", unit_en: "kg", warehouse_bn: "ঢাকা কেন্দ্রীয় গুদাম", warehouse_en: "Dhaka Central Warehouse", last_restocked: "2026-02-25", min_threshold: 10000, price_per_unit: 30 },
  { id: "INV-002", item_bn: "চাল (সরু)", item_en: "Rice (Fine)", quantity: 28000, unit_bn: "কেজি", unit_en: "kg", warehouse_bn: "ঢাকা কেন্দ্রীয় গুদাম", warehouse_en: "Dhaka Central Warehouse", last_restocked: "2026-02-20", min_threshold: 8000, price_per_unit: 40 },
  { id: "INV-003", item_bn: "চিনি", item_en: "Sugar", quantity: 18500, unit_bn: "কেজি", unit_en: "kg", warehouse_bn: "চট্টগ্রাম গুদাম", warehouse_en: "Chattogram Warehouse", last_restocked: "2026-02-22", min_threshold: 5000, price_per_unit: 55 },
  { id: "INV-004", item_bn: "সয়াবিন তেল", item_en: "Soybean Oil", quantity: 12000, unit_bn: "লিটার", unit_en: "litre", warehouse_bn: "ঢাকা কেন্দ্রীয় গুদাম", warehouse_en: "Dhaka Central Warehouse", last_restocked: "2026-02-18", min_threshold: 3000, price_per_unit: 110 },
  { id: "INV-005", item_bn: "ডাল (মসুর)", item_en: "Lentils (Masoor)", quantity: 22000, unit_bn: "কেজি", unit_en: "kg", warehouse_bn: "রাজশাহী গুদাম", warehouse_en: "Rajshahi Warehouse", last_restocked: "2026-02-15", min_threshold: 6000, price_per_unit: 90 },
  { id: "INV-006", item_bn: "পেঁয়াজ", item_en: "Onion", quantity: 15000, unit_bn: "কেজি", unit_en: "kg", warehouse_bn: "খুলনা গুদাম", warehouse_en: "Khulna Warehouse", last_restocked: "2026-02-28", min_threshold: 4000, price_per_unit: 35 },
  { id: "INV-007", item_bn: "আটা", item_en: "Flour", quantity: 20000, unit_bn: "কেজি", unit_en: "kg", warehouse_bn: "রংপুর গুদাম", warehouse_en: "Rangpur Warehouse", last_restocked: "2026-02-20", min_threshold: 5000, price_per_unit: 42 },
  { id: "INV-008", item_bn: "ছোলা", item_en: "Chickpeas", quantity: 8500, unit_bn: "কেজি", unit_en: "kg", warehouse_bn: "সিলেট গুদাম", warehouse_en: "Sylhet Warehouse", last_restocked: "2026-02-10", min_threshold: 2000, price_per_unit: 80 },
];

export interface TcbDistribution {
  id: string;
  date: string;
  distribution_point_bn: string;
  distribution_point_en: string;
  district_bn: string;
  district_en: string;
  items: { item_bn: string; item_en: string; quantity: number; unit: string }[];
  beneficiaries_served: number;
  truck_number: string;
  driver_name_bn: string;
  driver_name_en: string;
  dispatch_time: string;
  arrival_time: string;
  status: "completed" | "in_transit" | "scheduled" | "cancelled";
}

export const tcbDistributions: TcbDistribution[] = [
  {
    id: "DIST-001",
    date: "2026-03-01",
    distribution_point_bn: "মিরপুর ১০ নম্বর টিসিবি কেন্দ্র",
    distribution_point_en: "Mirpur 10 TCB Center",
    district_bn: "ঢাকা",
    district_en: "Dhaka",
    items: [
      { item_bn: "চাল", item_en: "Rice", quantity: 2000, unit: "kg" },
      { item_bn: "চিনি", item_en: "Sugar", quantity: 500, unit: "kg" },
      { item_bn: "তেল", item_en: "Oil", quantity: 300, unit: "litre" },
    ],
    beneficiaries_served: 450,
    truck_number: "ঢাকা মেট্রো-গ-৮৮-৫৫৬৭",
    driver_name_bn: "মোঃ আলী আকবর",
    driver_name_en: "Md. Ali Akbar",
    dispatch_time: "06:30",
    arrival_time: "07:45",
    status: "completed",
  },
  {
    id: "DIST-002",
    date: "2026-03-02",
    distribution_point_bn: "উত্তরা সেক্টর ১১ টিসিবি কেন্দ্র",
    distribution_point_en: "Uttara Sector 11 TCB Center",
    district_bn: "ঢাকা",
    district_en: "Dhaka",
    items: [
      { item_bn: "চাল", item_en: "Rice", quantity: 1500, unit: "kg" },
      { item_bn: "ডাল", item_en: "Lentils", quantity: 400, unit: "kg" },
      { item_bn: "পেঁয়াজ", item_en: "Onion", quantity: 600, unit: "kg" },
    ],
    beneficiaries_served: 380,
    truck_number: "ঢাকা মেট্রো-গ-৯১-২৩৪৫",
    driver_name_bn: "মোঃ করিম শেখ",
    driver_name_en: "Md. Karim Sheikh",
    dispatch_time: "07:00",
    arrival_time: "08:15",
    status: "completed",
  },
  {
    id: "DIST-003",
    date: "2026-03-05",
    distribution_point_bn: "রাজশাহী সদর টিসিবি কেন্দ্র",
    distribution_point_en: "Rajshahi Sadar TCB Center",
    district_bn: "রাজশাহী",
    district_en: "Rajshahi",
    items: [
      { item_bn: "চাল", item_en: "Rice", quantity: 1800, unit: "kg" },
      { item_bn: "আটা", item_en: "Flour", quantity: 500, unit: "kg" },
      { item_bn: "তেল", item_en: "Oil", quantity: 250, unit: "litre" },
    ],
    beneficiaries_served: 0,
    truck_number: "রাজশাহী মেট্রো-ক-৭৫-১২৩৪",
    driver_name_bn: "মোঃ মাসুদ রানা",
    driver_name_en: "Md. Masud Rana",
    dispatch_time: "06:00",
    arrival_time: "",
    status: "in_transit",
  },
  {
    id: "DIST-004",
    date: "2026-03-06",
    distribution_point_bn: "খুলনা শিপইয়ার্ড টিসিবি কেন্দ্র",
    distribution_point_en: "Khulna Shipyard TCB Center",
    district_bn: "খুলনা",
    district_en: "Khulna",
    items: [
      { item_bn: "চাল", item_en: "Rice", quantity: 2200, unit: "kg" },
      { item_bn: "চিনি", item_en: "Sugar", quantity: 450, unit: "kg" },
      { item_bn: "ডাল", item_en: "Lentils", quantity: 350, unit: "kg" },
    ],
    beneficiaries_served: 0,
    truck_number: "খুলনা মেট্রো-খ-৬২-৯৮৭৬",
    driver_name_bn: "মোঃ হাবিবুর রহমান",
    driver_name_en: "Md. Habibur Rahman",
    dispatch_time: "",
    arrival_time: "",
    status: "scheduled",
  },
  {
    id: "DIST-005",
    date: "2026-03-03",
    distribution_point_bn: "সিলেট আম্বরখানা টিসিবি কেন্দ্র",
    distribution_point_en: "Sylhet Ambarkhana TCB Center",
    district_bn: "সিলেট",
    district_en: "Sylhet",
    items: [
      { item_bn: "চাল", item_en: "Rice", quantity: 1200, unit: "kg" },
      { item_bn: "তেল", item_en: "Oil", quantity: 200, unit: "litre" },
    ],
    beneficiaries_served: 290,
    truck_number: "সিলেট মেট্রো-গ-৪৮-৬৭৮৯",
    driver_name_bn: "মোঃ নজরুল ইসলাম",
    driver_name_en: "Md. Nazrul Islam",
    dispatch_time: "06:45",
    arrival_time: "09:30",
    status: "completed",
  },
];

export interface TcbReconciliation {
  id: string;
  distribution_id: string;
  item_bn: string;
  item_en: string;
  expected_qty: number;
  actual_qty: number;
  variance: number;
  unit: string;
  status: "matched" | "mismatch" | "pending";
  date: string;
}

export const tcbReconciliations: TcbReconciliation[] = [
  { id: "REC-001", distribution_id: "DIST-001", item_bn: "চাল", item_en: "Rice", expected_qty: 2000, actual_qty: 1985, variance: -15, unit: "kg", status: "mismatch", date: "2026-03-01" },
  { id: "REC-002", distribution_id: "DIST-001", item_bn: "চিনি", item_en: "Sugar", expected_qty: 500, actual_qty: 500, variance: 0, unit: "kg", status: "matched", date: "2026-03-01" },
  { id: "REC-003", distribution_id: "DIST-001", item_bn: "তেল", item_en: "Oil", expected_qty: 300, actual_qty: 298, variance: -2, unit: "litre", status: "mismatch", date: "2026-03-01" },
  { id: "REC-004", distribution_id: "DIST-002", item_bn: "চাল", item_en: "Rice", expected_qty: 1500, actual_qty: 1500, variance: 0, unit: "kg", status: "matched", date: "2026-03-02" },
  { id: "REC-005", distribution_id: "DIST-002", item_bn: "ডাল", item_en: "Lentils", expected_qty: 400, actual_qty: 400, variance: 0, unit: "kg", status: "matched", date: "2026-03-02" },
  { id: "REC-006", distribution_id: "DIST-002", item_bn: "পেঁয়াজ", item_en: "Onion", expected_qty: 600, actual_qty: 592, variance: -8, unit: "kg", status: "mismatch", date: "2026-03-02" },
  { id: "REC-007", distribution_id: "DIST-003", item_bn: "চাল", item_en: "Rice", expected_qty: 1800, actual_qty: 0, variance: 0, unit: "kg", status: "pending", date: "2026-03-05" },
  { id: "REC-008", distribution_id: "DIST-005", item_bn: "চাল", item_en: "Rice", expected_qty: 1200, actual_qty: 1200, variance: 0, unit: "kg", status: "matched", date: "2026-03-03" },
  { id: "REC-009", distribution_id: "DIST-005", item_bn: "তেল", item_en: "Oil", expected_qty: 200, actual_qty: 197, variance: -3, unit: "litre", status: "mismatch", date: "2026-03-03" },
];
