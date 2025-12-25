import MotorcycleCard from './MotorcycleCard';

export default function MotorcyclesGrid({ bikes }: { bikes: any[] }) {
  return (
    <div className="grid-cards">
      {bikes.map((b) => (
        <MotorcycleCard key={b.id} bike={b} />
      ))}
    </div>
  );
}
