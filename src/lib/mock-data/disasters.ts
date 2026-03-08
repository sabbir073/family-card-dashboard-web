export interface Disaster {
  id: string;
  type_bn: string;
  type_en: string;
  name_bn: string;
  name_en: string;
  alert_level: "critical" | "high" | "moderate" | "low";
  start_date: string;
  end_date: string | null;
  affected_districts: { name_bn: string; name_en: string }[];
  affected_families: number;
  affected_people: number;
  shelters_opened: number;
  evacuated: number;
  casualties: number;
  relief_distributed_amount: number;
  response_teams: number;
  status: "active" | "monitoring" | "recovery" | "closed";
  description_bn: string;
  description_en: string;
}

export const disasters: Disaster[] = [
  {
    id: "DIS-001",
    type_bn: "বন্যা",
    type_en: "Flood",
    name_bn: "২০২৬ উত্তরবঙ্গ বন্যা",
    name_en: "2026 Northern Bangladesh Flood",
    alert_level: "high",
    start_date: "2026-02-15",
    end_date: null,
    affected_districts: [
      { name_bn: "কুড়িগ্রাম", name_en: "Kurigram" },
      { name_bn: "গাইবান্ধা", name_en: "Gaibandha" },
      { name_bn: "জামালপুর", name_en: "Jamalpur" },
      { name_bn: "সিরাজগঞ্জ", name_en: "Sirajganj" },
      { name_bn: "বগুড়া", name_en: "Bogura" },
    ],
    affected_families: 125000,
    affected_people: 562000,
    shelters_opened: 340,
    evacuated: 285000,
    casualties: 12,
    relief_distributed_amount: 450000000,
    response_teams: 85,
    status: "active",
    description_bn: "ব্রহ্মপুত্র ও তিস্তা নদীর পানি বিপদসীমার উপরে প্রবাহিত হচ্ছে। উত্তরবঙ্গের ৫টি জেলায় ব্যাপক বন্যা পরিস্থিতির সৃষ্টি হয়েছে। ত্রাণ কার্যক্রম চলমান।",
    description_en: "Brahmaputra and Teesta rivers flowing above danger level. Widespread flooding in 5 northern districts. Relief operations ongoing.",
  },
  {
    id: "DIS-002",
    type_bn: "ঘূর্ণিঝড়",
    type_en: "Cyclone",
    name_bn: "ঘূর্ণিঝড় আরিয়ান",
    name_en: "Cyclone Ariyan",
    alert_level: "critical",
    start_date: "2026-01-20",
    end_date: "2026-01-25",
    affected_districts: [
      { name_bn: "কক্সবাজার", name_en: "Cox's Bazar" },
      { name_bn: "চট্টগ্রাম", name_en: "Chattogram" },
      { name_bn: "নোয়াখালী", name_en: "Noakhali" },
      { name_bn: "ভোলা", name_en: "Bhola" },
      { name_bn: "বরগুনা", name_en: "Barguna" },
      { name_bn: "পটুয়াখালী", name_en: "Patuakhali" },
    ],
    affected_families: 280000,
    affected_people: 1250000,
    shelters_opened: 890,
    evacuated: 750000,
    casualties: 45,
    relief_distributed_amount: 1200000000,
    response_teams: 210,
    status: "recovery",
    description_bn: "ক্যাটাগরি ৩ ঘূর্ণিঝড় আরিয়ান উপকূলীয় অঞ্চলে আঘাত হেনেছিল। ব্যাপক ক্ষয়ক্ষতি হয়েছে। পুনর্বাসন কার্যক্রম চলমান।",
    description_en: "Category 3 Cyclone Ariyan made landfall in the coastal region. Extensive damage reported. Rehabilitation work ongoing.",
  },
  {
    id: "DIS-003",
    type_bn: "বন্যা",
    type_en: "Flood",
    name_bn: "২০২৫ হাওর বন্যা",
    name_en: "2025 Haor Flash Flood",
    alert_level: "moderate",
    start_date: "2025-04-10",
    end_date: "2025-05-15",
    affected_districts: [
      { name_bn: "সুনামগঞ্জ", name_en: "Sunamganj" },
      { name_bn: "হবিগঞ্জ", name_en: "Habiganj" },
      { name_bn: "কিশোরগঞ্জ", name_en: "Kishoreganj" },
      { name_bn: "নেত্রকোনা", name_en: "Netrokona" },
    ],
    affected_families: 95000,
    affected_people: 420000,
    shelters_opened: 180,
    evacuated: 195000,
    casualties: 8,
    relief_distributed_amount: 320000000,
    response_teams: 55,
    status: "closed",
    description_bn: "আগাম বন্যায় হাওর অঞ্চলের ধান ফসল সম্পূর্ণ নষ্ট হয়েছে। ক্ষতিগ্রস্ত কৃষকদের জন্য বিশেষ সহায়তা প্রদান করা হয়েছে।",
    description_en: "Flash floods destroyed paddy crops in the haor region. Special assistance provided to affected farmers.",
  },
];
