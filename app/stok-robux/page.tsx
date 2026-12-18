const rows = [
  [100, 13950], [200, 26900], [300, 39900], [400, 52900],
  [500, 63500], [600, 78900], [700, 91900], [800, 104900],
  [900, 117900], [1000, 125900], [1500, 196900],
  [2000, 263900], [5000, 645900],
];
const ff = [
  [5,1500],[12,2500],[25,4500],[50,6500],[53,7500],[64,9500],[70,9500],
  [100,12900],[127,17900],[140,18900],[210,27900],[323,43900],[350,46900],
  [355,46900],[510,67900],[645,84900],[655,86900],[720,92900],[1075,134900],[1080,135900],
];
const ml: [string, number][] = [
  ["3 Diamonds",2500],["5 Diamonds",2500],["10 Diamonds",4500],["12 Diamonds",4900],
  ["14 Diamonds",5900],["18 Diamonds",7900],["19 Diamonds",7900],["28 Diamonds",10900],
  ["36 Diamonds",13900],["44 Diamonds",15900],["59 Diamonds",20900],["74 Diamonds",25900],
  ["85 Diamonds",28900],["170 Diamonds",54900],["222 Diamonds",71900],["568 Diamonds",174900],
  ["966 Diamonds",294900],["2010 Diamonds",569900],["Weekly Diamond Pass (WDP)",34900],
  ["Weekly Elite Bundle",19900],["Monthly Elite Bundle",96900],
];
const zem: [string, number][] = [
  ["7 Zems",8900],["14 Zems",10900],["28 Zems",23900],["29 Zems",32900],
  ["58 Zems",41900],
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
