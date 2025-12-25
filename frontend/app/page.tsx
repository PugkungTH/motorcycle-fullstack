// frontend/app/page.tsx
import Link from 'next/link';

export default function Home() {
  return (
    <main className="page flex items-center justify-center">
      <div className="container text-center py-20">
        <h1 className="text-5xl font-bold mb-4" style={{ color: 'var(--accent)' }}>
          Kawasaki Motorcycle Catalog
        </h1>

        <p className="subtle mb-8">รวมรุ่น Kawasaki ยอดนิยม ทั้งสปอร์ต, เน็คเก็ด, แอดเวนเจอร์ และครูเซอร์</p>

        <Link href="/motorcycles" className="btn-primary px-8 py-4 text-lg">
          ดูมอเตอร์ไซค์ทั้งหมด
        </Link>
      </div>
    </main>
  );
}
