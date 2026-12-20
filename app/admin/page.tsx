import type { Metadata } from "next";
import Script from "next/script";
import "./admin.css";

export const metadata: Metadata = {
  title: "Content Dashboard | Iqbal Baihaqi",
  robots: { index: false, follow: false },
};

/**
 * Content dashboard for data.json. The markup is the static shell the dashboard
 * script fills in; the logic itself stays in public/admin.js (plain DOM code, no
 * build step), loaded once React has hydrated this page.
 */
export default function AdminPage() {
  return (
    <>
      <div className="gate" id="gate">
        <h2>
          Memuat <span style={{ color: "var(--accent)" }}>data.json</span>…
        </h2>
        <p id="gate-msg">Menghubungi sumber data lokal.</p>
        <div id="gate-actions" style={{ display: "none", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
          <label className="btn btn-primary" style={{ cursor: "pointer" }}>
            Pilih data.json manual
            <input type="file" id="file-input" accept=".json,application/json" hidden />
          </label>
          <button className="btn" id="gate-retry">
            Coba lagi
          </button>
        </div>
      </div>

      <div className="app">
        <header className="topbar">
          <div className="brand">
            CONTENT<span>.</span>DASHBOARD
          </div>
          <div className="status" id="status">
            <span className="dot" />
            <span id="status-text">memuat…</span>
          </div>
          <div className="spacer" />
          <button className="btn btn-sm" id="btn-json">
            {"{ } Lihat JSON"}
          </button>
          <button className="btn btn-sm" id="btn-reset">
            Reset
          </button>
          <button className="btn btn-sm" id="btn-copy">
            Copy JSON
          </button>
          <button className="btn btn-sm btn-primary" id="btn-download">
            ↓ Download data.json
          </button>
        </header>

        <nav className="sidebar" id="sidebar" />
        <main className="main" id="main" />
      </div>

      <div className="backdrop" id="backdrop" />
      <aside className="drawer" id="drawer">
        <div className="drawer-head">
          <h3>data.json</h3>
          <span className="status" id="json-size" />
          <button className="btn-icon" id="drawer-close">
            ✕
          </button>
        </div>
        <pre id="json-preview" />
      </aside>

      <div className="toast" id="toast" />

      <Script src="/admin.js" strategy="afterInteractive" />
    </>
  );
}
