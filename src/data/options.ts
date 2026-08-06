export interface OptionItem {
  id: string;
  label: string;
  description?: string;
  icon?: string;
  badge?: string;
  category?: string;
}

export const BUYER_TYPES: OptionItem[] = [
  {
    id: 'Anak',
    label: 'Anak / Si Manja',
    description: 'Untuk pemakanan, tumbesaran, dan kesihatan anak tersayang',
    icon: '👶',
    badge: 'Pilihan Popular'
  },
  {
    id: 'Diri sendiri',
    label: 'Diri Sendiri / Dewasa',
    description: 'Untuk ibu hamil, menyusu, tenaga harian atau kesihatan am',
    icon: '🤰',
    badge: 'Ibu & Dewasa'
  }
];

export const CHILD_GOALS: OptionItem[] = [
  {
    id: 'Anak ada isu pemakanan / pertumbuhan',
    label: 'Anak ada isu pemakanan / pertumbuhan',
    description: 'Kurang berat, susah makan, atau isu tumbesaran',
    icon: '📈'
  },
  {
    id: 'Anak tak suka susu',
    label: 'Anak tak suka susu',
    description: 'Sering reject susu atau tidak berminat minum susu',
    icon: '🍼'
  },
  {
    id: 'Ibu bapa kali pertama nak beli susu',
    label: 'Ibu bapa kali pertama nak beli susu',
    description: 'Baru nak cari susu tepung penuh krim berkhasiat',
    icon: '✨'
  },
  {
    id: 'Nak wean-off (bercerai susu)',
    label: 'Nak wean-off (bercerai susu)',
    description: 'Latihan transisi bercerai susu badan ke susu tepung',
    icon: '🌿'
  }
];

export const EATING_GROWTH_OPTIONS: OptionItem[] = [
  {
    id: 'Susah nak makan',
    label: 'Susah nak makan',
    description: 'Picky eater, memilih makanan, atau tiada selera',
    icon: '🍲'
  },
  {
    id: 'Suka minum susu',
    label: 'Suka minum susu',
    description: 'Kerap minta susu tetapi kurang selera nasi/makanan',
    icon: '🍼'
  },
  {
    id: 'Kurang berat badan',
    label: 'Kurang berat badan',
    description: 'Berat susah naik atau di bawah graf pertumbuhan',
    icon: '⚖️'
  },
  {
    id: 'Anak bangun malam minta susu',
    label: 'Anak bangun malam minta susu',
    description: 'Sering terbangun malam minta botol susu',
    icon: '🌙'
  }
];

export const ADULT_GOALS: OptionItem[] = [
  {
    id: 'Hamil',
    label: 'Hamil',
    description: 'Nutrisi penting untuk ibu dan kandungan',
    icon: '🤰'
  },
  {
    id: 'Menyusu',
    label: 'Menyusu',
    description: 'Tingkatkan kualiti & pekatkan susu badan',
    icon: '🤱'
  },
  {
    id: 'Hamil + menyusu',
    label: 'Hamil + menyusu',
    description: 'Keperluan tenaga berganda untuk ibu gigih',
    icon: '💕'
  },
  {
    id: 'Lain-lain',
    label: 'Lain-lain',
    description: 'Tujuan kesihatan am atau tenaga harian',
    icon: '✏️'
  }
];

export const CHILD_AGE_OPTIONS: OptionItem[] = [
  { id: '1 - 2 Tahun', label: '1 - 2 Tahun', icon: '🍼' },
  { id: '3 - 4 Tahun', label: '3 - 4 Tahun', icon: '🧸' },
  { id: '5 - 6 Tahun', label: '5 - 6 Tahun', icon: '🎒' },
  { id: '7 Tahun ke atas', label: '7 Tahun ke atas', icon: '📚' },
  { id: 'Bawah 1 Tahun (Konsultasi)', label: 'Bawah 1 Tahun (Hanya Susu Badan/Syor Doktor)', icon: '👶' }
];

export const MILK_TYPES: OptionItem[] = [
  { id: 'Susu formula', label: 'Susu Formula', icon: '🥛' },
  { id: 'Susu lembu', label: 'Susu Lembu', icon: '🐮' },
  { id: 'Susu kambing', label: 'Susu Kambing', icon: '🐐' },
  { id: 'Susu badan', label: 'Susu Badan', icon: '🤱' },
  { id: 'Lain-lain', label: 'Lain-lain / Campuran', icon: '✏️' }
];

export const MILK_FREQUENCY_OPTIONS: OptionItem[] = [
  { id: '3x sehari', label: '3x sehari', icon: '🥛' },
  { id: '4-5x sehari', label: '4-5x sehari', icon: '🍼' },
  { id: 'Lebih 6x sehari', label: 'Lebih 6x sehari', icon: '⚡' },
  { id: 'Lain-lain', label: 'Nyatakan berapa anggaran...', icon: '✏️' }
];

export const FLAVOR_PREFERENCES: OptionItem[] = [
  { id: 'Perisa Asli (Plain Milk)', label: 'Asli / Plain (Penuh Krim)', icon: '🥛' },
  { id: 'Coklat', label: 'Coklat (Malt & Koko)', icon: '🍫' },
  { id: 'Kurma / Madu', label: 'Kurma / Manis Semulajadi', icon: '🌴' },
  { id: 'Suka Semua Perisa', label: 'Suka Semua Perisa', icon: '😋' },
  { id: 'Susah Cakap / Belum Tahu', label: 'Belum Tahu / Pilih-pilih', icon: '❓' }
];

export const ADULT_STATUS_OPTIONS: OptionItem[] = [
  { id: 'Hamil', label: 'Hamil', icon: '🤰' },
  { id: 'Menyusu', label: 'Menyusu', icon: '🤱' },
  { id: 'Hamil + menyusu', label: 'Hamil & Menyusu', icon: '💕' },
  { id: 'Dewasa Umum / Warga Emas', label: 'Dewasa Umum / Warga Emas', icon: '☕' },
  { id: 'Lain-lain', label: 'Lain-lain', icon: '✏️' }
];

export const ADULT_ISSUES: OptionItem[] = [
  { id: 'Kejang otot', label: 'Kejang Otot / Lenguh Badan', icon: '🦴' },
  { id: 'Susah nak tidur malam', label: 'Susah Nak Tidur Malam', icon: '🌙' },
  { id: 'Mudah Letih / Tiada Tenaga', label: 'Mudah Letih & Tiada Tenaga', icon: '⚡' },
  { id: 'Lain-lain', label: 'Lain-lain', icon: '✏️' },
  { id: 'Tiada', label: 'Tiada Masalah Khas', icon: '✅' }
];

export const SYMPTOMS_OPTIONS: OptionItem[] = [
  { id: 'Sembelit', label: 'Sembelit (Najis Keras)', icon: '💩', description: 'Susah nak membuang' },
  { id: 'Najis cair', label: 'Najis Cair', icon: '💧', description: 'Kerap buang air cair' },
  { id: 'Kembung / kolik', label: 'Kembung / Kolik', icon: '💨', description: 'Perut berangin & menangis' },
  { id: 'Alahan', label: 'Alahan (Allergy)', icon: '🌸', description: 'Sensitif susu lembu tertentu' },
  { id: 'Ekzema', label: 'Ekzema / Gatal Kulit', icon: '✨', description: 'Masalah kulit' },
  { id: 'Kahak', label: 'Kahak', icon: '🫁', description: 'Dada berkahak' },
  { id: 'Tiada', label: 'Tiada Sebarang Isu Di Atas', icon: '✅', description: 'Kesihatan baik & lancar' }
];

export const PUREMIL_INFO = {
  shopUrl: 'https://susupuremil.com/khas/',
  websiteUrl: 'https://susupuremil.com/khas/',
  whatsappNumber: '601162978696',
  whatsappUrl: 'https://wa.me/601162978696',
  tagline: 'Susu Tepung Penuh Krim Berkhasiat Tanpa Gula Tambahan',
  advantages: [
    '100% Susu Tepung Penuh Krim Tulen',
    'Tanpa Tambahan Gula & Minyak Sawit',
    'Kaya Kalsium, Protein & DHA Semulajadi',
    'Mesra Perut & Mudah Dihadam'
  ]
};
