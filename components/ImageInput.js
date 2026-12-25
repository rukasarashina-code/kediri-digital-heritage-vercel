'use client';

// Foto dikecilkan di browser (maks. 1600 px) agar muat dalam batas upload Vercel (4,5 MB per permintaan).
async function shrink(file, max = 1600) {
  if (!file.type.startsWith('image/') || file.type === 'image/gif') return file;
  try {
    const bmp = await createImageBitmap(file);
    const s = Math.min(1, max / Math.max(bmp.width, bmp.height));
    if (s === 1 && file.size < 1.2 * 1024 * 1024) return file;
    const c = document.createElement('canvas');
    c.width = Math.round(bmp.width * s);
    c.height = Math.round(bmp.height * s);
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    const blob = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.85));
    if (!blob) return file;
    return new File([blob], file.name.replace(/\.\w+$/, '') + '.jpg', { type: 'image/jpeg' });
  } catch {
    return file;
  }
}

export default function ImageInput({ id, name, multiple = false, required = false }) {
  async function onChange(e) {
    const input = e.target;
    const files = Array.from(input.files || []);
    if (!files.length) return;
    const out = await Promise.all(files.map((f) => shrink(f)));
    const dt = new DataTransfer();
    out.forEach((f) => dt.items.add(f));
    input.files = dt.files;
  }
  return <input type="file" id={id} name={name} multiple={multiple} required={required} accept="image/jpeg,image/png,image/webp,image/gif" onChange={onChange} />;
}
