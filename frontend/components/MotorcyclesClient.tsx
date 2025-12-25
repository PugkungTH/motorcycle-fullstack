"use client";

import { useMemo, useState } from 'react';
import MotorcycleCard from './MotorcycleCard';

type Bike = {
  id: number;
  name: string;
  brand: string;
  price: number;
  engine: string;
  cc: number;
  horsepower: number;
  weight: number;
  type: string;
  description: string;
  image?: string;
};

export default function MotorcyclesClient() {
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [sort, setSort] = useState('popular');
  const [results, setResults] = useState<any[] | null>(null);
  const [loading, setLoading] = useState(false);

  async function fetchResults() {
    setLoading(true);
    try {
      const base = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002';
      const q = new URLSearchParams();
      if (query) q.set('q', query);
      if (typeFilter !== 'All') q.set('type', typeFilter);
      if (sort === 'price-asc') q.set('sort', 'price-asc');
      if (sort === 'price-desc') q.set('sort', 'price-desc');

      const res = await fetch(`${base}/motorcycles?${q.toString()}`);
      const data = await res.json();
      setResults(data || []);
    } catch (e) {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div className="mb-6 flex flex-col md:flex-row gap-3 items-start md:items-center justify-between">
        <div className="flex gap-3 w-full md:w-auto">
          <input
            className="input"
            placeholder="ค้นหารุ่น หรือ แบรนด์..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <select className="select" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
            <option>All</option>
            <option>Sport</option>
            <option>Naked</option>
            <option>Roadster</option>
            <option>Scrambler</option>
            <option>Superbike</option>
            <option>Adventure</option>
          </select>
        </div>

        <div className="flex gap-3">
          <select className="select" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="popular">เรียงตามความนิยม</option>
            <option value="price-asc">ราคาต่ำ → สูง</option>
            <option value="price-desc">ราคาสูง → ต่ำ</option>
          </select>

          <button className="btn-primary" onClick={fetchResults}>
            ค้นหา
          </button>
        </div>
      </div>

      {loading && <div className="p-6 bg-white rounded-xl text-center">Loading…</div>}

      {results && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.length === 0 ? (
            <div className="p-8 bg-white rounded-xl text-center text-gray-500">ไม่พบผลลัพธ์</div>
          ) : (
            results.map((bike) => (
              <a key={bike.id} href={`/motorcycles/${bike.id}`} className="block bg-white rounded-2xl p-4">
                <div className="h-40 flex items-center justify-center overflow-hidden">
                  {bike.image ? <img src={bike.image} alt={bike.name} className="h-full object-contain" /> : <div className="text-gray-400">No Image</div>}
                </div>
                <h3 className="mt-4 text-lg font-semibold">{bike.name}</h3>
                <p className="text-sm text-gray-500">{bike.brand} • {bike.type}</p>
                <div className="mt-3 flex items-center justify-between">
                  <div className="text-sm text-gray-600">{bike.cc} cc • {bike.horsepower} hp</div>
                  <div className="text-red-600 font-bold">{bike.price.toLocaleString()} ฿</div>
                </div>
              </a>
            ))
          )}
        </div>
      )}
    </div>
  );
}
