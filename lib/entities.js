import { CATS, ERAS } from '@/lib/util';

// Definisi form admin. type: text | textarea | number | decimal | select | date | bool | image
export const ENTITIES = {
  sites: {
    title: 'Situs cagar budaya', table: 'sites', slug: 'name', thumb: 'image', view: '/situs/', photos: 'site_id', order: 'id DESC',
    cols: { name: 'Nama', category: 'Kategori', kecamatan: 'Kecamatan', era: 'Era' },
    fields: [
      { name: 'name', label: 'Nama situs', type: 'text', required: true },
      { name: 'category', label: 'Kategori', type: 'select', required: true, options: CATS },
      { name: 'era', label: 'Era', type: 'select', required: true, options: ERAS },
      { name: 'year_label', label: 'Perkiraan masa/tahun (mis. Abad ke-14)', type: 'text' },
      { name: 'kecamatan', label: 'Kecamatan', type: 'text', required: true },
      { name: 'address', label: 'Alamat / desa', type: 'text' },
      { name: 'latitude', label: 'Latitude (mis. -7.7462)', type: 'decimal' },
      { name: 'longitude', label: 'Longitude (mis. 112.2181)', type: 'decimal' },
      { name: 'summary', label: 'Ringkasan (maks. 400 karakter)', type: 'textarea', required: true, max: 400 },
      { name: 'description', label: 'Deskripsi lengkap (pisahkan paragraf dengan baris kosong)', type: 'textarea', required: true, tall: true },
      { name: 'summary_en', label: 'Summary (English, opsional)', type: 'textarea', max: 400 },
      { name: 'description_en', label: 'Description (English, opsional)', type: 'textarea', tall: true },
      { name: 'image', label: 'Foto utama', type: 'image' },
      { name: 'alt_text', label: 'Teks alternatif foto (aksesibilitas)', type: 'text' },
      { name: 'is_featured', label: 'Tampilkan sebagai situs pilihan di beranda', type: 'bool' },
    ],
  },
  articles: {
    title: 'Artikel', table: 'articles', slug: 'title', thumb: 'image', view: '/artikel/', photos: 'article_id', order: 'id DESC',
    select: "*, to_char(created_at, 'YYYY-MM-DD') AS created",
    cols: { title: 'Judul', status: 'Status', created: 'Dibuat' },
    fields: [
      { name: 'title', label: 'Judul artikel', type: 'text', required: true },
      { name: 'status', label: 'Status', type: 'select', required: true, options: ['published', 'draft'] },
      { name: 'excerpt', label: 'Ringkasan singkat (maks. 400 karakter)', type: 'textarea', required: true, max: 400 },
      { name: 'body', label: 'Isi artikel (pisahkan paragraf dengan baris kosong)', type: 'textarea', required: true, tall: true },
      { name: 'title_en', label: 'Title (English, opsional)', type: 'text' },
      { name: 'body_en', label: 'Body (English, opsional)', type: 'textarea', tall: true },
      { name: 'image', label: 'Foto sampul', type: 'image' },
      { name: 'alt_text', label: 'Teks alternatif foto sampul', type: 'text' },
    ],
  },
  timeline: {
    title: 'Linimasa sejarah', table: 'timeline', order: 'sort_year ASC, id ASC',
    cols: { year_label: 'Tahun', era: 'Era', title: 'Judul' },
    fields: [
      { name: 'year_label', label: 'Label tahun (mis. 1042 atau Abad ke-14)', type: 'text', required: true },
      { name: 'sort_year', label: 'Tahun untuk pengurutan (angka)', type: 'number', required: true },
      { name: 'era', label: 'Era', type: 'select', required: true, options: ERAS },
      { name: 'title', label: 'Judul peristiwa', type: 'text', required: true },
      { name: 'description', label: 'Deskripsi', type: 'textarea', required: true },
      { name: 'title_en', label: 'Title (English, opsional)', type: 'text' },
      { name: 'description_en', label: 'Description (English, opsional)', type: 'textarea' },
    ],
  },
  events: {
    title: 'Agenda budaya', table: 'events', thumb: 'image', order: 'event_date DESC',
    select: "id, title, to_char(event_date, 'YYYY-MM-DD') AS event_date, location, description, image, alt_text",
    cols: { title: 'Judul', event_date: 'Tanggal', location: 'Lokasi' },
    fields: [
      { name: 'title', label: 'Nama agenda', type: 'text', required: true },
      { name: 'event_date', label: 'Tanggal', type: 'date', required: true },
      { name: 'location', label: 'Lokasi', type: 'text' },
      { name: 'description', label: 'Deskripsi', type: 'textarea' },
      { name: 'image', label: 'Poster / foto', type: 'image' },
      { name: 'alt_text', label: 'Teks alternatif foto', type: 'text' },
    ],
  },
  faq: {
    title: 'FAQ', table: 'faq', order: 'sort_order ASC, id ASC',
    cols: { question: 'Pertanyaan', sort_order: 'Urutan' },
    fields: [
      { name: 'question', label: 'Pertanyaan', type: 'text', required: true },
      { name: 'answer', label: 'Jawaban', type: 'textarea', required: true },
      { name: 'question_en', label: 'Question (English, opsional)', type: 'text' },
      { name: 'answer_en', label: 'Answer (English, opsional)', type: 'textarea' },
      { name: 'sort_order', label: 'Urutan tampil', type: 'number' },
    ],
  },
};
