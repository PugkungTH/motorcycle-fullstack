// backend/src/motorcycles/entities/motorcycle.entity.ts
export class Motorcycle {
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
  gallery?: string[];
}
