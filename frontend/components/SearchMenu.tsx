"use client";
import { useState } from 'react';

const TYPES = [
  'Any',
  'Supercharged Sport',
  'Superbike',
  'Sport',
  'Sport (Entry)',
  'Hyper Naked',
  'Naked',
  'Adventure',
  'Cruiser',
  'Offroad',
  'Dual-Sport',
];

export default function SearchMenu() {
  const [open, setOpen] = useState(false);
  const [maxPrice, setMaxPrice] = useState('');
  const [type, setType] = useState('Any');
  const [results, setResults] = useState<any[] | null>(null);
  const [loading, setLoading] = useState(false);

  async function doSearch(e?: React.FormEvent) {
    e?.preventDefault();
    setLoading(true);
    try {
      const base = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002';
      const params = new URLSearchParams();
      if (type && type !== 'Any') params.set('type', type);
      if (maxPrice) params.set('maxPrice', String(Number(maxPrice)));
      params.set('sort', 'price-desc');
      const res = await fetch(`${base}/motorcycles?${params.toString()}`);
      const data = await res.json();
      setResults(data.slice(0, 3));
    } finally {
      setLoading(false);
      setOpen(true);
    }
  }

  return (
    <div className="relative">
      <button className="px-3 py-2 rounded-md border" onClick={() => setOpen((s) => !s)}>
        🔍 ค้นหาพิเศษ
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 p-4 rounded-2xl" style={{ backgroundColor: 'var(--card-bg)', border: '1px solid rgba(255,255,255,0.03)' }}>
          <form onSubmit={doSearch} className="space-y-3">
            <div>
              <label className="text-sm subtle">Max price (THB)</label>
              <input type="number" className="input mt-1" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="e.g. 500000" />
            </div>

            <div>
              <label className="text-sm subtle">Type</label>
              <select className="select mt-1 w-full" value={type} onChange={(e) => setType(e.target.value)}>
                {TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-between">
              <button type="submit" className="btn-primary" disabled={loading}>{loading ? 'Searching...' : 'Search'}</button>
              <button type="button" className="px-3 py-2 rounded-md subtle" onClick={() => { setResults(null); setOpen(false); }}>Close</button>
            </div>
          </form>

          {results && (
            <div className="mt-4">
              <h4 className="text-sm heading">Top matches</h4>
              <div className="mt-3 space-y-3">
                {results.length === 0 && <div className="subtle">ไม่พบรุ่นที่ตรงกับเงื่อนไข</div>}
                {results.map((b) => (
                  <div key={b.id} className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(255,255,255,0.01)' }}>
                    <div className="flex items-center space-x-3">
                      <img src={b.image} alt={b.name} className="w-16 h-12 object-contain rounded" />
                      <div>
                        <div className="text-sm font-semibold">{b.name}</div>
                        <div className="text-xs subtle">{b.type} • ฿{b.price.toLocaleString()}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
