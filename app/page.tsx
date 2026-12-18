"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { CATEGORIES, KumoData, Pack, PhoneApp, Product, SEED, rp, uid } from "@/lib/store";

const KEY = "kumo-collective-v8";
type PhoneState = "off" | "boot" | "lock" | "home" | "app" | "loading";
interface CartItem { productId: string; qty: number; }

export default function Home() {
  const [data, setData] = useState<KumoData>(SEED);
  const [loaded, setLoaded] = useState(false);
  const [owner, setOwner] = useState(false);
  const [arrivalIdx, setArrivalIdx] = useState(0);
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("Semua");
  const [sort, setSort] = useState("populer");
  const [maxPrice, setMaxPrice] = useState(100000);
  const [detail, setDetail] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [checkout, setCheckout] = useState(false);
  const [phone, setPhone] = useState<PhoneState>("off");
  const [currentApp, setCurrentApp] = useState<PhoneApp | null>(null);
  const [storeTab, setStoreTab] = useState("Beranda");
  const [toast, setToast] = useState("");
  const [catalogCat, setCatalogCat] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        // Data lama menyimpan waAdmin kosong, yang membuat tombol order
        // jatuh ke link grup tanpa format chat. Isi nomor owner default.
        if (!saved?.settings?.waAdmin) saved.settings = { ...SEED.settings, ...saved.settings, waAdmin: SEED.settings.waAdmin };
        setData({ ...SEED, ...saved });
      }
    } catch {}
    if (new URLSearchParams(location.search).get("owner") === "1") setOwner(true);
    setLoaded(true);
  }, []);
  useEffect(() => { if (loaded) localStorage.setItem(KEY, JSON.stringify(data)); }, [data, loaded]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(""), 2600); return () => clearTimeout(t); }, [toast]);

  const products = data.products.filter((p) => p.active);
  const arrival = products.filter((p) => p.arrival).sort((a, b) => a.arrivalOrder - b.arrivalOrder);
  const current = arrival.length ? arrival[arrivalIdx % arrival.length] : null;
  useEffect(() => {
    if (arrival.length < 2) return;
    const t = setInterval(() => setArrivalIdx((i) => i + 1), 4200);
    return () => clearInterval(t);
  }, [arrival.length]);

  const catalog = useMemo(() => {
    let list = products.filter((p) =>
      (cat === "Semua" || p.category === cat) && p.price <= maxPrice &&
      (p.name + p.variant + p.category).toLowerCase().includes(query.toLowerCase()));
    if (sort === "murah") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "mahal") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "terbaru") list = [...list].reverse();
    return list;
  }, [data, cat, query, sort, maxPrice]);

  const cartTotal = cart.reduce((s, c) => s + (data.products.find((p) => p.id === c.productId)?.price || 0) * c.qty, 0);
  const addCart = (p: Product) => {
    setCart((c) => { const f = c.find((x) => x.productId === p.id); return f ? c.map((x) => x.productId === p.id ? { ...x, qty: x.qty + 1 } : x) : [...c, { productId: p.id, qty: 1 }]; });
    setToast(p.name + " masuk keranjang ♡");
  };
  const toggleFav = (id: string) => setData((d) => ({ ...d, favorites: d.favorites.includes(id) ? d.favorites.filter((f) => f !== id) : [...d.favorites, id] }));
  const mascotFor = (p: Product | null) => !p ? "wave" : p.stock <= 0 ? "cry" : p.label === "HOT" ? "star" : p.label === "SALE" ? "wink" : p.category === "Bundle" ? "heart" : "wave";
  const bubbleFor = (p: Product | null) => !p ? "halo ♡" : p.stock <= 0 ? "stok habis 🥲" : p.label === "HOT" ? "wah, HOT!" : p.label === "SALE" ? "SALE, gas!" : p.category === "Bundle" ? "paket hemat ♡" : "baru datang!";

  const powerOn = () => { setPhone("boot"); setTimeout(() => setPhone("lock"), 1900); };
  const openApp = (app: PhoneApp) => {
    setCurrentApp(app);
    if (app.type === "robux" || app.type === "pulsa") { setPhone("loading"); setTimeout(() => setPhone("app"), 1500); }
    else setPhone("app");
  };

  return (
    <main className="checker min-h-screen p-2 sm:p-4">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border-4 border-[#ffb3c6] p-3 shadow-[0_18px_50px_rgba(200,90,140,.35)] sm:p-5" style={{ backgroundImage: "linear-gradient(rgba(255,244,250,.78), rgba(255,244,250,.78)), url(/assets/mentahan/background-kue-stroberi.jpg)", backgroundSize: "cover", backgroundPosition: "center" }}>
        <span className="pointer-events-none absolute -top-3 left-6 text-3xl anim-floaty">🌙</span>
        <span className="pointer-events-none absolute -top-2 right-10 text-2xl anim-sparkle">⭐</span>
        <span className="pointer-events-none absolute bottom-4 left-3 text-2xl">💎</span>
        <header className="mb-3 flex flex-wrap items-center gap-2">
          <img src="/assets/banner/banner-kumo-collective.webp" alt="Kumo Collective" className="h-14 w-auto rounded-2xl border-2 border-white object-cover shadow" />
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-extrabold leading-none text-[#7b2d8b] sm:text-3xl">Kumo Collective ☁️</h1>
            <p className="text-sm font-bold text-[#9d6bc2]">APK premium • Robux • Pulsa &amp; Kuota — buka {data.settings.hours} WIB, bayar DANA</p>
          </div>
          <button onClick={() => setCheckout(true)} className="rounded-full bg-[#ff8fab] px-4 py-2 font-extrabold text-white shadow hover:bg-[#ff7096]">🛒 Keranjang ({cart.reduce((s, c) => s + c.qty, 0)})</button>
          <button onClick={() => setOwner(true)} className="rounded-full bg-[#7b2d8b] px-4 py-2 font-extrabold text-white shadow hover:bg-[#5e1f6b]">👑 Panel Owner</button>
        </header>

        <div className="grid gap-4 lg:grid-cols-[1.25fr_.85fr]">
          <section className="order-2 flex min-w-0 flex-col gap-4 lg:order-1">
            {/* APK Arrival */}
            <div className="cake relative overflow-hidden rounded-[1.6rem] border-4 border-white p-4 shadow-inner">
              <div className="mb-1 flex items-center justify-between">
                <h2 className="rounded-full bg-white/85 px-3 py-1 text-lg font-extrabold text-[#c9184a] shadow">✈️ APK Arrival</h2>
                <span className="rounded-full bg-[#ff8fab] px-2 py-0.5 text-xs font-extrabold text-white">produk baru datang!</span>
              </div>
              {current ? (
                <div key={current.id} className="relative flex items-center gap-3 pr-24 sm:pr-36">
                  <span className="absolute left-16 top-0 anim-sparkle text-xl">✨</span>
                  <span className="absolute bottom-2 left-40 anim-sparkle text-lg" style={{ animationDelay: ".5s" }}>✨</span>
                  <div className="anim-drop">
                    <ProductIcon p={current} size={92} />
                  </div>
                  <div className="min-w-0 anim-fadeup">
                    {current.label && <span className="rounded-full bg-[#ff477e] px-2 py-0.5 text-xs font-extrabold text-white">{current.label}</span>}
                    <h3 className="truncate text-xl font-extrabold text-[#590d22] sm:text-2xl">{current.name}</h3>
                    <p className="text-sm font-bold text-[#a4133c]">{current.variant} • stok {current.stock > 0 ? current.stock : "habis"}</p>
                    <p className="text-lg font-extrabold text-[#c9184a]">
                      {current.oldPrice && <s className="mr-2 text-sm text-gray-500">{rp(current.oldPrice)}</s>}{rp(current.price)}
                      {current.oldPrice && <span className="ml-2 rounded-full bg-[#ffccd5] px-2 text-xs">-{Math.round((1 - current.price / current.oldPrice) * 100)}%</span>}
                    </p>
                    <div className="mt-1 flex gap-2">
                      <button onClick={() => setDetail(current)} className="rounded-full bg-white px-3 py-1 font-extrabold text-[#c9184a] shadow">Detail</button>
                      <button disabled={current.stock <= 0} onClick={() => addCart(current)} className="rounded-full bg-[#ff477e] px-4 py-1 font-extrabold text-white shadow disabled:opacity-40">Beli</button>
                    </div>
                  </div>
                  <div className="absolute bottom-0 right-0 w-24 text-center sm:w-32">
                    <div className="mx-auto mb-0 w-fit rounded-2xl bg-white px-2 py-0.5 text-xs font-extrabold text-[#c9184a] shadow">{bubbleFor(current)}</div>
                    <img src={`/assets/mascot/${mascotFor(current)}.png`} alt="Maskot Kumo" className="anim-floaty mx-auto w-full drop-shadow-lg transition-opacity duration-300" />
                  </div>
                </div>
              ) : <p className="font-bold">Belum ada produk Arrival.</p>}
              <div className="mt-2 flex items-center justify-center gap-2">
                <button aria-label="Produk sebelumnya" onClick={() => setArrivalIdx((i) => i - 1)} className="rounded-full bg-white px-3 font-extrabold shadow">‹</button>
                {arrival.map((p, i) => <button key={p.id} aria-label={"Arrival " + p.name} onClick={() => setArrivalIdx(i)} className={`h-2.5 w-2.5 rounded-full ${i === arrivalIdx % Math.max(arrival.length, 1) ? "bg-[#ff477e]" : "bg-white"}`} />)}
                <button aria-label="Produk berikutnya" onClick={() => setArrivalIdx((i) => i + 1)} className="rounded-full bg-white px-3 font-extrabold shadow">›</button>
              </div>
            </div>

            {/* Katalog */}
            <div className="cake rounded-[1.6rem] border-4 border-white p-4 shadow-inner">
              <h2 className="mb-2 w-fit rounded-full bg-white/85 px-3 py-1 text-lg font-extrabold text-[#c9184a] shadow">🍓 Katalog APK</h2>
              <div className="mb-2 flex flex-wrap gap-2">
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="🔍 Cari APK…" className="min-w-40 flex-1 rounded-full border-2 border-[#ffb3c6] bg-white/95 px-4 py-2 font-bold" />
                <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-full border-2 border-[#ffb3c6] bg-white px-3 py-2 font-bold">
                  <option value="populer">Terlaris</option><option value="murah">Termurah</option><option value="mahal">Termahal</option><option value="terbaru">Terbaru</option>
                </select>
                <label className="flex items-center gap-1 rounded-full bg-white/90 px-3 py-2 text-sm font-bold">Maks {rp(maxPrice)}
                  <input type="range" min={50} max={20000} step={50} value={Math.min(maxPrice, 20000)} onChange={(e) => setMaxPrice(+e.target.value)} className="w-20 accent-[#ff477e]" />
                </label>
              </div>
              <div className="no-scrollbar mb-3 flex gap-1.5 overflow-x-auto pb-1">
                {CATEGORIES.map((c) => <button key={c} onClick={() => setCat(c)} className={`whitespace-nowrap rounded-full px-3 py-1 text-sm font-extrabold shadow ${cat === c ? "bg-[#ff477e] text-white" : "bg-white/90 text-[#a4133c]"}`}>{c}</button>)}
              </div>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {[...new Set<string>(catalog.map((p) => p.name))].map((name) => {
                  const items = catalog.filter((p) => p.name === name);
                  const first = items[0];
                  const min = Math.min(...items.map((p) => p.price));
                  return (
                  <article key={name} className="relative rounded-3xl border-2 border-white bg-white/90 p-3 shadow transition hover:-translate-y-0.5">
                    {first.label && <span className="absolute left-2 top-2 z-10 rounded-full bg-[#ff477e] px-2 text-[11px] font-extrabold text-white">{first.label}</span>}
                    <ProductIcon p={first} size={58} />
                    <h3 className="mt-1 line-clamp-2 min-h-10 font-extrabold leading-tight text-[#590d22]">{name}</h3>
                    <p className="text-xs font-bold text-gray-500">{items.length} pilihan jenis</p>
                    <p className="font-extrabold text-[#c9184a]">mulai {rp(min)}</p>
                    <button onClick={() => setCatalogCat(name)} className="mt-1 w-full rounded-full bg-[#ff477e] py-1.5 text-sm font-extrabold text-white">Lihat Jenisnya ›</button>
                  </article>);
                })}
                {!catalog.length && <p className="col-span-full rounded-2xl bg-white/85 p-4 text-center font-bold">Nggak ketemu 🥲 coba kata lain ya.</p>}
              </div>
            </div>
            <div className="rotate-[-1deg] rounded-xl bg-[#fff3b0] p-3 font-bold shadow">
              📝 Catatan: tanya stok dulu ya ♡ Bayar DANA manual, pesanan diproses jam {data.settings.hours} WIB.
              <span className="ml-2"><a className="underline" href={data.settings.tgGroup} target="_blank">Grup Telegram</a> • <a className="underline" href={data.settings.waGroup} target="_blank">Grup WhatsApp</a> • <a className="underline" href={data.settings.bot} target="_blank">Bot Order</a></span>
            </div>
          </section>

          {/* HP virtual */}
          <section className="order-1 flex justify-center lg:order-2 lg:sticky lg:top-4 lg:self-start">
            <Phone data={data} phone={phone} setPhone={setPhone} powerOn={powerOn} currentApp={currentApp} openApp={openApp}
              cart={cart} addCart={addCart} setDetail={setDetail} setCheckout={setCheckout} storeTab={storeTab} setStoreTab={setStoreTab}
              toggleFav={toggleFav} setData={setData} setToast={setToast} />
          </section>
        </div>
        <footer className="mt-3 text-center text-sm font-bold text-[#9d6bc2]">Kumo Collective ☁️ dibuat dengan ♡ • <button className="underline" onClick={() => setOwner(true)}>Panel Owner</button></footer>
      </div>

      {catalogCat && (
        <div className="fixed inset-0 z-[65] flex items-end justify-center bg-[#3b2350]/60 p-2 sm:items-center" onClick={() => setCatalogCat(null)}>
          <div className="anim-slidein max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-[1.8rem] border-4 border-white bg-[#fff8fc] p-4 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-2 flex items-center justify-between">
              <button onClick={() => setCatalogCat(null)} className="rounded-full bg-[#ffe5ec] px-3 py-1 font-extrabold text-[#c9184a]">‹ Kembali</button>
              <h3 className="text-lg font-extrabold text-[#7b2d8b]">{catalogCat}</h3><span className="w-20" />
            </div>
            <div className="grid gap-2">
              {data.products.filter((p) => p.active && p.name === catalogCat).map((p) => (
                <div key={p.id} className="flex items-center gap-3 rounded-3xl bg-white p-3 shadow-sm">
                  <ProductIcon p={p} size={50} />
                  <div className="min-w-0 flex-1">
                    <p className="font-extrabold leading-tight text-[#590d22]">{p.variant}</p>
                    <p className="text-xs font-bold text-gray-500">stok {p.stock > 0 ? p.stock : "habis"}</p>
                    <p className="font-extrabold text-[#c9184a]">{rp(p.price)}</p>
                  </div>
                  <div className="grid gap-1.5">
                    <button onClick={() => setDetail(p)} className="rounded-full bg-[#ffe5ec] px-3 py-1 text-sm font-extrabold text-[#c9184a]">Detail</button>
                    <button disabled={p.stock <= 0} onClick={() => addCart(p)} className="rounded-full bg-[#ff477e] px-3 py-1 text-sm font-extrabold text-white disabled:opacity-40">Beli</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      {detail && <DetailModal data={data} p={detail} close={() => setDetail(null)} addCart={addCart} fav={data.favorites.includes(detail.id)} toggleFav={toggleFav} />}
      {checkout && <CheckoutModal data={data} setData={setData} cart={cart} setCart={setCart} total={cartTotal} close={() => setCheckout(false)} setToast={setToast} />}
      {owner && <OwnerPanel data={data} setData={setData} close={() => setOwner(false)} setToast={setToast} />}
      {toast && <div className="fixed bottom-5 left-1/2 z-[80] -translate-x-1/2 rounded-full bg-[#590d22] px-5 py-2 font-extrabold text-white shadow-xl anim-fadeup">{toast}</div>}
    </main>
  );
}

const BUNDLE_ICONS: Record<string, string[]> = {
  bundle1: ["/assets/app/viu.jpg", "/assets/app/alight.jpg"],
  bundle2: ["/assets/app/duolingo.jpg", "/assets/app/alight.jpg"],
  bundle3: ["/assets/app/canva.jpg", "/assets/app/alight.jpg"],
  bundle4: ["/assets/app/netflix.jpg", "/assets/app/viu.jpg"],
  bundle5: ["/assets/app/capcut.jpg", "/assets/app/alight.jpg"],
};
export function ProductIcon({ p, size }: { p: Product; size: number }) {
  const bundle = BUNDLE_ICONS[p.id];
  if (bundle) return (
    <div style={{ width: size, height: size }} className="relative shrink-0">
      <img src={bundle[0]} alt="" style={{ width: size * 0.72, height: size * 0.72 }} className="absolute left-0 top-0 rounded-[28%] border-2 border-white object-cover shadow" />
      <img src={bundle[1]} alt="" style={{ width: size * 0.72, height: size * 0.72 }} className="absolute bottom-0 right-0 rounded-[28%] border-2 border-white object-cover shadow" />
      <span className="absolute -right-1 -top-1 rounded-full bg-[#ff477e] px-1 text-[10px] font-extrabold text-white shadow">+</span>
    </div>
  );
  if (p.iconImage) return <img src={p.iconImage} alt={p.name} style={{ width: size, height: size }} className="rounded-[28%] border-2 border-white object-cover shadow" />;
  return <div style={{ width: size, height: size, background: p.color, fontSize: size * 0.48 }} className="flex items-center justify-center rounded-[28%] border-2 border-white shadow">{p.icon || "☁️"}</div>;
}

function Phone(props: any) {
  const { data, phone, setPhone, powerOn, currentApp, openApp } = props;
  const apps = data.apps.filter((a: PhoneApp) => a.active).sort((a: PhoneApp, b: PhoneApp) => a.order - b.order);
  const now = new Date();
  const jam = now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }).replace(".", ":");
  const tanggal = now.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long" });
  return (
    <div className="w-[min(94vw,380px)]">
      <div className="rounded-[2.6rem] border-[10px] border-[#3b2350] bg-black shadow-[0_24px_60px_rgba(80,40,120,.45)]">
        <div className="relative h-[640px] overflow-hidden rounded-[2rem] bg-[#1b1026]">
          {phone === "off" && (
            <div className="flex h-full flex-col items-center justify-center bg-gradient-to-b from-[#241332] to-black text-center">
              <span className="text-5xl opacity-40">☁️</span>
              <p className="mt-2 px-8 font-bold text-white/50">HP-nya mati. Tekan tombol power di bawah ya ♡</p>
            </div>
          )}
          {phone === "boot" && (
            <div className="flex h-full flex-col items-center justify-center bg-[#fff5fa] px-6 text-center">
              <img src="/assets/banner/banner-kumo-collective.webp" alt="Kumo Collective" className="w-full rounded-3xl shadow anim-fadeup" />
              <p className="mt-4 font-extrabold text-[#7b2d8b]">{data.settings.bootText}</p>
              <div className="mt-3 h-3 w-48 overflow-hidden rounded-full bg-[#ffd6e8]"><div className="h-full rounded-full bg-gradient-to-r from-[#ff8fab] to-[#cdb4f6]" style={{ animation: "loadbar 1.7s ease forwards" }} /></div>
            </div>
          )}
          {(phone === "lock" || phone === "home" || phone === "app" || phone === "loading") && (
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${data.settings.wallpaper})` }} />
          )}
          {phone === "lock" && (
            <button onClick={() => setPhone("home")} className="relative flex h-full w-full flex-col items-center pt-14 text-white" aria-label="Buka kunci">
              <span className="rounded-full bg-black/25 px-3 py-0.5 text-sm font-bold [text-shadow:0_1px_4px_rgba(0,0,0,.6)]">{tanggal}</span>
              <span className="text-6xl font-extrabold [text-shadow:0_2px_10px_rgba(0,0,0,.55)]">{jam}</span>
              <span className="mt-auto mb-10 animate-bounce rounded-full bg-white/85 px-4 py-1.5 font-extrabold text-[#7b2d8b] shadow">👆 ketuk untuk membuka</span>
            </button>
          )}
          {phone === "home" && (
            <div className="relative flex h-full flex-col p-4 pt-10">
              <div className="mb-3 rounded-3xl bg-white/75 p-3 text-center shadow backdrop-blur">
                <p className="text-2xl font-extrabold leading-none text-[#7b2d8b]">{jam}</p>
                <p className="text-xs font-bold text-[#9d6bc2]">{tanggal} • {data.settings.storeName}</p>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {apps.map((app: PhoneApp) => (
                  <button key={app.id} onClick={() => openApp(app)} className="group flex flex-col items-center gap-1">
                    {app.iconImage
                      ? <img src={app.iconImage} alt={app.name} className="h-14 w-14 rounded-[26%] border-2 border-white object-cover shadow transition group-hover:scale-110 group-active:scale-95" />
                      : <span style={{ background: app.color }} className="flex h-14 w-14 items-center justify-center rounded-[26%] border-2 border-white text-3xl shadow transition group-hover:scale-110 group-active:scale-95">{app.icon}</span>}
                    <span className="max-w-16 truncate text-[11px] font-extrabold text-white [text-shadow:0_1px_4px_rgba(0,0,0,.75)]">{app.name}</span>
                  </button>
                ))}
              </div>
              <div className="mt-auto flex justify-center gap-3 rounded-[1.8rem] bg-white/45 p-2.5 backdrop-blur">
                {apps.slice(0, 4).map((app: PhoneApp) => (
                  <button key={"dock" + app.id} onClick={() => openApp(app)} aria-label={app.name}>
                    {app.iconImage ? <img src={app.iconImage} alt="" className="h-12 w-12 rounded-[26%] border-2 border-white object-cover shadow" />
                      : <span style={{ background: app.color }} className="flex h-12 w-12 items-center justify-center rounded-[26%] border-2 border-white text-2xl shadow">{app.icon}</span>}
                  </button>
                ))}
              </div>
            </div>
          )}
          {phone === "loading" && currentApp && (
            <div className="relative flex h-full flex-col items-center justify-center overflow-hidden text-center"
              style={{ background: currentApp.type === "robux" ? "linear-gradient(180deg,#bde7ff 0%,#eaf7ff 45%,#fff3df 100%)" : "linear-gradient(180deg,#fff7c2 0%,#fffbe8 55%,#ffeef6 100%)" }}>
              <span className="absolute left-6 top-16 anim-sparkle text-2xl">✨</span>
              <span className="absolute right-7 top-28 anim-sparkle text-xl" style={{ animationDelay: ".4s" }}>⭐</span>
              <span className="absolute bottom-36 left-8 anim-sparkle text-lg" style={{ animationDelay: ".8s" }}>💗</span>
              <div className="anim-fadeup w-[88%] rounded-[2rem] border-4 border-white bg-white/70 p-2 shadow-[0_18px_40px_rgba(120,70,160,.25)] backdrop-blur">
                <img src={currentApp.type === "robux" ? "/assets/banner/logo-kumo-collection-robux.webp" : currentApp.type === "pulsa" ? "/assets/banner/logo-kumo-pulsa-kuota.webp" : currentApp.iconImage}
                  alt={currentApp.name} className="w-full rounded-[1.6rem] object-cover shadow" />
              </div>
              <span className="anim-coin mt-5 text-4xl drop-shadow">{currentApp.type === "robux" ? "🪙" : "📶"}</span>
              <div className="mt-3 h-3.5 w-52 overflow-hidden rounded-full border-2 border-white bg-white/70 shadow-inner">
                <div className="h-full rounded-full" style={{ animation: "loadbar 1.4s ease forwards", background: currentApp.type === "robux" ? "linear-gradient(90deg,#38bdf8,#fb923c)" : "linear-gradient(90deg,#fbbf24,#f472b6,#60a5fa)" }} />
              </div>
              <p className="mt-3 rounded-full bg-white/85 px-4 py-1 font-extrabold text-[#7b2d8b] shadow">Memuat {currentApp.name}…</p>
              <p className="mt-1 text-xs font-bold text-[#9d6bc2]">Kumo Collective ☁️</p>
            </div>
          )}
          {phone === "app" && currentApp && (
            <div className="relative flex h-full flex-col bg-[#fff8fc]/97 bg-[#fff8fc]">
              <div className="flex items-center gap-2 border-b-2 border-[#ffd6e8] bg-white/90 px-3 py-2.5 pt-8">
                <button onClick={() => setPhone("home")} className="rounded-full bg-[#ffe5ec] px-3 py-1 font-extrabold text-[#c9184a]">‹ Kembali</button>
                <h3 className="truncate font-extrabold text-[#7b2d8b]">{currentApp.name}</h3>
              </div>
              <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto">
                <AppScreen {...props} app={currentApp} />
              </div>
            </div>
          )}
          <div className="pointer-events-none absolute left-1/2 top-1.5 h-5 w-24 -translate-x-1/2 rounded-full bg-black/85" />
        </div>
      </div>
      <div className="mt-3 flex justify-center">
        <button onClick={() => phone === "off" ? powerOn() : setPhone("off")}
          className={`rounded-full border-4 border-[#3b2350] bg-gradient-to-b from-[#ff8fab] to-[#ff477e] px-8 py-2.5 text-lg font-extrabold text-white shadow-lg active:scale-95 ${phone === "off" ? "power-neon" : ""}`}>
          ⏻ Power
        </button>
      </div>
    </div>
  );
}

function waLink(data: KumoData, text: string) {
  const num = data.settings.waAdmin.replace(/[^0-9]/g, "");
  return num ? `https://wa.me/${num}?text=${encodeURIComponent(text)}` : data.settings.waGroup;
}
function AppScreen(props: any) {
  const { data, app, cart, addCart, setDetail, setCheckout, storeTab, setStoreTab, toggleFav, setData, setToast } = props;
  const [pack, setPack] = useState<Pack | null>(null);
  const [username, setUsername] = useState("");
  const [nomor, setNomor] = useState("");
  const [tabPP, setTabPP] = useState<"pulsa" | "kuota">("pulsa");
  const operator = useMemo(() => {
    const n = nomor.replace(/[^0-9]/g, "");
    if (/^(0812|0813|0821|0822|0852|0853|0811)/.test(n)) return "Telkomsel";
    if (/^(0814|0815|0816|0855|0856|0857|0858)/.test(n)) return "Indosat";
    if (/^(0817|0818|0819|0859|0877|0878)/.test(n)) return "XL";
    if (/^(0831|0832|0833|0838)/.test(n)) return "Axis";
    if (/^(0895|0896|0897|0898|0899)/.test(n)) return "Tri";
    if (/^(0881|0882|0883|0884|0885|0886|0887|0888|0889)/.test(n)) return "Smartfren";
    return "";
  }, [nomor]);
  const [opManual, setOpManual] = useState("");
  const [catOpen, setCatOpen] = useState<string | null>(null);
  const op = opManual || operator;

  if (app.type === "link") {
    const url = app.id === "wa" ? data.settings.waGroup : app.id === "tg" ? data.settings.tgGroup : app.id === "fb" ? data.settings.fb : app.id === "ig" ? data.settings.ig : app.url;
    return <div className="p-5 text-center">
      <div className="text-7xl">{app.icon}</div>
      <h4 className="mt-2 text-xl font-extrabold text-[#7b2d8b]">{app.name} Kumo Collective</h4>
      <p className="mt-1 font-bold text-gray-500">{url ? "Gabung grupnya buat info stok & promo terbaru ♡" : "Link menyusul ya, owner belum pasang link-nya."}</p>
      {url
        ? <a href={url} target="_blank" className="mt-4 inline-block rounded-full bg-[#ff477e] px-6 py-2.5 font-extrabold text-white shadow">Buka {app.name} ↗</a>
        : <span className="mt-4 inline-block rounded-full bg-gray-200 px-6 py-2.5 font-extrabold text-gray-500">Link menyusul</span>}
      <div className="mt-5 grid gap-2 text-left">
        <a href={data.settings.bot} target="_blank" className="rounded-2xl bg-[#e0f2fe] p-3 font-extrabold text-sky-800">🤖 Bot Order Telegram ↗</a>
        <a href={data.settings.waGroup} target="_blank" className="rounded-2xl bg-[#dcfce7] p-3 font-extrabold text-green-800">💬 Grup WhatsApp ↗</a>
        <a href={data.settings.tgGroup} target="_blank" className="rounded-2xl bg-[#e0e7ff] p-3 font-extrabold text-indigo-800">✈️ Grup Telegram ↗</a>
      </div>
    </div>;
  }
  if (app.type === "browser") return <div className="p-4">
    <div className="rounded-full border-2 border-[#ffd6e8] bg-white px-4 py-2 font-bold text-gray-500">🔒 kumo-collective.store</div>
    <img src="/assets/banner/banner-kumo-collective.webp" alt="" className="mt-3 w-full rounded-3xl shadow" />
    <p className="mt-3 font-bold text-gray-600">Selamat datang di {data.settings.storeName} ☁️ APK premium, Robux, pulsa & kuota. Buka jam {data.settings.hours} WIB.</p>
  </div>;
  if (app.type === "gallery") return <div className="grid grid-cols-2 gap-2 p-3">
    {["/assets/banner/banner-kumo-collective.webp", "/assets/banner/logo-kumo-collection-robux.webp", "/assets/banner/logo-kumo-pulsa-kuota.webp", "/assets/mentahan/background-kue-stroberi.jpg", "/assets/mascot/wave.png", "/assets/mascot/heart.png"].map((s) =>
      <img key={s} src={s} alt="" className="h-32 w-full rounded-2xl border-2 border-white bg-[#ffe5ec] object-cover shadow" />)}
  </div>;
  if (app.type === "settings") return <div className="p-4">
    <h4 className="font-extrabold text-[#7b2d8b]">Wallpaper HP</h4>
    <div className="mt-2 grid grid-cols-2 gap-2">
      {[["Banner Kumo", "/assets/banner/banner-kumo-collective.webp"], ["Kue Stroberi", "/assets/mentahan/background-kue-stroberi.jpg"], ["Logo Robux", "/assets/banner/logo-kumo-collection-robux.webp"], ["Pulsa & Kuota", "/assets/banner/logo-kumo-pulsa-kuota.webp"]].map(([label, src]) =>
        <button key={src} onClick={() => { setData((d: KumoData) => ({ ...d, settings: { ...d.settings, wallpaper: src } })); setToast("Wallpaper diganti: " + label); }}
          className={`overflow-hidden rounded-2xl border-4 ${data.settings.wallpaper === src ? "border-[#ff477e]" : "border-white"} shadow`}>
          <img src={src} alt={label} className="h-24 w-full object-cover" /><span className="block bg-white py-1 text-xs font-extrabold">{label}</span>
        </button>)}
    </div>
    <p className="mt-4 rounded-2xl bg-white p-3 font-bold text-gray-600">Jam buka toko: {data.settings.hours} WIB<br />Pembayaran: DANA manual</p>
  </div>;
  if (app.type === "robux") return <div className="p-4">
    <img src="/assets/banner/logo-kumo-collection-robux.webp" alt="Kumo Collection Robux" className="w-full rounded-3xl shadow" />
    <h4 className="mt-3 font-extrabold text-[#7b2d8b]">💎 Price List Robux</h4>
    <div className="mt-2 grid gap-2">
      {data.robux.filter((p: Pack) => p.active).map((p: Pack) =>
        <button key={p.id} onClick={() => setPack(p)} className={`flex items-center justify-between rounded-2xl border-2 p-3 text-left font-extrabold shadow-sm ${pack?.id === p.id ? "border-[#ff8fab] bg-[#ffe5ec]" : "border-white bg-white"}`}>
          <span>🪙 {p.label}{p.note && <span className="block text-xs font-bold text-amber-600">{p.note}</span>}</span>
          <span className="text-[#c9184a]">{rp(p.price)}</span>
        </button>)}
    </div>
    <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username Roblox kamu" className="mt-3 w-full rounded-full border-2 border-[#ffd6e8] bg-white px-4 py-2.5 font-bold" />
    <a href={waLink(data, `Halo kak, mau order Robux ya ♡\nPaket: ${pack?.label || "-"}\nHarga: ${rp(pack?.price)}\nUsername Roblox: ${username || "-"}`)} target="_blank"
      className="mt-3 block rounded-full bg-[#25d366] py-3 text-center font-extrabold text-white shadow">Order Robux via WhatsApp</a>
    <p className="mt-2 text-center text-xs font-bold text-gray-400">Harga bisa diatur owner di Panel Owner → Robux.</p>
  </div>;
  if (app.type === "pulsa") return <div className="p-4">
    <img src="/assets/banner/logo-kumo-pulsa-kuota.webp" alt="Kumo Collectv untuk pulsa dan kuota" className="mx-auto w-44 rounded-3xl shadow" />
    <input value={nomor} onChange={(e) => setNomor(e.target.value)} inputMode="tel" placeholder="Nomor HP tujuan (08…)" className="mt-3 w-full rounded-full border-2 border-[#fde68a] bg-white px-4 py-2.5 font-bold" />
    <div className="no-scrollbar mt-2 flex gap-1.5 overflow-x-auto">
      {["Telkomsel", "Indosat", "XL", "Axis", "Tri", "Smartfren"].map((o) =>
        <button key={o} onClick={() => setOpManual(o)} className={`whitespace-nowrap rounded-full px-3 py-1 text-sm font-extrabold ${op === o ? "bg-[#f59e0b] text-white" : "bg-white text-gray-600"}`}>{o}</button>)}
    </div>
    {operator && !opManual && <p className="mt-1 text-xs font-bold text-green-600">Operator terdeteksi: {operator} ✓</p>}
    <div className="mt-3 grid grid-cols-2 gap-2">
      {(["pulsa", "kuota"] as const).map((t) => <button key={t} onClick={() => { setTabPP(t); setPack(null); }} className={`rounded-full py-2 font-extrabold capitalize ${tabPP === t ? "bg-[#ff477e] text-white" : "bg-white text-[#c9184a]"}`}>{t === "pulsa" ? "📞 Pulsa" : "📶 Kuota"}</button>)}
    </div>
    <div className="mt-2 grid gap-2">
      {(tabPP === "pulsa" ? data.pulsa : data.kuota).filter((p: Pack) => p.active).map((p: Pack) =>
        <button key={p.id} onClick={() => setPack(p)} className={`flex items-center justify-between rounded-2xl border-2 p-3 text-left font-extrabold shadow-sm ${pack?.id === p.id ? "border-[#fbbf24] bg-[#fef3c7]" : "border-white bg-white"}`}>
          <span>{p.label}</span><span className="text-[#c9184a]">{rp(p.price)}</span>
        </button>)}
    </div>
    <a href={waLink(data, `Halo kak, mau order ${tabPP} ya ♡\nOperator: ${op || "-"}\nNomor: ${nomor || "-"}\nPaket: ${pack?.label || "-"}\nHarga: ${rp(pack?.price)}`)} target="_blank"
      className="mt-3 block rounded-full bg-[#25d366] py-3 text-center font-extrabold text-white shadow">Order via WhatsApp</a>
    <p className="mt-2 text-center text-xs font-bold text-gray-400">Harga belum final, bisa diatur owner di Panel Owner.</p>
  </div>;
  // Kumo Store
  const favs = data.products.filter((p: Product) => data.favorites.includes(p.id));
  return <div className="flex min-h-full flex-col">
    <div className="flex-1 p-3 pb-20">
      {catOpen ? (
        <div key={catOpen} className="anim-slidein">
          <button onClick={() => setCatOpen(null)} className="rounded-full bg-[#ffe5ec] px-3 py-1 font-extrabold text-[#c9184a]">‹ Kembali</button>
          <div className="mt-2 flex items-center gap-3 rounded-3xl bg-white p-3 shadow-sm">
            <ProductIcon p={data.products.find((x: Product) => x.name === catOpen)} size={54} />
            <div><h4 className="text-lg font-extrabold leading-tight text-[#590d22]">{catOpen}</h4>
            <p className="text-xs font-bold text-gray-500">Pilih jenisnya, harga langsung kelihatan ♡</p></div>
          </div>
          <MiniList list={data.products.filter((p: Product) => p.active && p.name === catOpen)} {...props} />
        </div>
      ) : <>
      {storeTab === "Beranda" && <>
        <img src="/assets/banner/banner-kumo-collective.webp" alt="" className="w-full rounded-3xl shadow" />
        <h4 className="mt-3 font-extrabold text-[#7b2d8b]">🔥 APK HOT</h4>
        <div className="mt-2 grid grid-cols-4 gap-2">
          {["Neflix","Duolingo Super","Canva pro","Capcut pro","Disney+","alightmation","Viu Premium","YouTube Premium"].map((name) => {
            const first = data.products.find((x: Product) => x.active && x.name === name);
            if (!first) return null;
            const min = Math.min(...data.products.filter((x: Product) => x.active && x.name === name).map((x: Product) => x.price));
            return <button key={name} onClick={() => setCatOpen(name)} className="flex flex-col items-center gap-1 rounded-3xl bg-white p-2 shadow-sm transition active:scale-95">
              <ProductIcon p={first} size={48} />
              <span className="line-clamp-1 text-[11px] font-extrabold leading-tight text-[#590d22]">{name}</span>
              <span className="text-[10px] font-bold text-[#c9184a]">mulai {rp(min)}</span>
            </button>;
          })}
        </div>
        <h4 className="mt-4 font-extrabold text-[#7b2d8b]">🧺 Semua Kategori</h4>
        <div className="mt-2 grid gap-2">
          {[...new Set<string>(data.products.filter((p: Product) => p.active).map((p: Product) => p.name))].map((name: string) => {
            const first = data.products.find((x: Product) => x.active && x.name === name);
            const count = data.products.filter((x: Product) => x.active && x.name === name).length;
            const min = Math.min(...data.products.filter((x: Product) => x.active && x.name === name).map((x: Product) => x.price));
            return <button key={name} onClick={() => setCatOpen(name)} className="flex items-center gap-3 rounded-3xl bg-white p-2.5 text-left shadow-sm transition active:scale-[.98]">
              <ProductIcon p={first} size={46} />
              <span className="min-w-0 flex-1"><span className="block truncate font-extrabold text-[#590d22]">{name}</span>
              <span className="text-xs font-bold text-gray-500">{count} pilihan • mulai {rp(min)}</span></span>
              <span className="text-xl font-extrabold text-[#ff8fab]">›</span>
            </button>;
          })}
        </div>
      </>}
      {storeTab === "Koleksi APK" && <div className="grid gap-2">
        {[...new Set<string>(data.products.filter((p: Product) => p.active).map((p: Product) => p.name))].map((name: string) => {
          const first = data.products.find((x: Product) => x.active && x.name === name);
          const count = data.products.filter((x: Product) => x.active && x.name === name).length;
          const min = Math.min(...data.products.filter((x: Product) => x.active && x.name === name).map((x: Product) => x.price));
          return <button key={name} onClick={() => setCatOpen(name)} className="flex items-center gap-3 rounded-3xl bg-white p-2.5 text-left shadow-sm transition active:scale-[.98]">
            <ProductIcon p={first} size={46} />
            <span className="min-w-0 flex-1"><span className="block truncate font-extrabold text-[#590d22]">{name}</span>
            <span className="text-xs font-bold text-gray-500">{count} pilihan • mulai {rp(min)}</span></span>
            <span className="text-xl font-extrabold text-[#ff8fab]">›</span>
          </button>;
        })}
      </div>}
      </>}
      {storeTab === "Favorit" && (favs.length ? <MiniList list={favs} {...props} /> : <p className="p-4 text-center font-bold text-gray-500">Belum ada favorit 🤍 ketuk hati di produk ya.</p>)}
      {storeTab === "Riwayat" && (data.orders.length ? data.orders.map((o: any) =>
        <div key={o.code} className="mb-2 rounded-2xl bg-white p-3 font-bold shadow-sm">
          <span className="font-extrabold text-[#7b2d8b]">{o.code}</span> • {rp(o.total)}
          <span className={`ml-2 rounded-full px-2 py-0.5 text-xs font-extrabold text-white ${o.status === "PAID" ? "bg-green-500" : o.status === "BATAL" ? "bg-gray-400" : "bg-amber-500"}`}>{o.status}</span>
          <p className="text-sm text-gray-500">{o.items}</p>
        </div>) : <p className="p-4 text-center font-bold text-gray-500">Belum ada pesanan.</p>)}
      {storeTab === "Kontak" && <div className="grid gap-2">
        <a href={data.settings.waGroup} target="_blank" className="rounded-2xl bg-[#dcfce7] p-3 font-extrabold text-green-800">💬 Grup WhatsApp ↗</a>
        <a href={data.settings.tgGroup} target="_blank" className="rounded-2xl bg-[#e0e7ff] p-3 font-extrabold text-indigo-800">✈️ Grup Telegram ↗</a>
        <a href={data.settings.bot} target="_blank" className="rounded-2xl bg-[#e0f2fe] p-3 font-extrabold text-sky-800">🤖 Bot Order ↗</a>
        <p className="rounded-2xl bg-white p-3 font-bold text-gray-600">Buka jam {data.settings.hours} WIB • Bayar DANA manual</p>
      </div>}
    </div>
    <div className="absolute inset-x-0 bottom-0 border-t-2 border-[#ffd6e8] bg-white/95 px-2 py-2">
      <button onClick={() => setCheckout(true)} className="mb-1.5 w-full rounded-full bg-[#ff477e] py-2 font-extrabold text-white">🛒 Keranjang ({cart.reduce((s: number, c: any) => s + c.qty, 0)}) — Checkout</button>
      <div className="grid grid-cols-5 text-center">
        {[["Beranda", "🏠"], ["Koleksi APK", "🧺"], ["Favorit", "💗"], ["Riwayat", "🧾"], ["Kontak", "💬"]].map(([t, ic]) =>
          <button key={t} onClick={() => setStoreTab(t)} className={`rounded-2xl py-1 text-[10px] font-extrabold ${storeTab === t ? "bg-[#ffe5ec] text-[#c9184a]" : "text-gray-500"}`}>{ic}<br />{t}</button>)}
      </div>
    </div>
  </div>;
}
function MiniList({ list, addCart, setDetail }: any) {
  return <div className="mt-2 grid gap-2">{list.map((p: Product) =>
    <div key={p.id} className="flex items-center gap-2.5 rounded-2xl bg-white p-2.5 shadow-sm">
      <ProductIcon p={p} size={46} />
      <div className="min-w-0 flex-1">
        <p className="truncate font-extrabold leading-tight text-[#590d22]">{p.name}</p>
        <p className="text-xs font-bold text-gray-500">{p.variant} • stok {p.stock > 0 ? p.stock : "habis"}</p>
        <p className="font-extrabold text-[#c9184a]">{rp(p.price)}</p>
      </div>
      <button onClick={() => setDetail(p)} className="rounded-full bg-[#ffe5ec] px-2.5 py-1 text-sm font-extrabold text-[#c9184a]">Detail</button>
      <button disabled={p.stock <= 0} onClick={() => addCart(p)} className="rounded-full bg-[#ff477e] px-3 py-1 text-sm font-extrabold text-white disabled:opacity-40">Beli</button>
    </div>)}</div>;
}

function Modal({ children, close, title }: any) {
  return <div className="fixed inset-0 z-[70] flex items-end justify-center bg-[#3b2350]/60 p-2 sm:items-center" onClick={close}>
    <div className="anim-fadeup max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-[1.8rem] border-4 border-white bg-[#fff8fc] p-4 shadow-2xl" onClick={(e) => e.stopPropagation()}>
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-lg font-extrabold text-[#7b2d8b]">{title}</h3>
        <button onClick={close} aria-label="Tutup" className="rounded-full bg-[#ffe5ec] px-3 py-1 font-extrabold text-[#c9184a]">✕</button>
      </div>{children}
    </div>
  </div>;
}
function DetailModal({ data, p, close, addCart, fav, toggleFav }: any) {
  return <Modal close={close} title="Detail Produk">
    <div className="flex items-center gap-3">
      <ProductIcon p={p} size={84} />
      <div>
        {p.label && <span className="rounded-full bg-[#ff477e] px-2 text-xs font-extrabold text-white">{p.label}</span>}
        <h4 className="text-xl font-extrabold leading-tight text-[#590d22]">{p.name}</h4>
        <p className="font-bold text-gray-500">{p.category} • {p.variant}</p>
        <p className="text-lg font-extrabold text-[#c9184a]">{p.oldPrice && <s className="mr-2 text-sm text-gray-400">{rp(p.oldPrice)}</s>}{rp(p.price)}</p>
        <p className="text-sm font-bold">{p.stock > 0 ? `✅ Stok tersedia: ${p.stock}` : "❌ Stok habis"}</p>
      </div>
    </div>
    <p className="mt-3 rounded-2xl bg-white p-3 font-bold text-gray-600">{p.desc}</p>
    <div className="mt-3 flex gap-2">
      <button onClick={() => toggleFav(p.id)} className="rounded-full bg-[#ffe5ec] px-4 py-2.5 font-extrabold text-[#c9184a]">{fav ? "💗 Favorit" : "🤍 Favorit"}</button>
      <button disabled={p.stock <= 0} onClick={() => { addCart(p); close(); }} className="flex-1 rounded-full bg-[#ff477e] py-2.5 font-extrabold text-white disabled:opacity-40">🛒 Masuk Keranjang</button>
    </div>
    <a href={waLink(data, `Halo kak, mau order ya ♡\nProduk: ${p.name}\nVarian: ${p.variant}\nHarga: ${rp(p.price)}\nStok: ${p.stock > 0 ? "tersedia" : "habis"}`)} target="_blank"
      className="mt-2 block rounded-full bg-[#25d366] py-3 text-center font-extrabold text-white shadow">💬 Order Langsung via WhatsApp</a>
  </Modal>;
}
function CheckoutModal({ data, setData, cart, setCart, total, close, setToast }: any) {
  const [name, setName] = useState(""); const [contact, setContact] = useState("");
  const [done, setDone] = useState<any>(null);
  const itemsText = cart.map((c: any) => { const p = data.products.find((x: Product) => x.id === c.productId); return p ? `${p.name} (${p.variant}) x${c.qty}` : ""; }).join(", ");
  const submit = () => {
    if (!cart.length) return setToast("Keranjangnya masih kosong 🥲");
    if (!name.trim() || !contact.trim()) return setToast("Isi nama dan kontak dulu ya");
    const code = "KUMO-" + Math.random().toString(36).slice(2, 7).toUpperCase();
    const order = { code, name, contact, items: itemsText, total, status: "MENUNGGU", created: new Date().toISOString() };
    setData((d: KumoData) => ({ ...d, orders: [order, ...d.orders] }));
    setDone(order); setCart([]);
  };
  if (done) return <Modal close={close} title="Pesanan Dibuat 🎉">
    <div className="rounded-2xl bg-white p-4 font-bold text-gray-700">
      <p>Kode pesanan: <b className="text-[#7b2d8b]">{done.code}</b></p>
      <p className="mt-1">{done.items}</p>
      <p className="mt-1 text-lg font-extrabold text-[#c9184a]">Total: {rp(done.total)}</p>
      <p className="mt-2">💸 Bayar manual lewat <b>DANA</b> sejumlah total di atas, lalu kirim bukti bayarnya ke admin. Status jadi <b>PAID</b> hanya setelah owner memverifikasi pembayaranmu.</p>
    </div>
    <a href={waLink(data, `Halo kak, mau order ya ♡\nKode: ${done.code}\nItem: ${done.items}\nTotal: ${rp(done.total)}\n${done.name} — ${done.contact}`)} target="_blank"
      className="mt-3 block rounded-full bg-[#25d366] py-3 text-center font-extrabold text-white shadow">Kirim Pesanan ke WhatsApp Owner</a>
  </Modal>;
  return <Modal close={close} title="🛒 Keranjang & Checkout">
    {!cart.length && <p className="rounded-2xl bg-white p-4 text-center font-bold text-gray-500">Keranjang kosong 🥲 yuk pilih APK dulu.</p>}
    {cart.map((c: any) => { const p = data.products.find((x: Product) => x.id === c.productId); if (!p) return null; return (
      <div key={c.productId} className="mb-2 flex items-center gap-2 rounded-2xl bg-white p-2.5 font-bold shadow-sm">
        <ProductIcon p={p} size={42} />
        <div className="min-w-0 flex-1"><p className="truncate font-extrabold">{p.name}</p><p className="text-sm text-[#c9184a]">{rp(p.price * c.qty)}</p></div>
        <button onClick={() => setCart(cart.map((x: any) => x.productId === c.productId ? { ...x, qty: Math.max(0, x.qty - 1) } : x).filter((x: any) => x.qty > 0))} className="rounded-full bg-[#ffe5ec] px-2.5 font-extrabold">−</button>
        <span>{c.qty}</span>
        <button onClick={() => setCart(cart.map((x: any) => x.productId === c.productId ? { ...x, qty: x.qty + 1 } : x))} className="rounded-full bg-[#ffe5ec] px-2.5 font-extrabold">+</button>
      </div>); })}
    <p className="my-2 text-right text-lg font-extrabold text-[#c9184a]">Total: {rp(total)}</p>
    <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama kamu" className="mb-2 w-full rounded-full border-2 border-[#ffd6e8] bg-white px-4 py-2.5 font-bold" />
    <input value={contact} onChange={(e) => setContact(e.target.value)} placeholder="Nomor WhatsApp" className="w-full rounded-full border-2 border-[#ffd6e8] bg-white px-4 py-2.5 font-bold" />
    <p className="mt-2 rounded-2xl bg-[#fff3b0] p-3 text-sm font-bold">💸 Pembayaran DANA manual. Setelah pesanan dibuat, transfer totalnya lalu kirim bukti ke owner. PAID hanya setelah verifikasi owner.</p>
    <button onClick={submit} className="mt-3 w-full rounded-full bg-[#ff477e] py-3 font-extrabold text-white shadow">Buat Pesanan</button>
  </Modal>;
}

const inputCls = "w-full rounded-xl border-2 border-[#ffd6e8] bg-white px-3 py-2 font-bold text-sm";
function Field({ label, children }: any) {
  return <label className="block"><span className="mb-0.5 block text-xs font-extrabold text-[#9d6bc2]">{label}</span>{children}</label>;
}
function uploadImage(file: File, cb: (dataUrl: string) => void) {
  const r = new FileReader(); r.onload = () => cb(String(r.result)); r.readAsDataURL(file);
}
function OwnerPanel({ data, setData, close, setToast }: any) {
  const [tab, setTab] = useState("Produk");
  const tabs = ["Produk", "Cek Status", "Aplikasi HP", "Robux", "Pulsa & Kuota", "Pesanan", "Pengaturan"];
  const upd = (fn: (d: KumoData) => KumoData) => setData((d: KumoData) => fn(structuredClone(d)));
  return (
    <div className="fixed inset-0 z-[70] bg-[#3b2350]/60 p-2 sm:p-4" onClick={close}>
      <div className="anim-fadeup mx-auto flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-[1.8rem] border-4 border-white bg-[#fff8fc] shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between bg-[#7b2d8b] px-4 py-3 text-white">
          <h3 className="text-lg font-extrabold">👑 Panel Owner Kumo Collective</h3>
          <button onClick={close} className="rounded-full bg-white/20 px-3 py-1 font-extrabold">✕ Tutup</button>
        </div>
        <div className="no-scrollbar flex gap-1.5 overflow-x-auto border-b-2 border-[#ffd6e8] bg-white px-3 py-2">
          {tabs.map((t) => <button key={t} onClick={() => setTab(t)} className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-extrabold ${tab === t ? "bg-[#ff477e] text-white" : "bg-[#ffe5ec] text-[#c9184a]"}`}>{t}</button>)}
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto p-3 sm:p-4">
          {tab === "Produk" && <OwnerProducts data={data} upd={upd} setToast={setToast} />}
          {tab === "Cek Status" && <OwnerStatus data={data} upd={upd} />}
          {tab === "Aplikasi HP" && <OwnerApps data={data} upd={upd} setToast={setToast} />}
          {tab === "Robux" && <OwnerPacks title="💎 Price List Robux" packs={data.robux} save={(packs: Pack[]) => upd((d) => ({ ...d, robux: packs }))} />}
          {tab === "Pulsa & Kuota" && <>
            <OwnerPacks title="📞 Paket Pulsa" packs={data.pulsa} save={(packs: Pack[]) => upd((d) => ({ ...d, pulsa: packs }))} />
            <div className="mt-5"><OwnerPacks title="📶 Paket Kuota" packs={data.kuota} save={(packs: Pack[]) => upd((d) => ({ ...d, kuota: packs }))} /></div>
          </>}
          {tab === "Pesanan" && <OwnerOrders data={data} upd={upd} />}
          {tab === "Pengaturan" && <OwnerSettings data={data} upd={upd} setToast={setToast} />}
        </div>
        <p className="border-t-2 border-[#ffd6e8] bg-white px-4 py-2 text-center text-xs font-bold text-gray-400">Perubahan tersimpan otomatis di browser ini (localStorage). Versi Supabase menyusul setelah deploy.</p>
      </div>
    </div>
  );
}

function OwnerProducts({ data, upd, setToast }: any) {
  const [editId, setEditId] = useState<string | null>(null);
  const blank: Product = { id: "", name: "", category: "Editing APK", variant: "", desc: "", price: 0, stock: 0, active: true, label: "", icon: "☁️", color: "#ffd6e8", arrival: false, arrivalOrder: 99 };
  const [form, setForm] = useState<Product>(blank);
  const save = () => {
    if (!form.name.trim()) return setToast("Nama produk wajib diisi");
    upd((d: KumoData) => {
      if (editId) d.products = d.products.map((p: Product) => p.id === editId ? form : p);
      else d.products = [...d.products, { ...form, id: uid() }];
      return d;
    });
    setForm(blank); setEditId(null); setToast("Produk tersimpan ✓");
  };
  return <div>
    <div className="rounded-3xl border-2 border-[#ffd6e8] bg-white p-3">
      <h4 className="mb-2 font-extrabold text-[#7b2d8b]">{editId ? "✏️ Edit Produk" : "➕ Tambah Produk"}</h4>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        <Field label="Nama produk"><input className={inputCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Alight Motion" /></Field>
        <Field label="Kategori"><select className={inputCls} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>{CATEGORIES.slice(1).map((c) => <option key={c}>{c}</option>)}</select></Field>
        <Field label="Varian / durasi"><input className={inputCls} value={form.variant} onChange={(e) => setForm({ ...form, variant: e.target.value })} placeholder="Private 1 Tahun" /></Field>
        <Field label="Harga (Rp)"><input type="number" className={inputCls} value={form.price} onChange={(e) => setForm({ ...form, price: +e.target.value })} /></Field>
        <Field label="Harga coret (opsional)"><input type="number" className={inputCls} value={form.oldPrice || ""} onChange={(e) => setForm({ ...form, oldPrice: e.target.value ? +e.target.value : undefined })} /></Field>
        <Field label="Stok"><input type="number" className={inputCls} value={form.stock} onChange={(e) => setForm({ ...form, stock: +e.target.value })} /></Field>
        <Field label="Label"><select className={inputCls} value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value as Product["label"] })}><option value="">Tanpa label</option><option>NEW</option><option>HOT</option><option>SALE</option></select></Field>
        <Field label="Ikon emoji"><input className={inputCls} value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} /></Field>
        <Field label="Warna ikon"><input type="color" className="h-10 w-full rounded-xl border-2 border-[#ffd6e8] bg-white" value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} /></Field>
        <Field label="Urutan Arrival"><input type="number" className={inputCls} value={form.arrivalOrder} onChange={(e) => setForm({ ...form, arrivalOrder: +e.target.value })} /></Field>
        <div className="flex items-end gap-3 pb-1">
          <label className="flex items-center gap-1 text-sm font-extrabold"><input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} className="accent-[#ff477e]" /> Aktif</label>
          <label className="flex items-center gap-1 text-sm font-extrabold"><input type="checkbox" checked={form.arrival} onChange={(e) => setForm({ ...form, arrival: e.target.checked })} className="accent-[#ff477e]" /> Arrival</label>
        </div>
        <Field label="Ikon produk (upload gambar)">
          <input type="file" accept="image/*" className="text-sm font-bold" onChange={(e) => e.target.files?.[0] && uploadImage(e.target.files[0], (url) => setForm((f) => ({ ...f, iconImage: url })))} />
        </Field>
      </div>
      <Field label="Deskripsi"><textarea className={inputCls + " mt-2"} rows={2} value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} /></Field>
      <div className="mt-2 flex items-center gap-2">
        <ProductIcon p={form} size={48} />
        {form.iconImage && <button onClick={() => setForm({ ...form, iconImage: undefined })} className="rounded-full bg-gray-200 px-3 py-1 text-sm font-extrabold">Hapus ikon gambar</button>}
        <button onClick={save} className="rounded-full bg-[#ff477e] px-5 py-2 font-extrabold text-white shadow">{editId ? "Simpan Perubahan" : "Tambah Produk"}</button>
        {editId && <button onClick={() => { setEditId(null); setForm(blank); }} className="rounded-full bg-gray-200 px-4 py-2 font-extrabold">Batal</button>}
      </div>
    </div>
    <h4 className="mb-2 mt-4 font-extrabold text-[#7b2d8b]">📋 List Produk ({data.products.length})</h4>
    <div className="grid gap-2">
      {data.products.map((p: Product) => (
        <div key={p.id} className={`flex flex-wrap items-center gap-2 rounded-2xl bg-white p-2.5 shadow-sm ${p.active ? "" : "opacity-50"}`}>
          <ProductIcon p={p} size={44} />
          <div className="min-w-32 flex-1">
            <p className="font-extrabold leading-tight">{p.name} {p.label && <span className="rounded-full bg-[#ff477e] px-1.5 text-[10px] text-white">{p.label}</span>}</p>
            <p className="text-xs font-bold text-gray-500">{p.category} • {p.variant} • {rp(p.price)} • stok {p.stock}{p.arrival ? " • Arrival #" + p.arrivalOrder : ""}</p>
          </div>
          <button onClick={() => upd((d: KumoData) => { const x = d.products.find((y) => y.id === p.id)!; x.active = !x.active; return d; })} className={`rounded-full px-3 py-1 text-sm font-extrabold ${p.active ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-600"}`}>{p.active ? "Aktif" : "Nonaktif"}</button>
          <button onClick={() => { setEditId(p.id); setForm(p); }} className="rounded-full bg-[#e0e7ff] px-3 py-1 text-sm font-extrabold text-indigo-700">Edit</button>
          <button onClick={() => { if (confirm("Hapus produk " + p.name + "?")) upd((d: KumoData) => ({ ...d, products: d.products.filter((y) => y.id !== p.id) })); }} className="rounded-full bg-red-100 px-3 py-1 text-sm font-extrabold text-red-600">Hapus</button>
        </div>))}
    </div>
  </div>;
}

function OwnerStatus({ data, upd }: any) {
  const aktif = data.products.filter((p: Product) => p.active).length;
  const habis = data.products.filter((p: Product) => p.stock <= 0).length;
  return <div>
    <div className="mb-3 grid grid-cols-3 gap-2 text-center">
      {[["Total produk", data.products.length], ["Aktif", aktif], ["Stok habis", habis]].map(([l, n]) =>
        <div key={l as string} className="rounded-3xl bg-white p-3 shadow-sm"><p className="text-2xl font-extrabold text-[#c9184a]">{n}</p><p className="text-xs font-extrabold text-gray-500">{l}</p></div>)}
    </div>
    <div className="grid gap-2">
      {data.products.map((p: Product) => (
        <div key={p.id} className="flex flex-wrap items-center gap-2 rounded-2xl bg-white p-2.5 shadow-sm">
          <ProductIcon p={p} size={40} />
          <div className="min-w-32 flex-1">
            <p className="font-extrabold leading-tight">{p.name}</p>
            <p className="text-xs font-bold text-gray-500">{p.active ? "🟢 Aktif" : "⚪ Nonaktif"} • {p.label || "tanpa label"} • {p.arrival ? "di Arrival" : "katalog saja"}</p>
          </div>
          <div className="flex items-center gap-1 font-extrabold">
            <button aria-label="Kurangi stok" onClick={() => upd((d: KumoData) => { const x = d.products.find((y) => y.id === p.id)!; x.stock = Math.max(0, x.stock - 1); return d; })} className="rounded-full bg-[#ffe5ec] px-2.5 py-1">−</button>
            <span className={p.stock <= 0 ? "text-red-500" : ""}>stok {p.stock}</span>
            <button aria-label="Tambah stok" onClick={() => upd((d: KumoData) => { const x = d.products.find((y) => y.id === p.id)!; x.stock += 1; return d; })} className="rounded-full bg-[#ffe5ec] px-2.5 py-1">+</button>
          </div>
          <select value={p.label} onChange={(e) => upd((d: KumoData) => { d.products.find((y) => y.id === p.id)!.label = e.target.value as Product["label"]; return d; })} className="rounded-full border-2 border-[#ffd6e8] px-2 py-1 text-sm font-extrabold">
            <option value="">Tanpa label</option><option>NEW</option><option>HOT</option><option>SALE</option>
          </select>
          <button onClick={() => upd((d: KumoData) => { const x = d.products.find((y) => y.id === p.id)!; x.active = !x.active; return d; })} className={`rounded-full px-3 py-1 text-sm font-extrabold ${p.active ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-600"}`}>{p.active ? "Aktif" : "Nonaktif"}</button>
        </div>))}
    </div>
  </div>;
}

function OwnerApps({ data, upd, setToast }: any) {
  const blank: PhoneApp = { id: "", name: "", icon: "☁️", color: "#ffd6e8", type: "info", url: "", active: true, order: 99 };
  const [form, setForm] = useState<PhoneApp>(blank);
  const [editId, setEditId] = useState<string | null>(null);
  const save = () => {
    if (!form.name.trim()) return setToast("Nama aplikasi wajib diisi");
    upd((d: KumoData) => {
      if (editId) d.apps = d.apps.map((a) => a.id === editId ? form : a);
      else d.apps = [...d.apps, { ...form, id: uid() }];
      return d;
    });
    setForm(blank); setEditId(null); setToast("Aplikasi HP tersimpan ✓");
  };
  const move = (id: string, dir: number) => upd((d: KumoData) => {
    const sorted = [...d.apps].sort((a, b) => a.order - b.order);
    const i = sorted.findIndex((a) => a.id === id); const j = i + dir;
    if (j < 0 || j >= sorted.length) return d;
    [sorted[i].order, sorted[j].order] = [sorted[j].order, sorted[i].order];
    d.apps = sorted; return d;
  });
  return <div>
    <div className="rounded-3xl border-2 border-[#ffd6e8] bg-white p-3">
      <h4 className="mb-2 font-extrabold text-[#7b2d8b]">{editId ? "✏️ Edit Aplikasi HP" : "➕ Tambah Aplikasi HP"}</h4>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        <Field label="Nama aplikasi"><input className={inputCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
        <Field label="Jenis menu"><select className={inputCls} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as PhoneApp["type"] })}>
          <option value="store">Kumo Store</option><option value="robux">Robux</option><option value="pulsa">Pulsa & Kuota</option>
          <option value="link">Link (WA/Telegram/FB/IG)</option><option value="browser">Browser</option><option value="gallery">Gallery</option>
          <option value="settings">Settings</option><option value="info">Info / link lain</option></select></Field>
        <Field label="Ikon emoji"><input className={inputCls} value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} /></Field>
        <Field label="Warna ikon"><input type="color" className="h-10 w-full rounded-xl border-2 border-[#ffd6e8] bg-white" value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} /></Field>
        <Field label="Link tujuan (untuk menu link)"><input className={inputCls} value={form.url || ""} onChange={(e) => setForm({ ...form, url: e.target.value })} placeholder="https://…" /></Field>
        <Field label="Ikon aplikasi (upload gambar)"><input type="file" accept="image/*" className="text-sm font-bold" onChange={(e) => e.target.files?.[0] && uploadImage(e.target.files[0], (url) => setForm((f) => ({ ...f, iconImage: url })))} /></Field>
      </div>
      <div className="mt-2 flex items-center gap-2">
        {form.iconImage ? <img src={form.iconImage} alt="" className="h-12 w-12 rounded-2xl object-cover shadow" />
          : <span style={{ background: form.color }} className="flex h-12 w-12 items-center justify-center rounded-2xl text-2xl shadow">{form.icon}</span>}
        {form.iconImage && <button onClick={() => setForm({ ...form, iconImage: undefined })} className="rounded-full bg-gray-200 px-3 py-1 text-sm font-extrabold">Hapus ikon gambar</button>}
        <label className="flex items-center gap-1 text-sm font-extrabold"><input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} className="accent-[#ff477e]" /> Tampil di HP</label>
        <button onClick={save} className="rounded-full bg-[#ff477e] px-5 py-2 font-extrabold text-white shadow">{editId ? "Simpan Perubahan" : "Tambah Aplikasi"}</button>
        {editId && <button onClick={() => { setEditId(null); setForm(blank); }} className="rounded-full bg-gray-200 px-4 py-2 font-extrabold">Batal</button>}
      </div>
    </div>
    <h4 className="mb-2 mt-4 font-extrabold text-[#7b2d8b]">📱 Menu / Ikon di HP ({data.apps.length})</h4>
    <div className="grid gap-2">
      {[...data.apps].sort((a: PhoneApp, b: PhoneApp) => a.order - b.order).map((a: PhoneApp) => (
        <div key={a.id} className={`flex flex-wrap items-center gap-2 rounded-2xl bg-white p-2.5 shadow-sm ${a.active ? "" : "opacity-50"}`}>
          {a.iconImage ? <img src={a.iconImage} alt="" className="h-11 w-11 rounded-2xl object-cover shadow" />
            : <span style={{ background: a.color }} className="flex h-11 w-11 items-center justify-center rounded-2xl text-2xl shadow">{a.icon}</span>}
          <div className="min-w-28 flex-1"><p className="font-extrabold leading-tight">{a.name}</p><p className="text-xs font-bold text-gray-500">{a.type}{a.url ? " • " + a.url : ""}</p></div>
          <button aria-label="Naik" onClick={() => move(a.id, -1)} className="rounded-full bg-[#ffe5ec] px-2.5 py-1 font-extrabold">↑</button>
          <button aria-label="Turun" onClick={() => move(a.id, 1)} className="rounded-full bg-[#ffe5ec] px-2.5 py-1 font-extrabold">↓</button>
          <button onClick={() => upd((d: KumoData) => { const x = d.apps.find((y) => y.id === a.id)!; x.active = !x.active; return d; })} className={`rounded-full px-3 py-1 text-sm font-extrabold ${a.active ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-600"}`}>{a.active ? "Tampil" : "Sembunyi"}</button>
          <button onClick={() => { setEditId(a.id); setForm(a); }} className="rounded-full bg-[#e0e7ff] px-3 py-1 text-sm font-extrabold text-indigo-700">Edit</button>
          <button onClick={() => { if (confirm("Hapus aplikasi " + a.name + " dari HP?")) upd((d: KumoData) => ({ ...d, apps: d.apps.filter((y) => y.id !== a.id) })); }} className="rounded-full bg-red-100 px-3 py-1 text-sm font-extrabold text-red-600">Hapus</button>
        </div>))}
    </div>
  </div>;
}

function OwnerPacks({ title, packs, save }: { title: string; packs: Pack[]; save: (p: Pack[]) => void }) {
  const [label, setLabel] = useState(""); const [price, setPrice] = useState("");
  return <div>
    <h4 className="mb-2 font-extrabold text-[#7b2d8b]">{title}</h4>
    <p className="mb-2 text-sm font-bold text-gray-500">Kosongkan harga = tampil “Tanya admin” di HP.</p>
    <div className="grid gap-2">
      {packs.map((p) => (
        <div key={p.id} className={`flex flex-wrap items-center gap-2 rounded-2xl bg-white p-2.5 shadow-sm ${p.active ? "" : "opacity-50"}`}>
          <input className={inputCls + " min-w-36 flex-1"} value={p.label} onChange={(e) => save(packs.map((x) => x.id === p.id ? { ...x, label: e.target.value } : x))} />
          <input type="number" placeholder="Tanya admin" className={inputCls + " w-32"} value={p.price ?? ""} onChange={(e) => save(packs.map((x) => x.id === p.id ? { ...x, price: e.target.value ? +e.target.value : null, note: undefined } : x))} />
          {p.note && <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-extrabold text-amber-700">{p.note}</span>}
          <button onClick={() => save(packs.map((x) => x.id === p.id ? { ...x, active: !x.active } : x))} className={`rounded-full px-3 py-1 text-sm font-extrabold ${p.active ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-600"}`}>{p.active ? "Aktif" : "Nonaktif"}</button>
          <button onClick={() => { if (confirm("Hapus paket " + p.label + "?")) save(packs.filter((x) => x.id !== p.id)); }} className="rounded-full bg-red-100 px-3 py-1 text-sm font-extrabold text-red-600">Hapus</button>
        </div>))}
    </div>
    <div className="mt-3 flex flex-wrap gap-2 rounded-3xl border-2 border-dashed border-[#ffb3c6] bg-white p-3">
      <input className={inputCls + " min-w-36 flex-1"} placeholder="Nama paket baru" value={label} onChange={(e) => setLabel(e.target.value)} />
      <input type="number" className={inputCls + " w-32"} placeholder="Harga (opsional)" value={price} onChange={(e) => setPrice(e.target.value)} />
      <button onClick={() => { if (!label.trim()) return; save([...packs, { id: uid(), label, price: price ? +price : null, active: true }]); setLabel(""); setPrice(""); }} className="rounded-full bg-[#ff477e] px-4 py-2 font-extrabold text-white">➕ Tambah Paket</button>
    </div>
  </div>;
}

function OwnerOrders({ data, upd }: any) {
  if (!data.orders.length) return <p className="rounded-3xl bg-white p-6 text-center font-bold text-gray-500">Belum ada pesanan masuk 🧾</p>;
  return <div className="grid gap-2">
    {data.orders.map((o: any) => (
      <div key={o.code} className="rounded-2xl bg-white p-3 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <b className="text-[#7b2d8b]">{o.code}</b>
          <span className={`rounded-full px-2 py-0.5 text-xs font-extrabold text-white ${o.status === "PAID" ? "bg-green-500" : o.status === "BATAL" ? "bg-gray-400" : "bg-amber-500"}`}>{o.status}</span>
          <span className="text-sm font-bold text-gray-500">{new Date(o.created).toLocaleString("id-ID")}</span>
          <span className="ml-auto font-extrabold text-[#c9184a]">{rp(o.total)}</span>
        </div>
        <p className="mt-1 font-bold text-gray-700">{o.items}</p>
        <p className="text-sm font-bold text-gray-500">{o.name} — {o.contact}</p>
        <div className="mt-2 flex gap-2">
          <button onClick={() => upd((d: KumoData) => { d.orders.find((x) => x.code === o.code)!.status = "PAID"; return d; })} className="rounded-full bg-green-500 px-4 py-1.5 font-extrabold text-white">✓ Verifikasi PAID</button>
          <button onClick={() => upd((d: KumoData) => { d.orders.find((x) => x.code === o.code)!.status = "MENUNGGU"; return d; })} className="rounded-full bg-amber-100 px-4 py-1.5 font-extrabold text-amber-700">Menunggu</button>
          <button onClick={() => upd((d: KumoData) => { d.orders.find((x) => x.code === o.code)!.status = "BATAL"; return d; })} className="rounded-full bg-gray-200 px-4 py-1.5 font-extrabold text-gray-600">Batalkan</button>
        </div>
      </div>))}
  </div>;
}

function OwnerSettings({ data, upd, setToast }: any) {
  const s = data.settings;
  const set = (k: string, v: string) => upd((d: KumoData) => ({ ...d, settings: { ...d.settings, [k]: v } }));
  return <div className="grid gap-3">
    <div className="grid grid-cols-1 gap-2 rounded-3xl bg-white p-3 sm:grid-cols-2">
      <Field label="Nama toko"><input className={inputCls} value={s.storeName} onChange={(e) => set("storeName", e.target.value)} /></Field>
      <Field label="Jam buka"><input className={inputCls} value={s.hours} onChange={(e) => set("hours", e.target.value)} /></Field>
      <Field label="Teks booting HP"><input className={inputCls} value={s.bootText} onChange={(e) => set("bootText", e.target.value)} /></Field>
      <Field label="Nomor WhatsApp admin (628…)"><input className={inputCls} value={s.waAdmin} onChange={(e) => set("waAdmin", e.target.value)} placeholder="Kosong = order ke grup WA" /></Field>
      <Field label="Link grup WhatsApp"><input className={inputCls} value={s.waGroup} onChange={(e) => set("waGroup", e.target.value)} /></Field>
      <Field label="Link grup Telegram"><input className={inputCls} value={s.tgGroup} onChange={(e) => set("tgGroup", e.target.value)} /></Field>
      <Field label="Link bot order"><input className={inputCls} value={s.bot} onChange={(e) => set("bot", e.target.value)} /></Field>
      <Field label="Link Facebook (kosong = link menyusul)"><input className={inputCls} value={s.fb} onChange={(e) => set("fb", e.target.value)} /></Field>
      <Field label="Link Instagram (kosong = link menyusul)"><input className={inputCls} value={s.ig} onChange={(e) => set("ig", e.target.value)} /></Field>
      <Field label="Wallpaper HP">
        <select className={inputCls} value={s.wallpaper} onChange={(e) => set("wallpaper", e.target.value)}>
          <option value="/assets/banner/banner-kumo-collective.webp">Banner Kumo</option>
          <option value="/assets/mentahan/background-kue-stroberi.jpg">Kue Stroberi</option>
          <option value="/assets/banner/logo-kumo-collection-robux.webp">Logo Robux</option>
          <option value="/assets/banner/logo-kumo-pulsa-kuota.webp">Pulsa & Kuota</option>
        </select>
      </Field>
    </div>
    <div className="flex flex-wrap gap-2">
      <button onClick={() => setToast("Pengaturan tersimpan ✓")} className="rounded-full bg-[#ff477e] px-5 py-2 font-extrabold text-white shadow">Simpan Pengaturan</button>
      <button onClick={() => { if (confirm("Reset semua data ke awal? Produk, aplikasi, harga, dan pesanan kembali seperti semula.")) { localStorage.removeItem(KEY); location.reload(); } }} className="rounded-full bg-red-100 px-5 py-2 font-extrabold text-red-600">Reset Data Awal</button>
    </div>
    <p className="rounded-2xl bg-[#fff3b0] p-3 text-sm font-bold">💸 Pembayaran tetap DANA manual. Status PAID hanya diubah owner setelah verifikasi bukti bayar di tab Pesanan.</p>
  </div>;
}
