const rows = [
  [100, 11950, 13950], [200, 24100, 26900], [300, 36650, 39900], [400, 49050, 52900],
  [500, 59200, 63500], [600, 74308, 78900], [700, 86913, 91900], [800, 99518, 104900],
  [900, 112223, 117900], [1000, 119888, 125900], [1500, 188122, 196900],
  [2000, 252802, 263900], [5000, 625666, 645900],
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
        <p style={{ fontWeight: 700, color: "#9d6bc2", marginTop: 12 }}>Harga modal dari screenshot 18 Des 2026. Kalau harga Itemku naik, kabarin Max biar harga jualnya disesuaikan.</p>
      </div>
    </main>
  );
}
