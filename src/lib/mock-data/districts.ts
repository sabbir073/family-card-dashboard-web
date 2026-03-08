export interface District {
  id: string;
  name_bn: string;
  name_en: string;
  division_bn: string;
  division_en: string;
  population: number;
  area_sq_km: number;
}

/** All 64 districts of Bangladesh with division mapping. */
export const districts: District[] = [
  // Dhaka Division
  { id: "d01", name_bn: "ঢাকা", name_en: "Dhaka", division_bn: "ঢাকা", division_en: "Dhaka", population: 14540000, area_sq_km: 1463 },
  { id: "d02", name_bn: "গাজীপুর", name_en: "Gazipur", division_bn: "ঢাকা", division_en: "Dhaka", population: 5030000, area_sq_km: 1741 },
  { id: "d03", name_bn: "নারায়ণগঞ্জ", name_en: "Narayanganj", division_bn: "ঢাকা", division_en: "Dhaka", population: 3610000, area_sq_km: 684 },
  { id: "d04", name_bn: "টাঙ্গাইল", name_en: "Tangail", division_bn: "ঢাকা", division_en: "Dhaka", population: 3850000, area_sq_km: 3414 },
  { id: "d05", name_bn: "কিশোরগঞ্জ", name_en: "Kishoreganj", division_bn: "ঢাকা", division_en: "Dhaka", population: 3150000, area_sq_km: 2689 },
  { id: "d06", name_bn: "মানিকগঞ্জ", name_en: "Manikganj", division_bn: "ঢাকা", division_en: "Dhaka", population: 1580000, area_sq_km: 1379 },
  { id: "d07", name_bn: "মুন্সীগঞ্জ", name_en: "Munshiganj", division_bn: "ঢাকা", division_en: "Dhaka", population: 1620000, area_sq_km: 955 },
  { id: "d08", name_bn: "নরসিংদী", name_en: "Narsingdi", division_bn: "ঢাকা", division_en: "Dhaka", population: 2490000, area_sq_km: 1141 },
  { id: "d09", name_bn: "ফরিদপুর", name_en: "Faridpur", division_bn: "ঢাকা", division_en: "Dhaka", population: 2060000, area_sq_km: 2073 },
  { id: "d10", name_bn: "গোপালগঞ্জ", name_en: "Gopalganj", division_bn: "ঢাকা", division_en: "Dhaka", population: 1290000, area_sq_km: 1490 },
  { id: "d11", name_bn: "মাদারীপুর", name_en: "Madaripur", division_bn: "ঢাকা", division_en: "Dhaka", population: 1220000, area_sq_km: 1145 },
  { id: "d12", name_bn: "রাজবাড়ী", name_en: "Rajbari", division_bn: "ঢাকা", division_en: "Dhaka", population: 1120000, area_sq_km: 1119 },
  { id: "d13", name_bn: "শরীয়তপুর", name_en: "Shariatpur", division_bn: "ঢাকা", division_en: "Dhaka", population: 1250000, area_sq_km: 1174 },

  // Chattogram Division
  { id: "d14", name_bn: "চট্টগ্রাম", name_en: "Chattogram", division_bn: "চট্টগ্রাম", division_en: "Chattogram", population: 8440000, area_sq_km: 5283 },
  { id: "d15", name_bn: "কক্সবাজার", name_en: "Cox's Bazar", division_bn: "চট্টগ্রাম", division_en: "Chattogram", population: 2690000, area_sq_km: 2492 },
  { id: "d16", name_bn: "কুমিল্লা", name_en: "Cumilla", division_bn: "চট্টগ্রাম", division_en: "Chattogram", population: 5880000, area_sq_km: 3085 },
  { id: "d17", name_bn: "ফেনী", name_en: "Feni", division_bn: "চট্টগ্রাম", division_en: "Chattogram", population: 1570000, area_sq_km: 928 },
  { id: "d18", name_bn: "লক্ষ্মীপুর", name_en: "Lakshmipur", division_bn: "চট্টগ্রাম", division_en: "Chattogram", population: 1870000, area_sq_km: 1456 },
  { id: "d19", name_bn: "নোয়াখালী", name_en: "Noakhali", division_bn: "চট্টগ্রাম", division_en: "Chattogram", population: 3680000, area_sq_km: 3601 },
  { id: "d20", name_bn: "ব্রাহ্মণবাড়িয়া", name_en: "Brahmanbaria", division_bn: "চট্টগ্রাম", division_en: "Chattogram", population: 3060000, area_sq_km: 1927 },
  { id: "d21", name_bn: "চাঁদপুর", name_en: "Chandpur", division_bn: "চট্টগ্রাম", division_en: "Chattogram", population: 2620000, area_sq_km: 1704 },
  { id: "d22", name_bn: "রাঙ্গামাটি", name_en: "Rangamati", division_bn: "চট্টগ্রাম", division_en: "Chattogram", population: 650000, area_sq_km: 6116 },
  { id: "d23", name_bn: "খাগড়াছড়ি", name_en: "Khagrachari", division_bn: "চট্টগ্রাম", division_en: "Chattogram", population: 710000, area_sq_km: 2700 },
  { id: "d24", name_bn: "বান্দরবান", name_en: "Bandarban", division_bn: "চট্টগ্রাম", division_en: "Chattogram", population: 460000, area_sq_km: 4479 },

  // Rajshahi Division
  { id: "d25", name_bn: "রাজশাহী", name_en: "Rajshahi", division_bn: "রাজশাহী", division_en: "Rajshahi", population: 2880000, area_sq_km: 2407 },
  { id: "d26", name_bn: "নাটোর", name_en: "Natore", division_bn: "রাজশাহী", division_en: "Rajshahi", population: 1860000, area_sq_km: 1746 },
  { id: "d27", name_bn: "নওগাঁ", name_en: "Naogaon", division_bn: "রাজশাহী", division_en: "Rajshahi", population: 2850000, area_sq_km: 3436 },
  { id: "d28", name_bn: "চাঁপাইনবাবগঞ্জ", name_en: "Chapainawabganj", division_bn: "রাজশাহী", division_en: "Rajshahi", population: 1810000, area_sq_km: 1702 },
  { id: "d29", name_bn: "পাবনা", name_en: "Pabna", division_bn: "রাজশাহী", division_en: "Rajshahi", population: 2730000, area_sq_km: 2372 },
  { id: "d30", name_bn: "সিরাজগঞ্জ", name_en: "Sirajganj", division_bn: "রাজশাহী", division_en: "Rajshahi", population: 3220000, area_sq_km: 2498 },
  { id: "d31", name_bn: "বগুড়া", name_en: "Bogura", division_bn: "রাজশাহী", division_en: "Rajshahi", population: 3790000, area_sq_km: 2898 },
  { id: "d32", name_bn: "জয়পুরহাট", name_en: "Joypurhat", division_bn: "রাজশাহী", division_en: "Rajshahi", population: 1010000, area_sq_km: 965 },

  // Khulna Division
  { id: "d33", name_bn: "খুলনা", name_en: "Khulna", division_bn: "খুলনা", division_en: "Khulna", population: 2580000, area_sq_km: 4395 },
  { id: "d34", name_bn: "বাগেরহাট", name_en: "Bagerhat", division_bn: "খুলনা", division_en: "Khulna", population: 1580000, area_sq_km: 3959 },
  { id: "d35", name_bn: "সাতক্ষীরা", name_en: "Satkhira", division_bn: "খুলনা", division_en: "Khulna", population: 2050000, area_sq_km: 3858 },
  { id: "d36", name_bn: "যশোর", name_en: "Jessore", division_bn: "খুলনা", division_en: "Khulna", population: 3030000, area_sq_km: 2567 },
  { id: "d37", name_bn: "মাগুরা", name_en: "Magura", division_bn: "খুলনা", division_en: "Khulna", population: 1010000, area_sq_km: 1039 },
  { id: "d38", name_bn: "নড়াইল", name_en: "Narail", division_bn: "খুলনা", division_en: "Khulna", population: 790000, area_sq_km: 990 },
  { id: "d39", name_bn: "কুষ্টিয়া", name_en: "Kushtia", division_bn: "খুলনা", division_en: "Khulna", population: 2080000, area_sq_km: 1621 },
  { id: "d40", name_bn: "চুয়াডাঙ্গা", name_en: "Chuadanga", division_bn: "খুলনা", division_en: "Khulna", population: 1220000, area_sq_km: 1157 },
  { id: "d41", name_bn: "মেহেরপুর", name_en: "Meherpur", division_bn: "খুলনা", division_en: "Khulna", population: 720000, area_sq_km: 716 },
  { id: "d42", name_bn: "ঝিনাইদহ", name_en: "Jhenaidah", division_bn: "খুলনা", division_en: "Khulna", population: 1900000, area_sq_km: 1961 },

  // Barisal Division
  { id: "d43", name_bn: "বরিশাল", name_en: "Barishal", division_bn: "বরিশাল", division_en: "Barishal", population: 2500000, area_sq_km: 2785 },
  { id: "d44", name_bn: "পটুয়াখালী", name_en: "Patuakhali", division_bn: "বরিশাল", division_en: "Barishal", population: 1660000, area_sq_km: 3221 },
  { id: "d45", name_bn: "ভোলা", name_en: "Bhola", division_bn: "বরিশাল", division_en: "Barishal", population: 1910000, area_sq_km: 3403 },
  { id: "d46", name_bn: "পিরোজপুর", name_en: "Pirojpur", division_bn: "বরিশাল", division_en: "Barishal", population: 1210000, area_sq_km: 1308 },
  { id: "d47", name_bn: "ঝালকাঠি", name_en: "Jhalokati", division_bn: "বরিশাল", division_en: "Barishal", population: 740000, area_sq_km: 749 },
  { id: "d48", name_bn: "বরগুনা", name_en: "Barguna", division_bn: "বরিশাল", division_en: "Barishal", population: 1010000, area_sq_km: 1831 },

  // Sylhet Division
  { id: "d49", name_bn: "সিলেট", name_en: "Sylhet", division_bn: "সিলেট", division_en: "Sylhet", population: 3600000, area_sq_km: 3490 },
  { id: "d50", name_bn: "মৌলভীবাজার", name_en: "Moulvibazar", division_bn: "সিলেট", division_en: "Sylhet", population: 2050000, area_sq_km: 2799 },
  { id: "d51", name_bn: "হবিগঞ্জ", name_en: "Habiganj", division_bn: "সিলেট", division_en: "Sylhet", population: 2310000, area_sq_km: 2637 },
  { id: "d52", name_bn: "সুনামগঞ্জ", name_en: "Sunamganj", division_bn: "সিলেট", division_en: "Sylhet", population: 2650000, area_sq_km: 3670 },

  // Rangpur Division
  { id: "d53", name_bn: "রংপুর", name_en: "Rangpur", division_bn: "রংপুর", division_en: "Rangpur", population: 3150000, area_sq_km: 2311 },
  { id: "d54", name_bn: "দিনাজপুর", name_en: "Dinajpur", division_bn: "রংপুর", division_en: "Rangpur", population: 3260000, area_sq_km: 3444 },
  { id: "d55", name_bn: "কুড়িগ্রাম", name_en: "Kurigram", division_bn: "রংপুর", division_en: "Rangpur", population: 2300000, area_sq_km: 2296 },
  { id: "d56", name_bn: "গাইবান্ধা", name_en: "Gaibandha", division_bn: "রংপুর", division_en: "Rangpur", population: 2600000, area_sq_km: 2179 },
  { id: "d57", name_bn: "লালমনিরহাট", name_en: "Lalmonirhat", division_bn: "রংপুর", division_en: "Rangpur", population: 1340000, area_sq_km: 1241 },
  { id: "d58", name_bn: "নীলফামারী", name_en: "Nilphamari", division_bn: "রংপুর", division_en: "Rangpur", population: 1990000, area_sq_km: 1546 },
  { id: "d59", name_bn: "ঠাকুরগাঁও", name_en: "Thakurgaon", division_bn: "রংপুর", division_en: "Rangpur", population: 1510000, area_sq_km: 1810 },
  { id: "d60", name_bn: "পঞ্চগড়", name_en: "Panchagarh", division_bn: "রংপুর", division_en: "Rangpur", population: 1070000, area_sq_km: 1405 },

  // Mymensingh Division
  { id: "d61", name_bn: "ময়মনসিংহ", name_en: "Mymensingh", division_bn: "ময়মনসিংহ", division_en: "Mymensingh", population: 5630000, area_sq_km: 4363 },
  { id: "d62", name_bn: "জামালপুর", name_en: "Jamalpur", division_bn: "ময়মনসিংহ", division_en: "Mymensingh", population: 2580000, area_sq_km: 2032 },
  { id: "d63", name_bn: "শেরপুর", name_en: "Sherpur", division_bn: "ময়মনসিংহ", division_en: "Mymensingh", population: 1490000, area_sq_km: 1364 },
  { id: "d64", name_bn: "নেত্রকোনা", name_en: "Netrokona", division_bn: "ময়মনসিংহ", division_en: "Mymensingh", population: 2430000, area_sq_km: 2810 },
];

/** Unique divisions */
export const divisions = [
  { name_bn: "ঢাকা", name_en: "Dhaka" },
  { name_bn: "চট্টগ্রাম", name_en: "Chattogram" },
  { name_bn: "রাজশাহী", name_en: "Rajshahi" },
  { name_bn: "খুলনা", name_en: "Khulna" },
  { name_bn: "বরিশাল", name_en: "Barishal" },
  { name_bn: "সিলেট", name_en: "Sylhet" },
  { name_bn: "রংপুর", name_en: "Rangpur" },
  { name_bn: "ময়মনসিংহ", name_en: "Mymensingh" },
];

export function getDistrictsByDivision(divisionEn: string): District[] {
  return districts.filter((d) => d.division_en === divisionEn);
}
