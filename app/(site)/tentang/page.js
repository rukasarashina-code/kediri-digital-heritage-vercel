import Link from 'next/link';
import { q } from '@/lib/db';
import { getT, lf } from '@/lib/i18n';
import { getUser } from '@/lib/auth';
import { sendMessage } from '@/lib/actions';

export const dynamic = 'force-dynamic';
export async function generateMetadata() { const { t } = await getT(); return { title: t('about_title') }; }

export default async function AboutPage() {
  const { lang, t } = await getT();
  const me = await getUser();
  const faqs = await q('SELECT * FROM faq ORDER BY sort_order, id');
  return (
    <div className="wrap two-col" style={{ paddingTop: '2rem' }}>
      <div>
        <div className="page-head"><h1>{t('about_title')}</h1></div>
        <div className="prose">
          <p>Kediri Digital Heritage adalah sistem informasi heritage berbasis website yang mendokumentasikan situs, candi, arca, prasasti, dan cerita sejarah di Kabupaten Kediri. Proyek ini dikembangkan sebagai Capstone Project mahasiswa Fakultas Teknik dan Ilmu Komputer, UN PGRI Kediri.</p>
          <p>Tujuannya sederhana: menyatukan informasi yang tersebar menjadi satu tempat yang mudah dicari, enak dibaca, dan dapat diakses dari ponsel maupun komputer.</p>
          <p>Data awal pada website ini perlu diverifikasi dan dilengkapi bersama Dinas Pariwisata dan Kebudayaan Kabupaten Kediri. Jika Anda menemukan data yang kurang tepat, kirim laporan lewat formulir di samping.</p>
          <p><Link className="btn ghost" href="/unduh">{t('download_title')}</Link></p>
        </div>
        <h2 style={{ marginTop: '2.5rem' }}>{t('faq')}</h2>
        {faqs.map((f) => (
          <details className="faq" key={f.id}><summary>{lf(f, 'question', lang)}</summary><p style={{ margin: '.7rem 0 0' }}>{lf(f, 'answer', lang)}</p></details>
        ))}
      </div>
      <div id="kontak" style={{ paddingTop: '2rem' }}>
        <form action={sendMessage} className="card-form">
          <h2>{t('contact')}</h2>
          <label htmlFor="n">{t('name')}</label><input id="n" type="text" name="name" required maxLength={100} defaultValue={me?.name || ''} />
          <label htmlFor="m">{t('email')}</label><input id="m" type="email" name="email" required maxLength={120} defaultValue={me?.email || ''} />
          <label htmlFor="t">{t('type')}</label>
          <select id="t" name="type"><option>Kontak</option><option>Saran</option><option>Laporan data</option></select>
          <label htmlFor="ms">{t('message')}</label><textarea id="ms" name="message" required maxLength={3000}></textarea>
          <p style={{ marginTop: '1rem' }}><button className="btn" type="submit">{t('send')}</button></p>
        </form>
      </div>
    </div>
  );
}
