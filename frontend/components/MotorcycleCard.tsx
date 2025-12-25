import Link from 'next/link';
import Image from 'next/image';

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

export default function MotorcycleCard({ bike }: { bike: Bike }) {
  return (
    <Link href={`/motorcycles/${bike.id}`} className="card">
      <div className="card-image">
        {bike.image ? (
          <Image src={bike.image} alt={bike.name} width={420} height={240} className="object-contain" />
        ) : (
          <div className="text-gray-400">No Image</div>
        )}
      </div>

      <h3 className="card-title">{bike.name}</h3>
      <p className="card-meta">{bike.brand} • {bike.type}</p>

      <div className="card-specs">
        <div>{bike.cc} cc • {bike.horsepower} hp</div>
        <div className="price">{bike.price.toLocaleString()} ฿</div>
      </div>
    </Link>
  );
}
