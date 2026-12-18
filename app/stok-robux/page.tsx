const rows = [
  [100, 13000], [200, 25500], [300, 38000], [400, 50500],
  [500, 61500], [600, 76500], [700, 89000], [800, 102000],
  [900, 114500], [1000, 122000], [1500, 190500],
  [2000, 255000], [5000, 628000],
];
const ff = [
  [5,2500],[12,4500],[25,4500],[50,6500],[53,7500],[64,9500],[70,9500],
  [100,13000],[127,17500],[140,18000],[210,26500],[323,41000],[350,43500],
  [355,44000],[510,64000],[645,80000],[655,82000],[720,87500],[1075,130000],[1080,131000],
];
const ml: [string, number][] = [
  ["3 Diamonds",2500],["5 Diamonds",2500],["10 Diamonds",4000],["12 Diamonds",4900],
  ["14 Diamonds",5500],["18 Diamonds",7000],["19 Diamonds",6500],["28 Diamonds",9500],
  ["36 Diamonds",13000],["44 Diamonds",14000],["59 Diamonds",19000],["74 Diamonds",23500],
  ["85 Diamonds",26000],["170 Diamonds",50000],["222 Diamonds",68000],["568 Diamonds",164000],
  ["966 Diamonds",280500],["2010 Diamonds",547500],["Weekly Diamond Pass (WDP)",32500],
  ["Weekly Elite Bundle",18000],["Monthly Elite Bundle",92000],
];
const zem: [string, number][] = [
  ["7 Zems",8000],["14 Zems",10500],["28 Zems",22500],["29 Zems",31000],
  ["58 Zems",39000],
];
const rp = (n: number) => "Rp" + n.toLocaleString("id-ID");
export default function StokRobux() {
  return (
    <main style={{ minHeight: "100vh", background: "linear-gradient(180deg,#fff5fa,#eaf7ff)", padding: 16, fontFamily: "system-ui,sans-serif", color: "#4a2b5c" }}>
      <div style={{ maxWidth: 640, margin: "0 auto" }}>
        <h1 style={{ fontSize: 26, fontWeight: 900 }}>💎 Stok Robux — ambil di Itemku</h1>
        <p style={{ fontWeight: 700, color: "#7b2d8b" }}>Catatan ambil stok buat owner. Harga modal nggak ditampilkan di halaman ini — tanya Max di chat kalau butuh angkanya.</p>
        <a href="https://www.itemku.com" target="_blank" rel="noreferrer"
          style={{ display: "block", textAlign: "center", background: "#ff477e", color: "#fff", fontWeight: 900, padding: "14px", borderRadius: 999, margin: "14px 0", textDecoration: "none", boxShadow: "0 8px 20px rgba(255,71,126,.35)" }}>
          Buka Itemku ↗
        </a>
        <ol style={{ fontWeight: 700, lineHeight: 1.7, paddingLeft: 20 }}>
          <li>Buka Itemku, cari <b>Gift Robux</b></li>
          <li>Pilih nominal sesuai orderan pembeli</li>
          <li>Cek harga di Itemku masih di bawah harga jual Kumo di tabel bawah</li>
          <li>Bayar, lalu kirim Robux-nya ke username pembeli</li>
          <li>Kirim bukti ke pembeli lewat WhatsApp</li>
        </ol>
        <div style={{ background: "#fff", borderRadius: 24, padding: 14, marginTop: 16, boxShadow: "0 8px 24px rgba(120,70,160,.12)" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontWeight: 700 }}>
            <thead><tr style={{ color: "#c9184a", textAlign: "left" }}><th style={{ padding: 8 }}>Robux</th><th>Harga Jual Kumo</th></tr></thead>
            <tbody>
              {rows.map(([n, jual]) => (
                <tr key={n} style={{ borderTop: "1px solid #ffe5ec" }}>
                  <td style={{ padding: 8 }}>{n.toLocaleString("id-ID")}</td><td>{rp(jual)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h2 style={{ fontSize: 22, fontWeight: 900, marginTop: 28 }}>🔥 Stok Diamond Free Fire — Itemku</h2>
        <p style={{ fontWeight: 700, color: "#7b2d8b" }}>Cari diamond Free Fire di Itemku.</p>
        <div style={{ background: "#fff", borderRadius: 24, padding: 14, marginTop: 12, boxShadow: "0 8px 24px rgba(120,70,160,.12)" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontWeight: 700 }}>
            <thead><tr style={{ color: "#c9184a", textAlign: "left" }}><th style={{ padding: 8 }}>Diamonds</th><th>Harga Jual</th></tr></thead>
            <tbody>{ff.map(([n, jual]) => (
              <tr key={n} style={{ borderTop: "1px solid #ffe5ec" }}><td style={{ padding: 8 }}>{n}</td><td>{rp(jual)}</td></tr>
            ))}</tbody>
          </table>
        </div>
        <h2 style={{ fontSize: 22, fontWeight: 900, marginTop: 28 }}>⚔️ Stok Diamond Mobile Legends — Itemku</h2>
        <p style={{ fontWeight: 700, color: "#7b2d8b" }}>Cari diamond Mobile Legends di Itemku. Minta ID + Server pembeli.</p>
        <div style={{ background: "#fff", borderRadius: 24, padding: 14, marginTop: 12, boxShadow: "0 8px 24px rgba(120,70,160,.12)" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontWeight: 700 }}>
            <thead><tr style={{ color: "#c9184a", textAlign: "left" }}><th style={{ padding: 8 }}>Paket</th><th>Harga Jual</th></tr></thead>
            <tbody>{ml.map(([n, jual]) => (
              <tr key={n} style={{ borderTop: "1px solid #ffe5ec" }}><td style={{ padding: 8 }}>{n}</td><td>{rp(jual)}</td></tr>
            ))}</tbody>
          </table>
        </div>
        <h2 style={{ fontSize: 22, fontWeight: 900, marginTop: 28 }}>💗 Stok Zem Zepeto — Itemku</h2>
        <p style={{ fontWeight: 700, color: "#7b2d8b" }}>Cari Zem Zepeto di Itemku. Yang di atas Rp50 ribu nggak dimasukin.</p>
        <div style={{ background: "#fff", borderRadius: 24, padding: 14, marginTop: 12, boxShadow: "0 8px 24px rgba(120,70,160,.12)" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontWeight: 700 }}>
            <thead><tr style={{ color: "#c9184a", textAlign: "left" }}><th style={{ padding: 8 }}>Paket</th><th>Harga Jual</th></tr></thead>
            <tbody>{zem.map(([n, jual]) => (
              <tr key={n} style={{ borderTop: "1px solid #ffe5ec" }}><td style={{ padding: 8 }}>{n}</td><td>{rp(jual)}</td></tr>
            ))}</tbody>
          </table>
        </div>
        <p style={{ fontWeight: 700, color: "#9d6bc2", marginTop: 12 }}>Kalau harga di Itemku naik mendekati harga jual, kabarin Max biar harga jualnya disesuaikan.</p>
      </div>
    </main>
  );
}
