import MotorcyclesClient from '@/components/MotorcyclesClient';
import MotorcyclesGrid from '@/components/MotorcyclesGrid';

async function getBikes() {
  const base = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002';
  const res = await fetch(`${base}/motorcycles`, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error('Failed to fetch motorcycles');
  return res.json();
}

export default async function Page() {
  const bikes = await getBikes();

  return (
    <main className="p-10 bg-gray-100 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">🏍️ มอเตอร์ไซค์ทั้งหมด</h1>
          <p className="text-sm text-gray-500">รวม {bikes.length} รุ่น</p>
        </div>

        <div className="mb-6">
          <MotorcyclesClient />
        </div>

        <div>
          <MotorcyclesGrid bikes={bikes} />
        </div>
      </div>
    </main>
  );
}
