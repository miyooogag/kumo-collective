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
    { ...P("canva-pro-sharing-1b", "Canva pro", "Design", "sharing 1b", 600, "🎨", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1796987873204-845825dc-dec1-4709-8607-4a9d2b708417.jpg" },
    { ...P("canva-pro-sharing-2b", "Canva pro", "Design", "sharing 2b", 1000, "🎨", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1796987873204-845825dc-dec1-4709-8607-4a9d2b708417.jpg" },
    { ...P("canva-pro-sharing-1-tahun", "Canva pro", "Design", "sharing 1 tahun", 6000, "🎨", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1796987873204-845825dc-dec1-4709-8607-4a9d2b708417.jpg" },
    { ...P("canva-pro-admin-1-bulan", "Canva pro", "Design", "admin 1 bulan", 10000, "🎨", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1796987873204-845825dc-dec1-4709-8607-4a9d2b708417.jpg" },
    { ...P("capcut-pro-sharing-7d", "Capcut pro", "Editing APK", "sharing 7d", 7000, "✂️", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1796989687179-cc610530-24e3-4b81-8a9e-f8caa591663a.jpg" },
    { ...P("capcut-pro-privat-7d", "Capcut pro", "Editing APK", "privat 7d", 10000, "✂️", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1796989687179-cc610530-24e3-4b81-8a9e-f8caa591663a.jpg" },
    { ...P("capcut-pro-sharing-1b", "Capcut pro", "Editing APK", "sharing 1b", 18000, "✂️", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1796989687179-cc610530-24e3-4b81-8a9e-f8caa591663a.jpg" },
    { ...P("capcut-pro-private-1b", "Capcut pro", "Editing APK", "private 1b", 27000, "✂️", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1796989687179-cc610530-24e3-4b81-8a9e-f8caa591663a.jpg" },
    { ...P("alightmation-private-1y-acc-s", "alightmation", "Editing APK", "private 1y acc s", 300, "🎬", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1796990583351-09006c44-9d75-444f-a4cc-252e13c79a14.jpg" },
    { ...P("alightmation-private-1y-acc-b", "alightmation", "Editing APK", "private 1y acc b", 600, "🎬", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1796990583351-09006c44-9d75-444f-a4cc-252e13c79a14.jpg" },
    { ...P("disney-10u-1d", "Disney+", "Streaming", "10u -1d", 1500, "🏰", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1796989998921-3be505f3-c496-4746-9015-87eaa7f2a5e0.jpg" },
    { ...P("disney-6u-1d", "Disney+", "Streaming", "6u - 1d", 2500, "🏰", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1796989998921-3be505f3-c496-4746-9015-87eaa7f2a5e0.jpg" },
    { ...P("disney-10u-3d", "Disney+", "Streaming", "10u-3d", 3500, "🏰", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1796989998921-3be505f3-c496-4746-9015-87eaa7f2a5e0.jpg" },
    { ...P("disney-6u-3d", "Disney+", "Streaming", "6u-3d", 5000, "🏰", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1796989998921-3be505f3-c496-4746-9015-87eaa7f2a5e0.jpg" },
    { ...P("disney-10u-7d", "Disney+", "Streaming", "10u-7d", 6500, "🏰", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1796989998921-3be505f3-c496-4746-9015-87eaa7f2a5e0.jpg" },
    { ...P("disney-6u-7d", "Disney+", "Streaming", "6u-7d", 9000, "🏰", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1796989998921-3be505f3-c496-4746-9015-87eaa7f2a5e0.jpg" },
    { ...P("disney-10u-1b", "Disney+", "Streaming", "10u-1b", 20000, "🏰", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1796989998921-3be505f3-c496-4746-9015-87eaa7f2a5e0.jpg" },
    { ...P("disney-6u-1b", "Disney+", "Streaming", "6u-1b", 26000, "🏰", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1796989998921-3be505f3-c496-4746-9015-87eaa7f2a5e0.jpg" },
    { ...P("neflix-sharing-1-user-1-profil-1-day", "Neflix", "Streaming", "Sharing 1 user 1 profil — 1 day", 2000, "🍿", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1797042288740-c7699b30-a486-489e-8135-b5b88cb26a2d.jpg" },
    { ...P("neflix-sharing-2-user-1-profil-1-day", "Neflix", "Streaming", "Sharing 2 user 1 profil — 1 day", 2500, "🍿", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1797042288740-c7699b30-a486-489e-8135-b5b88cb26a2d.jpg" },
    { ...P("neflix-sharing-2-user-1-profil-3-day", "Neflix", "Streaming", "Sharing 2 user 1 profil — 3 day", 4000, "🍿", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1797042288740-c7699b30-a486-489e-8135-b5b88cb26a2d.jpg" },
    { ...P("neflix-sharing-1-user-1-profil-3-day", "Neflix", "Streaming", "Sharing 1 user 1 profil — 3 day", 4300, "🍿", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1797042288740-c7699b30-a486-489e-8135-b5b88cb26a2d.jpg" },
    { ...P("neflix-sharing-2-user-1-profil-7-day", "Neflix", "Streaming", "Sharing 2 user 1 profil — 7 day", 7000, "🍿", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1797042288740-c7699b30-a486-489e-8135-b5b88cb26a2d.jpg" },
    { ...P("neflix-sharing-1-user-1-profil-7-day", "Neflix", "Streaming", "Sharing 1 user 1 profil — 7 day", 7500, "🍿", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1797042288740-c7699b30-a486-489e-8135-b5b88cb26a2d.jpg" },
    { ...P("neflix-semipriv-7-day", "Neflix", "Streaming", "Semipriv — 7 day", 8800, "🍿", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1797042288740-c7699b30-a486-489e-8135-b5b88cb26a2d.jpg" },
    { ...P("neflix-sharing-2-user-1-profil-1-month", "Neflix", "Streaming", "Sharing 2 user 1 profil — 1 month", 10500, "🍿", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1797042288740-c7699b30-a486-489e-8135-b5b88cb26a2d.jpg" },
    { ...P("neflix-sharing-1-user-1-profil-1-month", "Neflix", "Streaming", "Sharing 1 user 1 profil — 1 month", 11000, "🍿", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1797042288740-c7699b30-a486-489e-8135-b5b88cb26a2d.jpg" },
    { ...P("neflix-semipriv-1-bulan", "Neflix", "Streaming", "Semipriv — 1 bulan", 17000, "🍿", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1797042288740-c7699b30-a486-489e-8135-b5b88cb26a2d.jpg" },
    { ...P("apple-music-pu-2k", "Apple Music", "Streaming", "PU +2k", 2000, "🎵", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1797043453511-ecd06d99-9830-4821-99ce-d1a5d6582bff.jpg" },
    { ...P("apple-music-famplan-1-bulan", "Apple Music", "Streaming", "Famplan 1 bulan", 6000, "🎵", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1797043453511-ecd06d99-9830-4821-99ce-d1a5d6582bff.jpg" },
    { ...P("apple-music-indplan-1-bulan", "Apple Music", "Streaming", "Indplan 1 bulan", 7000, "🎵", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1797043453511-ecd06d99-9830-4821-99ce-d1a5d6582bff.jpg" },
    { ...P("apple-music-famhead-1-bulan", "Apple Music", "Streaming", "Famhead 1 bulan", 9000, "🎵", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1797043453511-ecd06d99-9830-4821-99ce-d1a5d6582bff.jpg" },
    { ...P("apple-music-famplan-2-bulan-renew", "Apple Music", "Streaming", "Famplan 2 bulan (renew)", 11000, "🎵", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1797043453511-ecd06d99-9830-4821-99ce-d1a5d6582bff.jpg" },
    { ...P("duolingo-super-sharing-1-bulan", "Duolingo Super", "Productivity", "Sharing 1 bulan", 5000, "🦉", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1797044331338-3ac12adb-7f51-453a-88fd-ea7fa184df6f.jpg" },
    { ...P("duolingo-super-head-1-bulan", "Duolingo Super", "Productivity", "Head 1 bulan", 10000, "🦉", "#ffd6e8"), iconImage: "https://xpjsxkrmdegezsiiibwv.supabase.co/storage/v1/object/public/beast-images/product/1797044331338-3ac12adb-7f51-453a-88fd-ea7fa184df6f.jpg" },
    { ...P("prime-video-sharing-3-hari", "Prime Video", "Streaming", "Sharing 3 hari", 3500, "▶️", "#ffd6e8"), iconImage: "/products/prime-video.jpg" },
    { ...P("prime-video-sharing-7-hari", "Prime Video", "Streaming", "Sharing 7 hari", 4500, "▶️", "#ffd6e8"), iconImage: "/products/prime-video.jpg" },
    { ...P("prime-video-sharing-1-bulan", "Prime Video", "Streaming", "Sharing 1 bulan", 6000, "▶️", "#ffd6e8"), iconImage: "/products/prime-video.jpg" },
    { ...P("prime-video-private-1-bulan", "Prime Video", "Streaming", "Private 1 bulan", 12000, "▶️", "#ffd6e8"), iconImage: "/products/prime-video.jpg" },
    { ...P("bstation-sharing-1-bulan", "BStation", "Streaming", "Sharing 1 bulan", 7000, "📺", "#ffd6e8"), iconImage: "/products/bstation.jpg" },
    { ...P("bstation-sharing-3-bulan", "BStation", "Streaming", "Sharing 3 bulan", 9000, "📺", "#ffd6e8"), iconImage: "/products/bstation.jpg" },
    { ...P("bstation-sharing-1-tahun", "BStation", "Streaming", "Sharing 1 tahun", 11000, "📺", "#ffd6e8"), iconImage: "/products/bstation.jpg" },
    { ...P("bstation-private-1-bulan", "BStation", "Streaming", "Private 1 bulan", 35000, "📺", "#ffd6e8"), iconImage: "/products/bstation.jpg" },
    { ...P("hbo-standart-sharing-1-bulan", "HBO Standart", "Streaming", "Sharing 1 bulan", 14000, "🎞️", "#ffd6e8"), iconImage: "/products/hbo.jpg" },
    { ...P("iqiyi-sharing-1-bulan-premium", "iQIYI", "Streaming", "Sharing 1 bulan premium", 8000, "🍿", "#ffd6e8"), iconImage: "/products/iqiyi.jpg" },
    { ...P("iqiyi-sharing-3-bulan-premium", "iQIYI", "Streaming", "Sharing 3 bulan premium", 10000, "🍿", "#ffd6e8"), iconImage: "/products/iqiyi.jpg" },
    { ...P("iqiyi-sharing-1-tahun-premium", "iQIYI", "Streaming", "Sharing 1 tahun premium", 18000, "🍿", "#ffd6e8"), iconImage: "/products/iqiyi.jpg" },
    { ...P("iqiyi-private-1-bulan-standar", "iQIYI", "Streaming", "Private 1 bulan standar", 33000, "🍿", "#ffd6e8"), iconImage: "/products/iqiyi.jpg" },
    { ...P("iqiyi-private-1-bulan-premium", "iQIYI", "Streaming", "Private 1 bulan premium", 35000, "🍿", "#ffd6e8"), iconImage: "/products/iqiyi.jpg" },
    { ...P("viu-premium-private-1-bulan", "Viu Premium", "Streaming", "Private 1 bulan", 4000, "▶️", "#ffd6e8"), iconImage: "/products/viu.jpg" },
    { ...P("viu-premium-private-3-bulan", "Viu Premium", "Streaming", "Private 3 bulan", 6000, "▶️", "#ffd6e8"), iconImage: "/products/viu.jpg" },
    { ...P("viu-premium-private-1-tahun", "Viu Premium", "Streaming", "Private 1 tahun", 8000, "▶️", "#ffd6e8"), iconImage: "/products/viu.jpg" },
    { ...P("loklok-sharing-1-bulan-4u-basic", "Loklok", "Streaming", "Sharing 1 bulan 4u basic", 17000, "📺", "#ffd6e8"), iconImage: "/products/loklok.png" },
    { ...P("loklok-sharing-1-bulan-4u-standart", "Loklok", "Streaming", "Sharing 1 bulan 4u standart", 20000, "📺", "#ffd6e8"), iconImage: "/products/loklok.png" },
    { ...P("loklok-private-1-bulan-basic", "Loklok", "Streaming", "Private 1 bulan basic", 50000, "📺", "#ffd6e8"), iconImage: "/products/loklok.png" },
    { ...P("loklok-private-1-bulan-standart", "Loklok", "Streaming", "Private 1 bulan standart", 67000, "📺", "#ffd6e8"), iconImage: "/products/loklok.png" },
    { ...P("wetv-sharing-6u-1-bulan", "WeTV", "Streaming", "Sharing 6u 1 bulan", 10000, "📺", "#ffd6e8"), iconImage: "/products/wetv.jpg" },
    { ...P("wetv-sharing-3u-anlim-1-bulan", "WeTV", "Streaming", "Sharing 3u anlim 1 bulan", 15000, "📺", "#ffd6e8"), iconImage: "/products/wetv.jpg" },
    { ...P("wetv-private-1-bulan", "WeTV", "Streaming", "Private 1 bulan", 35000, "📺", "#ffd6e8"), iconImage: "/products/wetv.jpg" },
    { ...P("vidio-platinum-sharing-2u-1-bulan-mobile", "Vidio Platinum", "Streaming", "Sharing 2u 1 bulan (mobile)", 19000, "📺", "#ffd6e8"), iconImage: "/products/vidio.jpg" },
    { ...P("vidio-platinum-sharing-2u-1-bulan-all-dev", "Vidio Platinum", "Streaming", "Sharing 2u 1 bulan (all dev)", 24000, "📺", "#ffd6e8"), iconImage: "/products/vidio.jpg" },
    { ...P("vidio-platinum-private-1-bulan-mobile", "Vidio Platinum", "Streaming", "Private 1 bulan (mobile)", 35000, "📺", "#ffd6e8"), iconImage: "/products/vidio.jpg" },
    { ...P("vidio-platinum-private-1-bulan-all-dev", "Vidio Platinum", "Streaming", "Private 1 bulan (all dev)", 47000, "📺", "#ffd6e8"), iconImage: "/products/vidio.jpg" },
    { ...P("youtube-premium-famplan-1-bulan", "YouTube Premium", "Streaming", "Famplan 1 bulan", 5000, "▶️", "#ffd6e8"), iconImage: "/products/youtube.jpg" },
    { ...P("youtube-premium-indplan-fullgar-1-bulan-acc-c", "YouTube Premium", "Streaming", "Indplan fullgar 1 bulan acc c", 8000, "▶️", "#ffd6e8"), iconImage: "/products/youtube.jpg" },
    { ...P("youtube-premium-famplan-2-bulan", "YouTube Premium", "Streaming", "Famplan 2 bulan", 9000, "▶️", "#ffd6e8"), iconImage: "/products/youtube.jpg" },
    { ...P("youtube-premium-famhead-1-bulan", "YouTube Premium", "Streaming", "Famhead 1 bulan", 9000, "▶️", "#ffd6e8"), iconImage: "/products/youtube.jpg" },
    { ...P("youtube-premium-famhead-acc-s", "YouTube Premium", "Streaming", "Famhead acc s", 13000, "▶️", "#ffd6e8"), iconImage: "/products/youtube.jpg" },
    { ...P("youtube-premium-indplan-fullgar-1-bulan-acc-s", "YouTube Premium", "Streaming", "Indplan fullgar 1 bulan acc s", 15000, "▶️", "#ffd6e8"), iconImage: "/products/youtube.jpg" },
    { ...P("youtube-premium-mixplan-3-bulan", "YouTube Premium", "Streaming", "Mixplan 3 bulan", 16000, "▶️", "#ffd6e8"), iconImage: "/products/youtube.jpg" },
    { ...P("youtube-premium-mixplan-3-bulan-acc-s", "YouTube Premium", "Streaming", "Mixplan 3 bulan acc s", 21000, "▶️", "#ffd6e8"), iconImage: "/products/youtube.jpg" },
    { ...P("youku-sharing-1-bulan", "Youku", "Streaming", "Sharing 1 bulan", 7000, "📺", "#ffd6e8"), iconImage: "/products/youku.jpg" },
    { ...P("youku-sharing-3-bulan", "Youku", "Streaming", "Sharing 3 bulan", 10000, "📺", "#ffd6e8"), iconImage: "/products/youku.jpg" },
    { ...P("youku-sharing-1-tahun", "Youku", "Streaming", "Sharing 1 tahun", 15000, "📺", "#ffd6e8"), iconImage: "/products/youku.jpg" },
    { ...P("chatgpt-sharing-1-bulan-go-5u", "ChatGPT", "AI Premium", "Sharing 1 bulan Go 5u", 16000, "🤖", "#ffd6e8"), iconImage: "/products/chatgpt.jpg" },
    { ...P("chatgpt-sharing-1-bulan-plus-5u", "ChatGPT", "AI Premium", "Sharing 1 bulan Plus 5u", 35000, "🤖", "#ffd6e8"), iconImage: "/products/chatgpt.jpg" },
    { ...P("chatgpt-private-1-bulan-go", "ChatGPT", "AI Premium", "Private 1 bulan Go", 63000, "🤖", "#ffd6e8"), iconImage: "/products/chatgpt.jpg" },
    { ...P("chatgpt-private-1-bulan-plus", "ChatGPT", "AI Premium", "Private 1 bulan Plus", 110000, "🤖", "#ffd6e8"), iconImage: "/products/chatgpt.jpg" },
    { ...P("picsart-sharing-1-bulan", "Picsart", "Editing APK", "Sharing 1 bulan", 6000, "🖌️", "#ffd6e8"), iconImage: "/products/picsart.jpg" },
    { ...P("picsart-private-1-bulan", "Picsart", "Editing APK", "Private 1 bulan", 11000, "🖌️", "#ffd6e8"), iconImage: "/products/picsart.jpg" },
    { ...P("getcontact-private-1-bulan", "GetContact", "Productivity", "Private 1 bulan", 12000, "📇", "#ffd6e8"), iconImage: "/products/getcontact.jpg" },
    P("bundle1", "Bundle 1: Viu + Alight Motion", "Bundle", "Paket Hemat", 3000, "🎁", "#ff8fab", "SALE"),
    P("bundle2", "Bundle 2: Duolingo + Alight Motion", "Bundle", "Paket Hemat", 8000, "🎁", "#ff8fab", "SALE"),
    P("bundle3", "Bundle 3: Canva + Alight Motion", "Bundle", "Paket Hemat", 2000, "🎁", "#ff8fab", "SALE"),
    P("bundle4", "Bundle 4: Netflix + Viu", "Bundle", "Paket Hemat", 7000, "🎁", "#ff8fab", "SALE"),
    P("bundle5", "Bundle 5: CapCut + Alight Motion", "Bundle", "Paket Hemat", 8000, "🎁", "#ff8fab", "SALE"),
  ].map((p, i) => ({ ...p, arrivalOrder: i })),
  apps: [
    { id: "store", name: "Kumo Store", icon: "🏪", iconImage: "/assets/icon/icon-kumo-store.png", color: "#ffd6e8", type: "store", active: true, order: 0 },
    { id: "robux", name: "Robux", icon: "🪙", iconImage: "/assets/icon/icon-robux.png", color: "#ffe3b3", type: "robux", active: true, order: 1 },
    { id: "pulsa", name: "Pulsa & Kuota", icon: "📱", iconImage: "/assets/icon/icon-pulsa.png", color: "#fff3b0", type: "pulsa", active: true, order: 2 },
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
    fb: "", ig: "", waAdmin: "6281533278757", bootText: "Kumo Collective ☁️",
    wallpaper: "/assets/banner/banner-kumo-collective.webp",
    storeName: "Kumo Collective", hours: "08.00–23.00",
  },
};
export const rp = (n: number | null | undefined) =>
  n == null ? "Tanya admin" : "Rp" + n.toLocaleString("id-ID");
export const uid = () => Math.random().toString(36).slice(2, 9);
