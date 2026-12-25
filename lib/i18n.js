import { cookies } from 'next/headers';

export const DICT = {
  id: {
    skip: 'Lewati ke konten', nav_home: 'Beranda', nav_sites: 'Situs', nav_map: 'Peta', nav_timeline: 'Linimasa', nav_gallery: 'Galeri', nav_articles: 'Artikel', nav_events: 'Agenda', nav_about: 'Tentang',
    login: 'Masuk', logout: 'Keluar', register: 'Daftar', dashboard: 'Dashboard Admin', profile: 'Profil saya', theme: 'Ganti tema', font_down: 'Perkecil huruf', font_up: 'Perbesar huruf', hello: 'Hai',
    hero_kicker: 'Arsip digital Kabupaten Kediri', hero_sub: 'Jelajahi candi, arca, prasasti, dan cerita dari masa Kadiri hingga kini, lengkap dengan peta, linimasa, dan galeri.',
    search_ph: 'Cari candi, arca, prasasti…', search: 'Cari', explore_sites: 'Jelajahi situs', open_map: 'Buka peta', hero_cap: 'Monumen Simpang Lima Gumul, Kediri',
    stat_sites: 'Situs terdata', stat_articles: 'Artikel', stat_photos: 'Foto', stat_timeline: 'Peristiwa sejarah',
    featured: 'Situs pilihan', view_all: 'Lihat semua', read_more: 'Selengkapnya', latest_articles: 'Artikel terbaru', upcoming_events: 'Agenda mendatang',
    timeline_teaser: 'Perjalanan waktu', timeline_title: 'Perjalanan Waktu: Jejak Sejarah Kediri', timeline_empty: 'Belum ada peristiwa. Admin dapat menambahkannya dari dashboard.', timeline_hint: 'Klik kartu untuk membaca detail.',
    map_teaser: 'Sebaran situs di peta', map_title: 'Peta Sebaran Situs',
    all: 'Semua', category: 'Kategori', district: 'Kecamatan', era: 'Era', filter: 'Terapkan', reset: 'Atur ulang', no_results: 'Tidak ada hasil. Coba kata kunci atau filter lain.',
    directions: 'Rute ke lokasi', open_maps: 'Buka di Google Maps', reviews: 'Ulasan pengunjung', write_review: 'Tulis ulasan', rating: 'Penilaian', comment: 'Komentar', send: 'Kirim', login_to_review: 'Masuk untuk menulis ulasan.', no_reviews: 'Belum ada ulasan.', related: 'Situs lain yang mungkin menarik', views: 'kali dilihat',
    address: 'Alamat', coordinates: 'Koordinat', map_region: 'Peta lokasi', detail: 'Detail', route: 'Rute',
    gallery_title: 'Galeri Foto', gallery_empty: 'Belum ada foto. Admin dapat menambahkannya dari dashboard.',
    articles_title: 'Artikel & Berita Heritage', events_title: 'Agenda Budaya', no_events: 'Belum ada agenda.', past_events: 'Agenda yang sudah lewat',
    about_title: 'Tentang Kami', faq: 'Pertanyaan umum', contact: 'Kontak, saran, dan laporan data', name: 'Nama', email: 'Email', type: 'Jenis pesan', message: 'Pesan',
    download_title: 'Unduh Data', footer_tag: 'Dokumentasi digital warisan sejarah Kabupaten Kediri.', sites_title: 'Direktori Situs Cagar Budaya', results: 'hasil', back: 'Kembali', by: 'oleh',
    password: 'Password', no_account: 'Belum punya akun?', save: 'Simpan', change_password: 'Ganti password', old_password: 'Password lama', new_password: 'Password baru',
  },
  en: {
    skip: 'Skip to content', nav_home: 'Home', nav_sites: 'Sites', nav_map: 'Map', nav_timeline: 'Timeline', nav_gallery: 'Gallery', nav_articles: 'Articles', nav_events: 'Events', nav_about: 'About',
    login: 'Log in', logout: 'Log out', register: 'Sign up', dashboard: 'Admin Dashboard', profile: 'My profile', theme: 'Toggle theme', font_down: 'Smaller text', font_up: 'Larger text', hello: 'Hi',
    hero_kicker: 'Digital archive of Kediri Regency', hero_sub: 'Explore temples, statues, inscriptions and stories from the Kadiri era to today, with a map, timeline and gallery.',
    search_ph: 'Search temples, statues, inscriptions…', search: 'Search', explore_sites: 'Explore sites', open_map: 'Open map', hero_cap: 'Simpang Lima Gumul Monument, Kediri',
    stat_sites: 'Recorded sites', stat_articles: 'Articles', stat_photos: 'Photos', stat_timeline: 'Historical events',
    featured: 'Featured sites', view_all: 'View all', read_more: 'Read more', latest_articles: 'Latest articles', upcoming_events: 'Upcoming events',
    timeline_teaser: 'Through time', timeline_title: 'Through Time: Traces of Kediri History', timeline_empty: 'No events yet. Admins can add them from the dashboard.', timeline_hint: 'Click a card for details.',
    map_teaser: 'Sites on the map', map_title: 'Site Map',
    all: 'All', category: 'Category', district: 'District', era: 'Era', filter: 'Apply', reset: 'Reset', no_results: 'No results. Try another keyword or filter.',
    directions: 'Directions', open_maps: 'Open in Google Maps', reviews: 'Visitor reviews', write_review: 'Write a review', rating: 'Rating', comment: 'Comment', send: 'Send', login_to_review: 'Log in to write a review.', no_reviews: 'No reviews yet.', related: 'You may also like', views: 'views',
    address: 'Address', coordinates: 'Coordinates', map_region: 'Location map', detail: 'Details', route: 'Route',
    gallery_title: 'Photo Gallery', gallery_empty: 'No photos yet. Admins can add them from the dashboard.',
    articles_title: 'Heritage Articles & News', events_title: 'Cultural Events', no_events: 'No events yet.', past_events: 'Past events',
    about_title: 'About Us', faq: 'FAQ', contact: 'Contact, feedback and data reports', name: 'Name', email: 'Email', type: 'Message type', message: 'Message',
    download_title: 'Data Download', footer_tag: 'Digital documentation of the heritage of Kediri Regency.', sites_title: 'Heritage Site Directory', results: 'results', back: 'Back', by: 'by',
    password: 'Password', no_account: "Don't have an account?", save: 'Save', change_password: 'Change password', old_password: 'Current password', new_password: 'New password',
  },
};

// Pesan singkat lewat ?msg=kode (kode berakhiran _bad = pesan galat)
export const FLASH = {
  id: {
    review_ok: 'Ulasan terkirim. Terima kasih!', review_bad: 'Isi penilaian (1-5) dan komentar (maks. 1000 karakter).',
    sent_ok: 'Terima kasih, pesan Anda sudah terkirim.', sent_bad: 'Lengkapi nama, email yang valid, dan pesan.',
    login_needed: 'Silakan masuk terlebih dahulu.', registered: 'Akun berhasil dibuat. Selamat datang!',
    pw_ok: 'Password diganti.', pw_bad: 'Password lama salah atau password baru kurang dari 6 karakter.', name_ok: 'Nama diperbarui.',
    saved: 'Data tersimpan.', deleted: 'Data dihapus.', done: 'Perubahan disimpan.', self_bad: 'Anda tidak dapat mengubah atau menghapus akun sendiri.',
  },
  en: {
    review_ok: 'Review submitted. Thank you!', review_bad: 'Please give a rating (1-5) and a comment (max. 1000 characters).',
    sent_ok: 'Thank you, your message has been sent.', sent_bad: 'Please fill in your name, a valid email and a message.',
    login_needed: 'Please log in first.', registered: 'Account created. Welcome!',
    pw_ok: 'Password changed.', pw_bad: 'Wrong current password, or the new password is shorter than 6 characters.', name_ok: 'Name updated.',
    saved: 'Saved.', deleted: 'Deleted.', done: 'Changes saved.', self_bad: 'You cannot modify or delete your own account.',
  },
};

export async function getLang() {
  const c = (await cookies()).get('lang')?.value;
  return c === 'en' ? 'en' : 'id';
}
export function makeT(lang) {
  return (k) => DICT[lang]?.[k] ?? DICT.id[k] ?? k;
}
export async function getT() {
  const lang = await getLang();
  return { lang, t: makeT(lang) };
}
/** Ambil kolom bilingual: pakai *_en bila bahasa Inggris dan terisi. */
export function lf(row, field, lang) {
  if (lang === 'en' && row[field + '_en']) return row[field + '_en'];
  return row[field] ?? '';
}
