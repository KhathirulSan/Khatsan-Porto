// src/data/content.js
export const PROFILE = {
  name: "Khathirul Ihsan",
  role: "Informatics Student · Frontend Enthusiast",
  bio:
    "Mahasiswa S1 Teknik Informatika Universitas Pancasila. Tertarik pada React, UI/UX, dan automasi sederhana. Aktif mengerjakan proyek kecil untuk belajar dan membangun portofolio.",
  email: "mailto:paturihsan0@gmail.com",
  phone: "+62 857-8070-1665",
  location: "Cileungsi, Indonesia",
  cv: "/cv.pdf",
  social: {
    github: "https://github.com/KhathirulSan",
    linkedin: "https://www.linkedin.com/in/khathirul-ihsan//",
  },
};

export const SKILLS = [
  "React","JavaScript/TypeScript","Tailwind CSS","HTML5/CSS3",
  "Node.js (dasar)","REST API","Git & GitHub","Python (otomasi dasar)","Figma","Linux & CLI",
];

export const PROJECTS = [
  {
    title: "Portfolio Website",
    desc: "Situs portofolio responsif dengan React + Tailwind, dark mode, dan animasi halus.",
    stack: ["React","Tailwind","Framer Motion"],
    link: "#",
    repo: "#",
    image: "https://images.unsplash.com/photo-1526378722484-bd91ca387e72?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Admin Dashboard Mini",
    desc: "Dashboard ringan dengan tabel, filter, dan grafik sederhana untuk latihan CRUD.",
    stack: ["React","Tailwind"],
    link: "#",
    repo: "#",
    image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Batch Tool: Network Helper",
    desc: "Kumpulan skrip Windows batch untuk cek ping, speedtest, dan tweak TTL (edukasi).",
    stack: ["Batch","CLI"],
    link: "#",
    repo: "#",
    image: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1200&auto=format&fit=crop",
  },
];

export const EXPERIENCES = [
  {
    role: "Asisten Laboratorium (Freelance)",
    org: "Kampus / Komunitas",
    period: "2024 – Sekarang",
    points: [
      "Membantu praktikum pemrograman dasar & algoritma.",
      "Membimbing pembuatan proyek mini dengan Git.",
    ],
  },
  {
    role: "Shopee Admin (Freelance)",
    org: "UMKM Lokal",
    period: "2023",
    points: [
      "Input produk, optimasi judul/desk, dan respon chat dasar.",
      "Komunikasi rapi dan manajemen waktu yang baik.",
    ],
  },
];

export const CERTS = [
  { name: "Belajar Dasar Pemrograman Web", by: "Dicoding", year: "2024" },
  { name: "Responsive Web Design", by: "freeCodeCamp", year: "2023" },
];
