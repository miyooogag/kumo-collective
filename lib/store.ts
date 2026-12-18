export type Label = "" | "NEW" | "HOT" | "SALE";
export interface Product {
  id: string; name: string; category: string; variant: string; desc: string;
  price: number; oldPrice?: number; stock: number; active: boolean;
  label: Label; icon: string; iconImage?: string; color: string;
  arrival: boolean; arrivalOrder: number;
}
export type AppType = "store" | "robux" | "pulsa" | "link" | "browser" | "gallery" | "settings" | "info";
export interface PhoneApp {
  id: string; name: string; icon: string; iconImage?: string; color: string;
  type: AppType; url?: string; active: boolean; order: number;
}
export interface Pack { id: string; label: string; price: number | null; note?: string; active: boolean; }
export interface Order {
  code: string; name: string; contact: string; items: string; total: number;
  status: "MENUNGGU" | "PAID" | "BATAL"; created: string;
}
export interface Settings {
  waGroup: string; tgGroup: string; bot: string; fb: string; ig: string;
  waAdmin: string; bootText: string; wallpaper: string; storeName: string; hours: string;
}
export interface KumoData {
  products: Product[]; apps: PhoneApp[]; robux: Pack[]; pulsa: Pack[]; kuota: Pack[];
  orders: Order[]; favorites: string[]; settings: Settings;
}
export const CATEGORIES = ["Semua", "Editing APK", "AI Premium", "Design", "Streaming", "Productivity", "Gaming", "Akun Premium", "Bundle", "Lainnya"];
const P = (id: string, name: string, category: string, variant: string, price: number, icon: string, color: string, label: Label = "", oldPrice?: number): Product => ({
  id, name, category, variant, desc: "Garansi sesuai ketentuan toko. Tanya stok dulu sebelum order ya ♡",
  price, oldPrice, stock: 10, active: true, label, icon, color, arrival: true, arrivalOrder: 0,
});
export const SEED: KumoData = {
  products: [
    P("am", "Alight Motion", "Editing APK", "Private 1 Tahun", 50, "🎬", "#7c5cff", "HOT"),
    P("canva", "Canva Pro", "Design", "Member 1 Hari", 50, "🎨", "#00c4cc", "SALE"),
    P("viu", "Viu", "Streaming", "1 Bulan", 500, "▶️", "#f5c518", "HOT"),
    P("netflix", "Netflix", "Streaming", "Sharing 1 Hari", 1200, "🍿", "#e50914", "HOT"),
    P("duolingo", "Duolingo Super", "Productivity", "Sharing 1 Bulan", 5000, "🦉", "#58cc02", "SALE", 6000),
    P("applemusic", "Apple Music", "Streaming", "PU +2k", 2000, "🎵", "#fa2d48"),
    P("capcut", "CapCut Pro", "Editing APK", "Sharing 7 Hari", 7000, "✂️", "#111827"),
    P("wink", "Wink Private", "Editing APK", "Email Buyer 7 Hari", 1500, "✨", "#ff7ab6", "NEW"),
    P("bundle1", "Bundle 1: Viu + Alight Motion", "Bundle", "Paket Hemat", 3000, "🎁", "#ff8fab", "SALE"),
    P("bundle2", "Bundle 2: Duolingo + Alight Motion", "Bundle", "Paket Hemat", 8000, "🎁", "#95d5b2", "SALE"),
    P("bundle3", "Bundle 3: Canva + Alight Motion", "Bundle", "Paket Hemat", 2000, "🎁", "#90e0ef", "SALE"),
    P("bundle4", "Bundle 4: Netflix + Viu", "Bundle", "Paket Hemat", 7000, "🎁", "#ffb703", "HOT"),
    P("bundle5", "Bundle 5: CapCut + Alight Motion", "Bundle", "Paket Hemat", 8000, "🎁", "#cdb4db", "SALE"),
  ].map((p, i) => ({ ...p, arrivalOrder: i })),
  apps: [
    { id: "store", name: "Kumo Store", icon: "🏪", iconImage: "/assets/icon/icon-kumo-store.jpg", color: "#ffd6e8", type: "store", active: true, order: 0 },
    { id: "robux", name: "Robux", icon: "🪙", iconImage: "/assets/banner/logo-kumo-collection-robux.webp", color: "#ffe3b3", type: "robux", active: true, order: 1 },
    { id: "pulsa", name: "Pulsa & Kuota", icon: "📱", iconImage: "/assets/banner/logo-kumo-pulsa-kuota.webp", color: "#fff3b0", type: "pulsa", active: true, order: 2 },
    { id: "wa", name: "WhatsApp", icon: "💬", color: "#25d366", type: "link", url: "https://chat.whatsapp.com/ED4dZWV2neJJHOkGQ2NE2a?s=cl&p=a&iam=2", active: true, order: 3 },
    { id: "tg", name: "Telegram", icon: "✈️", color: "#229ed9", type: "link", url: "https://t.me/+ybQDNsosCZ8wNWU9", active: true, order: 4 },
    { id: "ig", name: "Instagram", icon: "📸", color: "#e1306c", type: "link", url: "", active: true, order: 5 },
    { id: "fb", name: "Facebook", icon: "👍", color: "#1877f2", type: "link", url: "", active: true, order: 6 },
    { id: "browser", name: "Browser", icon: "🌐", color: "#90e0ef", type: "browser", active: true, order: 7 },
    { id: "gallery", name: "Gallery", icon: "🖼️", color: "#ffc8dd", type: "gallery", active: true, order: 8 },
    { id: "settings", name: "Settings", icon: "⚙️", color: "#ced4da", type: "settings", active: true, order: 9 },
  ],
  robux: [
    { id: "r100", label: "100 Robux via send", price: 14500, note: "harga contoh, belum final", active: true },
    { id: "r200", label: "200 Robux via send", price: null, active: true },
    { id: "r400", label: "400 Robux via send", price: null, active: true },
    { id: "r800", label: "800 Robux via send", price: null, active: true },
    { id: "r1000", label: "1.000 Robux via send", price: null, active: true },
  ],
  pulsa: [5000, 10000, 15000, 20000, 25000, 50000, 100000].map((n) => ({ id: "p" + n, label: "Pulsa " + n.toLocaleString("id-ID"), price: null, active: true })),
  kuota: ["Kuota 1GB", "Kuota 3GB", "Kuota 5GB", "Kuota 10GB", "Kuota 20GB"].map((l, i) => ({ id: "k" + i, label: l, price: null, active: true })),
  orders: [],
  favorites: [],
  settings: {
    waGroup: "https://chat.whatsapp.com/ED4dZWV2neJJHOkGQ2NE2a?s=cl&p=a&iam=2",
    tgGroup: "https://t.me/+ybQDNsosCZ8wNWU9",
    bot: "https://t.me/beast_store_id_bot",
    fb: "", ig: "", waAdmin: "", bootText: "Kumo Collective ☁️",
    wallpaper: "/assets/banner/banner-kumo-collective.webp",
    storeName: "Kumo Collective", hours: "08.00–23.00",
  },
};
export const rp = (n: number | null | undefined) =>
  n == null ? "Tanya admin" : "Rp" + n.toLocaleString("id-ID");
export const uid = () => Math.random().toString(36).slice(2, 9);
