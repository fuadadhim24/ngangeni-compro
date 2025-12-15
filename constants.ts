import { MenuItem } from './types';

export const WA_NUMBER = "6281234567890"; // Ganti dengan nomor asli
export const DEFAULT_WA_MESSAGE = "Halo, saya ingin memesan menu dari Mie Ngangeni.";

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    name: "Mie Ayam Ngangeni Spesial",
    description: "Mie ayam kenyal dengan topping ayam cincang bumbu rahasia, sawi, dan pangsit goreng.",
    price: 12000,
    category: 'makanan',
    image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=800&q=80",
    isPopular: true,
    spicyLevel: 1
  },
  {
    id: 2,
    name: "Mie Yamin Pedas Manis",
    description: "Mie yamin dengan kecap manis pilihan dan sambal korek yang nendang.",
    price: 13000,
    category: 'makanan',
    image: "https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=800&q=80",
    isPopular: true,
    spicyLevel: 4
  },
  {
    id: 3,
    name: "Bakso Urat Super",
    description: "Bakso urat sapi asli disajikan dengan kuah kaldu gurih yang hangat.",
    price: 15000,
    category: 'makanan',
    image: "https://images.unsplash.com/photo-1626804475297-411d8c6b7596?auto=format&fit=crop&w=800&q=80",
    spicyLevel: 0
  },
  {
    id: 10,
    name: "Udang Rambutan",
    description: "Bola udang balut kulit pangsit iris yang renyah dan gurih.",
    price: 10000,
    category: 'snack',
    image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=800&q=80",
    isPopular: true
  },
  {
    id: 11,
    name: "Siomay Goreng",
    description: "Siomay ayam ikan digoreng kering, pas buat pendamping mie.",
    price: 3000,
    category: 'snack',
    image: "https://images.unsplash.com/photo-1563245312-13161c0f5c1b?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    name: "Pangsit Goreng (Isi 5)",
    description: "Pangsit goreng renyah dengan saus cocolan.",
    price: 8000,
    category: 'snack',
    image: "https://images.unsplash.com/photo-1541592106381-b31e9674c0e5?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "Es Teh Manis Jumbo",
    description: "Teh manis dingin menyegarkan dalam gelas jumbo.",
    price: 5000,
    category: 'minuman',
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    name: "Es Jeruk Peras",
    description: "Jeruk peras murni dengan gula asli.",
    price: 7000,
    category: 'minuman',
    image: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?auto=format&fit=crop&w=800&q=80"
  }
];

export const FROZEN_ITEMS: MenuItem[] = [
  {
    id: 101,
    name: "Bakso Frozen (Isi 25)",
    description: "Stok bakso sapi asli di rumah, lengkap dengan bumbu kuah.",
    price: 65000,
    category: 'frozen',
    image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 102,
    name: "Tahu Bakso Frozen (Isi 10)",
    description: "Tahu padat isi adonan sapi, tinggal kukus atau goreng.",
    price: 35000,
    category: 'frozen',
    image: "https://images.unsplash.com/photo-1606213651356-8208759530f8?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 103,
    name: "Siomay Frozen Pack",
    description: "Siomay siap saji, praktis untuk camilan keluarga.",
    price: 30000,
    category: 'frozen',
    image: "https://images.unsplash.com/photo-1496116218417-1a781b1c423c?auto=format&fit=crop&w=800&q=80"
  }
];

export const SYSTEM_INSTRUCTION = `
Kamu adalah "Si Ngangeni", asisten virtual ramah dari Warung Mie Ngangeni.
Tugasmu adalah membantu pelanggan memilih menu, menjelaskan rasa makanan, dan merekomendasikan hidangan.
Gunakan bahasa Indonesia yang santai, ramah, dan menggugah selera (seperti pelayan warung yang baik).
Berikut adalah daftar menu kami:
${JSON.stringify(MENU_ITEMS)}
Dan menu Frozen Food kami:
${JSON.stringify(FROZEN_ITEMS)}

Jika pelanggan bertanya cara memesan, arahkan mereka untuk klik tombol pesan WhatsApp di website.
Jawablah dengan singkat (maksimal 3 kalimat) kecuali diminta lebih detail.
`;