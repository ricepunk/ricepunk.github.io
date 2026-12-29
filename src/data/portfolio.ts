export type SkillIconName = 'hardware' | 'os' | 'infrastructure' | 'backend'

export interface SkillGroup {
  id: string
  index: string
  title: string
  focusLabel: 'Utama' | 'Tambahan'
  icon: SkillIconName
  description: string
  skills: string[]
}

export interface ExperienceItem {
  id: string
  company: string
  role: string
  period: string
  isCurrent?: boolean
  domain: string
  responsibilities: string[]
}

export interface EducationItem {
  institution: string
  program: string
  period: string
}

export type ProjectCategory =
  | 'IT Infrastructure'
  | 'Hardware & Troubleshooting'
  | 'System Deployment'
  | 'Backend Development'
  | 'DevOps'

export interface ProjectPlaceholder {
  id: string
  index: string
  title: string
  category: ProjectCategory
  summary: string
  scopePlaceholder: string
  toolsPlaceholder: string
  outcomePlaceholder: string
}

export interface PendingProfileLink {
  id: string
  label: string
  note: string
  url: string | null
}

export const PROFILE = {
  fullName: 'Gilang Erlangga Maulana',
  shortName: 'Gilang Erlangga',
  monogram: 'GE',
  primaryTitle: 'IT Technician | IT Infrastructure',
  additionalExpertise: 'Backend Development | DevOps',
  summary:
    'IT Technician dengan pengalaman dalam troubleshooting hardware dan software, perbaikan komputer dan laptop, diagnosa hardware, penggantian komponen, instalasi sistem, serta pemeliharaan perangkat. Terbiasa menangani berbagai permasalahan hardware dan software, menganalisis kendala teknis, dan memastikan perangkat beroperasi secara optimal. Juga memiliki pengetahuan dan pengalaman tambahan di bidang Backend Development, DevOps, dan administrasi server.',
  email: 'gilangermau@gmail.com',
  phoneDisplay: '+62 851 5609 4104',
  phoneHref: '+6285156094104',
} as const

export const NAV_ITEMS = [
  { id: 'about', label: 'Tentang' },
  { id: 'expertise', label: 'Keahlian' },
  { id: 'experience', label: 'Pengalaman' },
  { id: 'projects', label: 'Proyek' },
  { id: 'contact', label: 'Kontak' },
] as const

export const ABOUT_PARAGRAPHS = [
  'Saya mengawali karier di bidang rekayasa perangkat lunak selama tiga tahun di Delta sebagai Lead Developer, membangun dan memelihara sistem backend berbasis Node.js dan TypeScript, layanan real-time WebSocket, serta basis data SQL dan NoSQL. Pengalaman tersebut melatih saya menangani gangguan teknis secara sistematis: mereproduksi masalah, menelusuri akar penyebab, mengisolasi lapisan yang bermasalah, dan memverifikasi perbaikan.',
  'Dalam dua tahun terakhir, saya menerapkan pola pikir troubleshooting yang sistematis tersebut ke pekerjaan langsung sebagai IT Technician dan IT Infrastructure di Haltio Computer dan saat ini di Marco IT Solution. Sehari-hari, saya mendiagnosa dan memperbaiki komputer, laptop, serta printer, mengganti komponen, melakukan pemulihan data, menangani troubleshooting CCTV, dan memelihara sistem operasi serta lingkungan perangkat lunak.',
  'Dipadukan dengan latar belakang Teknik Elektronika Industri dari SMKN 2 Garut, kombinasi kompetensi praktis hardware dan pemahaman backend/Linux memungkinkan saya mendukung perangkat secara andal di level fisik sekaligus memahami cara kerja sistem operasi, jaringan, dan server di baliknya.',
] as const

export const PROFILE_FACTS = [
  { label: 'Posisi Saat Ini', value: 'IT Technician — Marco IT Solution' },
  { label: 'Fokus Utama', value: 'Perbaikan Hardware, Diagnosa & IT Infrastructure' },
  { label: 'Latar Belakang Tambahan', value: 'Backend Development & DevOps' },
  { label: 'Pendidikan', value: 'SMKN 2 Garut (2014 – 2017)' },
  { label: 'Jurusan', value: 'Teknik Elektronika Industri' },
] as const

export const WORKING_APPROACH = [
  { step: '01', label: 'Diagnosa', detail: 'Memeriksa gejala pada lapisan hardware maupun software.' },
  { step: '02', label: 'Isolasi', detail: 'Mempersempit komponen, driver, atau konfigurasi yang bermasalah.' },
  { step: '03', label: 'Perbaikan', detail: 'Mengganti komponen, memasang ulang sistem, atau memperbaiki kendala software.' },
  { step: '04', label: 'Pemeliharaan', detail: 'Memverifikasi stabilitas dan menjaga perangkat beroperasi optimal.' },
] as const

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'hardware-repair',
    index: '01',
    title: 'Hardware & Perbaikan',
    focusLabel: 'Utama',
    icon: 'hardware',
    description:
      'Diagnosa langsung laptop dan desktop, penggantian komponen, upgrade, perakitan PC, dan pemulihan data.',
    skills: [
      'Troubleshooting Laptop & PC',
      'Diagnosa Hardware',
      'Penggantian Komponen',
      'Perawatan Laptop',
      'Upgrade RAM & Storage',
      'Perakitan PC',
      'Pemulihan Data',
    ],
  },
  {
    id: 'os-software',
    index: '02',
    title: 'Sistem Operasi & Software',
    focusLabel: 'Utama',
    icon: 'os',
    description:
      'Instalasi sistem operasi yang bersih, konfigurasi driver, lingkungan Linux, dan pemeliharaan sistem.',
    skills: [
      'Instalasi Windows',
      'Troubleshooting Windows',
      'Administrasi Linux',
      'Instalasi Driver & Software',
      'Pemeliharaan Sistem',
    ],
  },
  {
    id: 'it-infrastructure',
    index: '03',
    title: 'IT Infrastructure',
    focusLabel: 'Utama',
    icon: 'infrastructure',
    description:
      'Dasar jaringan, administrasi server Linux, serta alur deployment berbasis container.',
    skills: [
      'Jaringan Dasar',
      'Administrasi Server',
      'Docker & Deployment',
      'Lingkungan Linux',
    ],
  },
  {
    id: 'backend-development',
    index: '04',
    title: 'Backend Development',
    focusLabel: 'Tambahan',
    icon: 'backend',
    description:
      'Pengalaman pendukung dalam pengembangan sistem server-side, API, komunikasi real-time, dan basis data.',
    skills: [
      'Node.js',
      'TypeScript',
      'Pengembangan REST API',
      'WebSocket',
      'Basis Data SQL & NoSQL',
      'Arsitektur Backend',
    ],
  },
]

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'marco-it-solution',
    company: 'Marco IT Solution',
    role: 'IT Technician',
    period: '2025 – Sekarang',
    isCurrent: true,
    domain: 'Perbaikan Hardware & Perangkat',
    responsibilities: [
      'Diagnosa, troubleshooting, dan perbaikan hardware serta software untuk komputer dan laptop.',
      'Penggantian dan upgrade komponen hardware.',
      'Instalasi sistem operasi dan aplikasi.',
      'Penggantian komponen laptop, termasuk LCD, keyboard, baterai, engsel, dan komponen lainnya.',
    ],
  },
  {
    id: 'haltio-computer',
    company: 'Haltio Computer',
    role: 'IT Technician',
    period: '2024 – 2025',
    domain: 'Perbaikan, Perawatan & CCTV',
    responsibilities: [
      'Troubleshooting hardware dan software untuk komputer, laptop, dan printer.',
      'Instalasi sistem operasi, driver, dan aplikasi.',
      'Perakitan PC, upgrade hardware, dan penggantian komponen.',
      'Pemulihan data dan perawatan perangkat.',
      'Instalasi dan troubleshooting CCTV.',
    ],
  },
  {
    id: 'delta',
    company: 'Delta',
    role: 'Lead Developer',
    period: '2021 – 2024',
    domain: 'Backend & Rekayasa Sistem',
    responsibilities: [
      'Pengembangan dan pemeliharaan sistem backend menggunakan Node.js dan TypeScript.',
      'Perancangan arsitektur aplikasi dan integrasi WebSocket untuk komunikasi real-time.',
      'Pengelolaan basis data SQL dan NoSQL, termasuk perancangan skema, indexing, dan optimasi query.',
      'Pengembangan tools internal, debugging, dan optimasi performa sistem.',
    ],
  },
]

export const EDUCATION: EducationItem = {
  institution: 'SMKN 2 Garut',
  program: 'Teknik Elektronika Industri',
  period: '2014 – 2017',
}

export const PROJECT_CATEGORIES: Array<'Semua' | ProjectCategory> = [
  'Semua',
  'IT Infrastructure',
  'Hardware & Troubleshooting',
  'System Deployment',
  'Backend Development',
  'DevOps',
]

export const PROJECT_PLACEHOLDERS: ProjectPlaceholder[] = [
  {
    id: 'placeholder-infra',
    index: 'P-01',
    title: 'Slot Studi Kasus IT Infrastructure',
    category: 'IT Infrastructure',
    summary:
      'Disiapkan untuk studi kasus nyata terkait jaringan, setup server, atau pemeliharaan infrastruktur setelah dokumentasi tersedia.',
    scopePlaceholder: 'Akan ditambahkan (misalnya: tata letak jaringan, setup server, atau cakupan perangkat)',
    toolsPlaceholder: 'Akan ditambahkan (misalnya: Linux, perangkat jaringan, tools monitoring)',
    outcomePlaceholder: 'Akan ditambahkan dengan detail yang terverifikasi',
  },
  {
    id: 'placeholder-hardware',
    index: 'P-02',
    title: 'Slot Log Hardware & Troubleshooting',
    category: 'Hardware & Troubleshooting',
    summary:
      'Disiapkan untuk dokumentasi perbaikan laptop/PC, diagnosa, penggantian komponen, atau pemulihan data.',
    scopePlaceholder: 'Akan ditambahkan (misalnya: gejala kerusakan, langkah diagnosa, komponen yang diganti)',
    toolsPlaceholder: 'Akan ditambahkan (misalnya: diagnosa hardware, modul pengganti)',
    outcomePlaceholder: 'Akan ditambahkan dengan detail yang terverifikasi',
  },
  {
    id: 'placeholder-deployment',
    index: 'P-03',
    title: 'Slot Studi Kasus System Deployment',
    category: 'System Deployment',
    summary:
      'Disiapkan untuk dokumentasi instalasi sistem operasi, penyiapan workstation, atau deployment aplikasi.',
    scopePlaceholder: 'Akan ditambahkan (misalnya: kebutuhan lingkungan dan proses penerapan)',
    toolsPlaceholder: 'Akan ditambahkan (misalnya: Windows, Linux, stack driver/software)',
    outcomePlaceholder: 'Akan ditambahkan dengan detail yang terverifikasi',
  },
  {
    id: 'placeholder-backend',
    index: 'P-04',
    title: 'Slot Proyek Backend Development',
    category: 'Backend Development',
    summary:
      'Disiapkan untuk dokumentasi proyek Node.js, TypeScript, REST API, WebSocket, atau arsitektur basis data yang siap dipublikasikan.',
    scopePlaceholder: 'Akan ditambahkan (misalnya: peran layanan, desain API atau skema database)',
    toolsPlaceholder: 'Akan ditambahkan (misalnya: Node.js, TypeScript, SQL/NoSQL, WebSocket)',
    outcomePlaceholder: 'Akan ditambahkan dengan detail yang terverifikasi',
  },
  {
    id: 'placeholder-devops',
    index: 'P-05',
    title: 'Slot Alur Kerja DevOps & Server',
    category: 'DevOps',
    summary:
      'Disiapkan untuk dokumentasi containerization dengan Docker, administrasi server Linux, atau alur deployment.',
    scopePlaceholder: 'Akan ditambahkan (misalnya: alur deployment atau lingkungan server)',
    toolsPlaceholder: 'Akan ditambahkan (misalnya: Docker, Linux, tooling server)',
    outcomePlaceholder: 'Akan ditambahkan dengan detail yang terverifikasi',
  },
]

// Ganti `url: null` dengan URL profil Anda yang sebenarnya saat sudah siap.
export const PROFESSIONAL_LINKS: PendingProfileLink[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    note: 'URL profil belum ditambahkan',
    url: null,
  },
  {
    id: 'github',
    label: 'GitHub',
    note: 'URL profil belum ditambahkan',
    url: null,
  },
  {
    id: 'resume',
    label: 'CV / Resume PDF',
    note: 'Tautan dokumen belum ditambahkan',
    url: null,
  },
]
