// motorcycles.service.ts
import { Injectable } from '@nestjs/common';
import { Motorcycle } from './entities/motorcycle.entity';

@Injectable()
export class MotorcyclesService {
  private motorcycles: Motorcycle[] = [
    {
      id: 1,
      name: 'Ninja H2',
      brand: 'Kawasaki',
      price: 1190000,
      engine: 'Supercharged Inline-4',
      cc: 998,
      horsepower: 231,
      weight: 216,
      type: 'Supercharged Sport',
      description: 'แรงสุดขีดด้วยระบบอัดอากาศ ให้สมรรถนะสูงสุดสำหรับสาย Track',
      image: 'https://i.imgur.com/Zj0QWQz.png',
      gallery: ['https://i.imgur.com/Zj0QWQz.png','https://i.imgur.com/1a2QbXK.png'],
    },
    {
      id: 2,
      name: 'Ninja ZX-10R',
      brand: 'Kawasaki',
      price: 695000,
      engine: 'Inline-4',
      cc: 998,
      horsepower: 203,
      weight: 207,
      type: 'Superbike',
      description: 'สปอร์ตไบค์สายสนาม พัฒนาต่อยอดจากสนามแข่ง WorldSBK',
      image: 'https://i.imgur.com/8QfQZ5F.png',
      gallery: ['https://i.imgur.com/8QfQZ5F.png','https://i.imgur.com/4ZQZ5Fz.png'],
    },
    {
      id: 3,
      name: 'Ninja 650',
      brand: 'Kawasaki',
      price: 295000,
      engine: 'Parallel Twin',
      cc: 649,
      horsepower: 67,
      weight: 193,
      type: 'Sport',
      description: 'สมดุลระหว่างขับขี่สบายและแรงบิดสำหรับใช้งานจริงทุกวัน',
      image: 'https://i.imgur.com/4ZQZ5Fz.png',
      gallery: ['https://i.imgur.com/4ZQZ5Fz.png','https://i.imgur.com/2u5K0hG.png'],
    },
    {
      id: 4,
      name: 'Ninja 400',
      brand: 'Kawasaki',
      price: 219000,
      engine: 'Parallel Twin',
      cc: 399,
      horsepower: 49,
      weight: 168,
      type: 'Sport (Entry)',
      description: 'ไบค์สปอร์ตสำหรับผู้เริ่มต้น แต่ยังคงความตื่นเต้นในการขับขี่',
      image: 'https://i.imgur.com/2u5K0hG.png',
      gallery: ['https://i.imgur.com/2u5K0hG.png','https://i.imgur.com/gd1XKqW.png'],
    },
    {
      id: 5,
      name: 'Z H2',
      brand: 'Kawasaki',
      price: 1099000,
      engine: 'Supercharged Inline-4',
      cc: 998,
      horsepower: 197,
      weight: 238,
      type: 'Hyper Naked',
      description: 'Naked ยักษ์ใหญ่ ทรงพลังพร้อมเทคโนโลยีจาก H2',
      image: 'https://i.imgur.com/gd1XKqW.png',
      gallery: ['https://i.imgur.com/gd1XKqW.png','https://i.imgur.com/8QfQZ5F.png'],
    },
    {
      id: 6,
      name: 'Z900',
      brand: 'Kawasaki',
      price: 445000,
      engine: 'Inline-4',
      cc: 948,
      horsepower: 125,
      weight: 210,
      type: 'Naked',
      description: 'สมรรถนะสูงในตัวถัง Naked ให้ความคล่องตัวและความเร็ว',
      image: 'https://i.imgur.com/1a2QbXK.png',
      gallery: ['https://i.imgur.com/1a2QbXK.png','https://i.imgur.com/4ZQZ5Fz.png'],
    },
    {
      id: 7,
      name: 'Versys 1000',
      brand: 'Kawasaki',
      price: 620000,
      engine: 'Inline-4',
      cc: 1043,
      horsepower: 120,
      weight: 250,
      type: 'Adventure',
      description: 'แอดเวนเจอร์สำหรับทริปไกล โช้คยืดหยุ่นและพื้นที่เก็บสัมภาระ',
      image: 'https://i.imgur.com/9QZzYp1.png',
      gallery: ['https://i.imgur.com/9QZzYp1.png','https://i.imgur.com/2u5K0hG.png'],
    },
    {
      id: 8,
      name: 'Vulcan S',
      brand: 'Kawasaki',
      price: 289000,
      engine: 'Parallel Twin',
      cc: 649,
      horsepower: 61,
      weight: 223,
      type: 'Cruiser',
      description: 'ครูเซอร์สบาย ขับขี่นุ่มนวล เหมาะสำหรับทัวริ่งในเมืองและทางไกล',
      image: 'https://i.imgur.com/5hQmTQx.png',
      gallery: ['https://i.imgur.com/5hQmTQx.png','https://i.imgur.com/4ZQZ5Fz.png'],
    },
    {
      id: 9,
      name: 'KX450',
      brand: 'Kawasaki',
      price: 220000,
      engine: 'Single Cylinder',
      cc: 449,
      horsepower: 53,
      weight: 112,
      type: 'Offroad',
      description: 'รถแข่งวิบากสมรรถนะสูง ตัวถังเบา ออกแบบสำหรับสนาม',
      image: 'https://i.imgur.com/3d4Q9fB.png',
      gallery: ['https://i.imgur.com/3d4Q9fB.png','https://i.imgur.com/2u5K0hG.png'],
    },
    {
      id: 10,
      name: 'KLX230',
      brand: 'Kawasaki',
      price: 129000,
      engine: 'Single Cylinder',
      cc: 233,
      horsepower: 19,
      weight: 134,
      type: 'Dual-Sport',
      description: 'ใช้งานทั้งในเมืองและลุยทางลูกรัง ฟีลลิ่งขี่สบาย',
      image: 'https://i.imgur.com/6YxqF7y.png',
      gallery: ['https://i.imgur.com/6YxqF7y.png','https://i.imgur.com/3d4Q9fB.png'],
    },
  ];

  findAll(query?: any) {
    if (!query || Object.keys(query).length === 0) return this.motorcycles;

    let items = [...this.motorcycles];

    if (query.q) {
      const q = query.q.toLowerCase();
      items = items.filter((b) => `${b.name} ${b.brand} ${b.type}`.toLowerCase().includes(q));
    }

    if (query.type) {
      items = items.filter((b) => b.type.toLowerCase() === String(query.type).toLowerCase());
    }

    if (query.maxPrice) {
      const max = Number(query.maxPrice);
      if (!Number.isNaN(max)) {
        items = items.filter((b) => b.price <= max);
      }
    }

    if (query.sort === 'price-asc') items = items.sort((a, b) => a.price - b.price);
    if (query.sort === 'price-desc') items = items.sort((a, b) => b.price - a.price);

    return items;
  }

  findOne(id: number) {
    return this.motorcycles.find((m) => m.id === id);
  }
}
