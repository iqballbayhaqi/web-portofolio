import styles from "./not-found.module.css";

// 404 for any unknown URL (written to out/404.html). It renders in the bare root
// layout and uses scoped styles, see not-found.module.css.
export default function NotFound() {
  return (
    <main className={styles.page}>
      <div>
        <p className={styles.code}>{"// 404"}</p>
        <h1 className={styles.title}>Halaman tidak ditemukan</h1>
        <p className={styles.text}>Alamat ini tidak ada atau sudah dipindah.</p>
        <div className={styles.actions}>
          <a href="/" className={styles.primary}>
            Ke beranda
          </a>
          <a href="/#portfolio" className={styles.secondary}>
            Lihat portfolio
          </a>
        </div>
      </div>
    </main>
  );
}
