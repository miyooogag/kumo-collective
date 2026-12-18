const rows = [
  [100, 11950, 13950], [200, 24100, 26900], [300, 36650, 39900], [400, 49050, 52900],
  [500, 59200, 63500], [600, 74308, 78900], [700, 86913, 91900], [800, 99518, 104900],
  [900, 112223, 117900], [1000, 119888, 125900], [1500, 188122, 196900],
  [2000, 252802, 263900], [5000, 625666, 645900],
];
const ff = [
  [5,763,1500],[12,1697,2500],[25,3884,4500],[50,5955,6500],[53,6788,7500],[64,8510,9500],[70,8510,9500],
  [100,11897,12900],[127,16219,17900],[140,16935,18900],[210,25478,27900],[323,39963,43900],[350,42367,46900],
  [355,42597,46900],[510,61824,67900],[645,77808,84900],[655,79680,86900],[720,85132,92900],[1075,127797,134900],[1080,128505,135900],
];
const ml: [string, number, number][] = [
  ["3 Diamonds",1637,2500],["5 Diamonds",1638,2500],["10 Diamonds",3299,4500],["12 Diamonds",3788,4900],
  ["14 Diamonds",4961,5900],["18 Diamonds",6006,7900],["19 Diamonds",5986,7900],["28 Diamonds",8749,10900],
  ["36 Diamonds",11520,13900],["44 Diamonds",12992,15900],["59 Diamonds",17549,20900],["74 Diamonds",22407,25900],
  ["85 Diamonds",24623,28900],["170 Diamonds",48995,54900],["222 Diamonds",65984,71900],["568 Diamonds",161662,174900],
  ["966 Diamonds",278404,294900],["2010 Diamonds",545454,569900],["Weekly Diamond Pass (WDP)",31147,34900],
  ["Weekly Elite Bundle",16677,19900],["Monthly Elite Bundle",89920,96900],
];
const zem: [string, number, number][] = [
  ["7 Zems",7410,8900],["14 Zems",9700,10900],["28 Zems",21200,23900],["29 Zems",29700,32900],
  ["58 Zems",37900,41900],["60 Zems",50100,54900],["125 Zems",94300,99900],["128 Zems",85200,91900],
];
const rp = (n: number) => "Rp" + n.toLocaleString("id-ID");
export default function StokRobux() {
  return (
    <main style={{ minHeight: "100vh", background: "linear-gradient(180deg,#fff5fa,#eaf7ff)", padding: 16, fontFamily: "system-ui,sans-serif", color: "#4a2b5c" }}>
      <div style={{ maxWidth: 640, margin: "0 auto" }}>
        <h1 style={{ fontSize: 26, fontWeight: 900 }}>💎 Stok Robux — ambil di Itemku</h1>
        <p style={{ fontWeight: 700, color: "#7b2d8b" }}>Halaman ini buat owner aja. Kalau ada yang order Robux, ambil stoknya dari Itemku di sini:</p>
        <a href="https://www.itemku.com" target="_blank" rel="noreferrer"
          style={{ display: "block", textAlign: "center", background: "#ff477e", color: "#fff", fontWeight: 900, padding: "14px", borderRadius: 999, margin: "14px 0", textDecoration: "none", boxShadow: "0 8px 20px rgba(255,71,126,.35)" }}>
          Buka Itemku ↗
        </a>
        <ol style={{ fontWeight: 700, lineHeight: 1.7, paddingLeft: 20 }}>
          <li>Buka Itemku, cari <b>Gift Robux</b></li>
          <li>Pilih nominal sesuai orderan pembeli</li>
          <li>Cek harga modalnya masih sama kayak tabel di bawah</li>
          <li>Bayar, lalu kirim Robux-nya ke username pembeli</li>
          <li>Kirim bukti ke pembeli lewat WhatsApp</li>
        </ol>
        <div style={{ background: "#fff", borderRadius: 24, padding: 14, marginTop: 16, boxShadow: "0 8px 24px rgba(120,70,160,.12)" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontWeight: 700 }}>
            <thead><tr style={{ color: "#c9184a", textAlign: "left" }}><th style={{ padding: 8 }}>Robux</th><th>Modal Itemku</th><th>Harga Jual Kumo</th><th>Untung</th></tr></thead>
            <tbody>
              {rows.map(([n, modal, jual]) => (
                <tr key={n} style={{ borderTop: "1px solid #ffe5ec" }}>
                  <td style={{ padding: 8 }}>{n.toLocaleString("id-ID")}</td><td>{rp(modal)}</td><td>{rp(jual)}</td>
                  <td style={{ color: "#16a34a" }}>{rp(jual - modal)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h2 style={{ fontSize: 22, fontWeight: 900, marginTop: 28 }}>🔥 Stok Diamond Free Fire — Itemku</h2>
        <p style={{ fontWeight: 700, color: "#7b2d8b" }}>Cari diamond Free Fire di Itemku (penjual di screenshot: JAGOANKONTER).</p>
        <div style={{ background: "#fff", borderRadius: 24, padding: 14, marginTop: 12, boxShadow: "0 8px 24px rgba(120,70,160,.12)" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontWeight: 700 }}>
            <thead><tr style={{ color: "#c9184a", textAlign: "left" }}><th style={{ padding: 8 }}>Diamonds</th><th>Modal</th><th>Harga Jual</th><th>Untung</th></tr></thead>
            <tbody>{ff.map(([n, modal, jual]) => (
              <tr key={n} style={{ borderTop: "1px solid #ffe5ec" }}><td style={{ padding: 8 }}>{n}</td><td>{rp(modal)}</td><td>{rp(jual)}</td><td style={{ color: "#16a34a" }}>{rp(jual - modal)}</td></tr>
            ))}</tbody>
          </table>
        </div>
        <h2 style={{ fontSize: 22, fontWeight: 900, marginTop: 28 }}>⚔️ Stok Diamond Mobile Legends — Itemku</h2>
        <p style={{ fontWeight: 700, color: "#7b2d8b" }}>Cari diamond Mobile Legends di Itemku (penjual di screenshot: Iqbal gimang store). Minta ID + Server pembeli.</p>
        <div style={{ background: "#fff", borderRadius: 24, padding: 14, marginTop: 12, boxShadow: "0 8px 24px rgba(120,70,160,.12)" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontWeight: 700 }}>
            <thead><tr style={{ color: "#c9184a", textAlign: "left" }}><th style={{ padding: 8 }}>Paket</th><th>Modal</th><th>Harga Jual</th><th>Untung</th></tr></thead>
            <tbody>{ml.map(([n, modal, jual]) => (
              <tr key={n} style={{ borderTop: "1px solid #ffe5ec" }}><td style={{ padding: 8 }}>{n}</td><td>{rp(modal)}</td><td>{rp(jual)}</td><td style={{ color: "#16a34a" }}>{rp(jual - modal)}</td></tr>
            ))}</tbody>
          </table>
        </div>
        <h2 style={{ fontSize: 22, fontWeight: 900, marginTop: 28 }}>💗 Stok Zem Zepeto — Itemku</h2>
        <p style={{ fontWeight: 700, color: "#7b2d8b" }}>Cari Zem Zepeto di Itemku. Yang di atas Rp100 ribu nggak dimasukin.</p>
        <div style={{ background: "#fff", borderRadius: 24, padding: 14, marginTop: 12, boxShadow: "0 8px 24px rgba(120,70,160,.12)" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontWeight: 700 }}>
            <thead><tr style={{ color: "#c9184a", textAlign: "left" }}><th style={{ padding: 8 }}>Paket</th><th>Modal</th><th>Harga Jual</th><th>Untung</th></tr></thead>
            <tbody>{zem.map(([n, modal, jual]) => (
              <tr key={n} style={{ borderTop: "1px solid #ffe5ec" }}><td style={{ padding: 8 }}>{n}</td><td>{rp(modal)}</td><td>{rp(jual)}</td><td style={{ color: "#16a34a" }}>{rp(jual - modal)}</td></tr>
            ))}</tbody>
          </table>
        </div>
        <p style={{ fontWeight: 700, color: "#9d6bc2", marginTop: 12 }}>Harga modal dari screenshot 18 Des 2026. Kalau harga Itemku naik, kabarin Max biar harga jualnya disesuaikan.</p>
      </div>
    </main>
  );
}
