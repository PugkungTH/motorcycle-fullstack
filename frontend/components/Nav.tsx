"use client";
import Link from 'next/link';
import SearchMenu from './SearchMenu';

export default function Nav() {
  return (
    <header className="w-full border-b border-gray-800 bg-transparent">
      <div className="container flex items-center justify-between py-4">
        <div className="flex items-center space-x-4">
          <Link href="/" className="text-xl font-bold" style={{ color: 'var(--accent)' }}>
            🏍️ Kawasaki Bikes
          </Link>
          <nav className="hidden sm:flex items-center space-x-3">
            <Link href="/motorcycles" className="text-sm subtle hover:underline">Motorcycles</Link>
            <Link href="#" className="text-sm subtle hover:underline">About</Link>
            <Link href="#" className="text-sm subtle hover:underline">Contact</Link>
          </nav>
        </div>

        <div className="flex items-center space-x-3">
          <SearchMenu />
          <Link href="#" className="btn-primary">Sell your bike</Link>
        </div>
      </div>
    </header>
  );
}
