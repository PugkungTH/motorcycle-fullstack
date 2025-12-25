import Link from 'next/link';
import dynamic from 'next/dynamic';

const Gallery = dynamic(() => import('@/components/Gallery'), { ssr: false });

async function getBike(id: string) {
  const base = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002';
  const res = await fetch(`${base}/motorcycles/${id}`, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error('Failed to fetch motorcycle');
  return res.json();
}

export default async function Page({ params }: any) {
  const bike = await getBike(params.id);

  return (
    <main className="min-h-screen bg-zinc-100 p-10">
      <Link href="/motorcycles" className="text-blue-500">← กลับรายการ</Link>

      <div className="bg-white rounded-xl shadow p-8 mt-6 max-w-4xl mx-auto">
        <div className="detail-grid">
          <div>
              {bike.gallery && bike.gallery.length > 0 ? (
                <Gallery images={bike.gallery} />
              ) : bike.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={bike.image} alt={bike.name} className="detail-image" />
              ) : (
                <div className="w-full h-72 bg-gray-50 rounded-lg flex items-center justify-center text-gray-400">No image</div>
              )}
          </div>

          <div>
            <h1 className="text-3xl font-bold">{bike.brand} {bike.name}</h1>

            <div className="mt-3 flex items-center gap-3">
              <span className="badge">{bike.type}</span>
              <span className="price text-xl">{bike.price.toLocaleString()} บาท</span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 text-sm text-gray-700">
              <div>เครื่องยนต์: <span className="font-medium">{bike.engine}</span></div>
              <div>CC: <span className="font-medium">{bike.cc}</span></div>
              <div>แรงม้า: <span className="font-medium">{bike.horsepower}</span></div>
              <div>น้ำหนัก: <span className="font-medium">{bike.weight} kg</span></div>
            </div>

            <p className="mt-6 text-gray-700">{bike.description}</p>
          </div>
        </div>
      </div>
    </main>
  );
}
