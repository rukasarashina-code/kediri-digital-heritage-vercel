import Link from 'next/link';

export const metadata = { title: 'Halaman tidak ditemukan' };

export default function NotFound() {
  return (
    <div className="narrow" style={{ textAlign: 'center' }}>
      <h1>404</h1>
      <p>Halaman yang Anda cari tidak ditemukan.</p>
      <p><Link className="btn" href="/">Kembali ke beranda</Link></p>
    </div>
  );
}
