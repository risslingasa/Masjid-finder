export type AmenityFilter =
  | "all"
  | "wudu"
  | "womens"
  | "aircon"
  | "jumuah";

export interface PrayerSchedule {
  fajr: string;
  dhuhr: string;
  asr: string;
  maghrib: string;
  isha: string;
  jumuah: string;
}

export interface Masjid {
  id: string;
  name: string;
  address: string;
  area: string;
  city: string;
  latitude: number;
  longitude: number;
  verified: boolean;
  isCommunityHub?: boolean;
  rating: number;
  reviewCount: number;
  highlightLabel: string;
  capacity: number;
  tags: string[];
  filterKeys: Exclude<AmenityFilter, "all">[];
  iqamah: PrayerSchedule;
}

export interface AreaOption {
  id: string;
  name: string;
  label: string;
  latitude: number;
  longitude: number;
}

export const DAVAO_DEL_NORTE_AREAS: AreaOption[] = [
  {
    id: "tagum-city",
    name: "Tagum City",
    label: "Tagum City (Provincial Capital)",
    latitude: 7.4479,
    longitude: 125.8078,
  },
  {
    id: "panabo-city",
    name: "Panabo City",
    label: "Panabo City",
    latitude: 7.3081,
    longitude: 125.6842,
  },
  {
    id: "samal-city",
    name: "Samal (IGACOS)",
    label: "Island Garden City of Samal",
    latitude: 7.0756,
    longitude: 125.7097,
  },
  {
    id: "carmen",
    name: "Carmen",
    label: "Carmen, Davao del Norte",
    latitude: 7.3592,
    longitude: 125.7069,
  },
  {
    id: "santo-tomas",
    name: "Santo Tomas",
    label: "Santo Tomas, Davao del Norte",
    latitude: 7.5297,
    longitude: 125.6228,
  },
  {
    id: "kapalong",
    name: "Kapalong",
    label: "Kapalong, Davao del Norte",
    latitude: 7.5853,
    longitude: 125.7039,
  },
  {
    id: "new-corella",
    name: "New Corella",
    label: "New Corella, Davao del Norte",
    latitude: 7.5867,
    longitude: 125.8236,
  },
  {
    id: "asuncion",
    name: "Asuncion",
    label: "Asuncion, Davao del Norte",
    latitude: 7.5425,
    longitude: 125.7547,
  },
  {
    id: "braulio-dujali",
    name: "Braulio E. Dujali",
    label: "Braulio E. Dujali, Davao del Norte",
    latitude: 7.4503,
    longitude: 125.6894,
  },
  {
    id: "san-isidro",
    name: "San Isidro",
    label: "San Isidro, Davao del Norte",
    latitude: 7.7244,
    longitude: 125.7383,
  },
  {
    id: "talaingod",
    name: "Talaingod",
    label: "Talaingod, Davao del Norte",
    latitude: 7.6489,
    longitude: 125.6164,
  },
];

export const PROVINCE_PRAYER_TIMES = [
  { name: "Fajr", adhan: "4:32 AM", iqamah: "4:50 AM", passed: true },
  { name: "Dhuhr", adhan: "11:46 AM", iqamah: "12:05 PM", passed: true },
  { name: "Asr", adhan: "3:18 PM", iqamah: "3:30 PM", current: true },
  { name: "Maghrib", adhan: "5:52 PM", iqamah: "5:57 PM", next: true },
  { name: "Isha", adhan: "7:02 PM", iqamah: "7:15 PM", passed: false },
];

export const SEED_MASJIDS: Masjid[] = [
  {
    id: "tagum-grand-islamic-center",
    name: "Tagum Grand Islamic Center & Masjid",
    address: "Purok Bayanihan, Magugpo East, Tagum City",
    area: "Magugpo East",
    city: "Tagum City",
    latitude: 7.4508,
    longitude: 125.8182,
    verified: true,
    isCommunityHub: true,
    rating: 4.9,
    reviewCount: 128,
    highlightLabel: "Qibla 291° Accurate",
    capacity: 1500,
    tags: [
      "Clean Wudu",
      "Women's Section",
      "1,500 Capacity",
      "Aircon Main Hall",
      "Jumu'ah Hub",
    ],
    filterKeys: ["wudu", "womens", "aircon", "jumuah"],
    iqamah: {
      fajr: "4:50 AM",
      dhuhr: "12:05 PM",
      asr: "3:30 PM",
      maghrib: "5:57 PM",
      isha: "7:15 PM",
      jumuah: "12:15 PM",
    },
  },
  {
    id: "masjid-darussalam-tagum",
    name: "Masjid Darussalam",
    address: "Purok Santol, Apokon Road, Tagum City",
    area: "Apokon",
    city: "Tagum City",
    latitude: 7.4382,
    longitude: 125.8208,
    verified: true,
    rating: 4.8,
    reviewCount: 64,
    highlightLabel: "Spacious Parking",
    capacity: 600,
    tags: [
      "Clean Wudu",
      "Madrasah Annex",
      "Motorcycle Parking",
      "600 Capacity",
    ],
    filterKeys: ["wudu", "jumuah"],
    iqamah: {
      fajr: "4:50 AM",
      dhuhr: "12:05 PM",
      asr: "3:30 PM",
      maghrib: "5:57 PM",
      isha: "7:15 PM",
      jumuah: "12:10 PM",
    },
  },
  {
    id: "masjid-al-noor-tagum",
    name: "Masjid Al-Noor (Highway)",
    address: "National Highway, Visayan Village, Tagum City",
    area: "Visayan Village",
    city: "Tagum City",
    latitude: 7.4339,
    longitude: 125.7985,
    verified: true,
    rating: 4.7,
    reviewCount: 42,
    highlightLabel: "Highway Accessible",
    capacity: 450,
    tags: [
      "Roadside",
      "Airconditioned Hall",
      "Women's Section",
      "450 Capacity",
    ],
    filterKeys: ["womens", "aircon"],
    iqamah: {
      fajr: "4:55 AM",
      dhuhr: "12:10 PM",
      asr: "3:35 PM",
      maghrib: "5:58 PM",
      isha: "7:20 PM",
      jumuah: "12:15 PM",
    },
  },
  {
    id: "masjid-al-rahma-tagum",
    name: "Masjid Al-Rahma",
    address: "Rizal Street, Magugpo Poblacion, Tagum City",
    area: "Magugpo Poblacion",
    city: "Tagum City",
    latitude: 7.4488,
    longitude: 125.8062,
    verified: true,
    rating: 4.8,
    reviewCount: 51,
    highlightLabel: "Central Market Area",
    capacity: 380,
    tags: ["Clean Wudu", "Women's Section", "Aircon", "380 Capacity"],
    filterKeys: ["wudu", "womens", "aircon"],
    iqamah: {
      fajr: "4:50 AM",
      dhuhr: "12:05 PM",
      asr: "3:30 PM",
      maghrib: "5:57 PM",
      isha: "7:15 PM",
      jumuah: "12:15 PM",
    },
  },
  {
    id: "panabo-grand-masjid",
    name: "Panabo City Grand Masjid",
    address: "Gredu, Panabo City, Davao del Norte",
    area: "Gredu",
    city: "Panabo City",
    latitude: 7.3095,
    longitude: 125.6821,
    verified: true,
    isCommunityHub: true,
    rating: 4.9,
    reviewCount: 95,
    highlightLabel: "Panabo Central Hub",
    capacity: 1100,
    tags: [
      "Clean Wudu",
      "Women's Section",
      "Aircon Main Hall",
      "Jumu'ah Hub",
      "1,100 Capacity",
    ],
    filterKeys: ["wudu", "womens", "aircon", "jumuah"],
    iqamah: {
      fajr: "4:50 AM",
      dhuhr: "12:05 PM",
      asr: "3:30 PM",
      maghrib: "5:57 PM",
      isha: "7:15 PM",
      jumuah: "12:15 PM",
    },
  },
  {
    id: "masjid-al-falah-panabo",
    name: "Masjid Al-Falah",
    address: "San Francisco, Panabo City, Davao del Norte",
    area: "San Francisco",
    city: "Panabo City",
    latitude: 7.3012,
    longitude: 125.6768,
    verified: true,
    rating: 4.7,
    reviewCount: 38,
    highlightLabel: "Near Public Market",
    capacity: 400,
    tags: ["Clean Wudu", "Women's Section", "400 Capacity"],
    filterKeys: ["wudu", "womens"],
    iqamah: {
      fajr: "4:52 AM",
      dhuhr: "12:08 PM",
      asr: "3:32 PM",
      maghrib: "5:57 PM",
      isha: "7:18 PM",
      jumuah: "12:15 PM",
    },
  },
  {
    id: "masjid-carmen-central",
    name: "Carmen Central Masjid",
    address: "Ising, Carmen, Davao del Norte",
    area: "Ising",
    city: "Carmen",
    latitude: 7.3605,
    longitude: 125.7058,
    verified: true,
    rating: 4.8,
    reviewCount: 47,
    highlightLabel: "Highway Accessible",
    capacity: 500,
    tags: ["Clean Wudu", "Jumu'ah Prayer", "Parking", "500 Capacity"],
    filterKeys: ["wudu", "jumuah"],
    iqamah: {
      fajr: "4:50 AM",
      dhuhr: "12:05 PM",
      asr: "3:30 PM",
      maghrib: "5:57 PM",
      isha: "7:15 PM",
      jumuah: "12:15 PM",
    },
  },
  {
    id: "masjid-santo-tomas",
    name: "Masjid Al-Taqwa Santo Tomas",
    address: "Tibal-og, Santo Tomas, Davao del Norte",
    area: "Tibal-og",
    city: "Santo Tomas",
    latitude: 7.5308,
    longitude: 125.6241,
    verified: true,
    rating: 4.7,
    reviewCount: 34,
    highlightLabel: "Town Center",
    capacity: 420,
    tags: ["Clean Wudu", "Women's Section", "Jumu'ah Prayer", "420 Capacity"],
    filterKeys: ["wudu", "womens", "jumuah"],
    iqamah: {
      fajr: "4:50 AM",
      dhuhr: "12:05 PM",
      asr: "3:30 PM",
      maghrib: "5:57 PM",
      isha: "7:15 PM",
      jumuah: "12:15 PM",
    },
  },
  {
    id: "samal-islamic-center",
    name: "Samal Island Islamic Center",
    address: "Peñaplata, Island Garden City of Samal, Davao del Norte",
    area: "Peñaplata",
    city: "Samal (IGACOS)",
    latitude: 7.0748,
    longitude: 125.7124,
    verified: true,
    rating: 4.8,
    reviewCount: 53,
    highlightLabel: "Samal Island Hub",
    capacity: 550,
    tags: ["Clean Wudu", "Women's Section", "Aircon", "Jumu'ah Hub"],
    filterKeys: ["wudu", "womens", "aircon", "jumuah"],
    iqamah: {
      fajr: "4:50 AM",
      dhuhr: "12:05 PM",
      asr: "3:30 PM",
      maghrib: "5:57 PM",
      isha: "7:15 PM",
      jumuah: "12:15 PM",
    },
  },
  {
    id: "masjid-kapalong",
    name: "Masjid Baitul Huda Kapalong",
    address: "Maniki, Kapalong, Davao del Norte",
    area: "Maniki",
    city: "Kapalong",
    latitude: 7.5844,
    longitude: 125.7052,
    verified: true,
    rating: 4.6,
    reviewCount: 28,
    highlightLabel: "Northern Davao del Norte",
    capacity: 350,
    tags: ["Clean Wudu", "Jumu'ah Prayer", "350 Capacity"],
    filterKeys: ["wudu", "jumuah"],
    iqamah: {
      fajr: "4:50 AM",
      dhuhr: "12:05 PM",
      asr: "3:30 PM",
      maghrib: "5:57 PM",
      isha: "7:15 PM",
      jumuah: "12:15 PM",
    },
  },
  {
    id: "masjid-asuncion",
    name: "Masjid Nurul Iman Asuncion",
    address: "Cambanogoy, Asuncion, Davao del Norte",
    area: "Cambanogoy",
    city: "Asuncion",
    latitude: 7.5432,
    longitude: 125.7556,
    verified: true,
    rating: 4.6,
    reviewCount: 22,
    highlightLabel: "Community Masjid",
    capacity: 300,
    tags: ["Clean Wudu", "Women's Section", "300 Capacity"],
    filterKeys: ["wudu", "womens"],
    iqamah: {
      fajr: "4:50 AM",
      dhuhr: "12:05 PM",
      asr: "3:30 PM",
      maghrib: "5:57 PM",
      isha: "7:15 PM",
      jumuah: "12:15 PM",
    },
  },
  {
    id: "masjid-new-corella",
    name: "Masjid Al-Hidayah New Corella",
    address: "Poblacion, New Corella, Davao del Norte",
    area: "Poblacion",
    city: "New Corella",
    latitude: 7.5858,
    longitude: 125.8224,
    verified: true,
    rating: 4.7,
    reviewCount: 19,
    highlightLabel: "Quiet Neighborhood",
    capacity: 260,
    tags: ["Clean Wudu", "Jumu'ah Prayer", "260 Capacity"],
    filterKeys: ["wudu", "jumuah"],
    iqamah: {
      fajr: "4:50 AM",
      dhuhr: "12:05 PM",
      asr: "3:30 PM",
      maghrib: "5:57 PM",
      isha: "7:15 PM",
      jumuah: "12:15 PM",
    },
  },
];

export function calculateDistanceKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}
