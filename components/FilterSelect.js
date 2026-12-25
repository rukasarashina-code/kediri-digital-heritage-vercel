'use client';

// Pilihan filter yang langsung menerapkan filter saat diganti.
export default function FilterSelect({ id, name, label, all, value, options }) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <select id={id} name={name} defaultValue={value} onChange={(e) => e.target.form.requestSubmit()}>
        <option value="">{all}</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}
