import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const categories = [
  {
    name: 'Graphics Cards',
    slug: 'graphics-cards',
    description: 'High-performance GPUs for gaming and content creation',
    image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400',
  },
  {
    name: 'Processors',
    slug: 'processors',
    description: 'Powerful CPUs for every build',
    image: 'https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=400',
  },
  {
    name: 'Memory',
    slug: 'memory',
    description: 'Fast RAM for optimal performance',
    image: 'https://images.unsplash.com/photo-1562976540-1502c2145186?w=400',
  },
  {
    name: 'Storage',
    slug: 'storage',
    description: 'SSDs and HDDs for all your data needs',
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400',
  },
  {
    name: 'Keyboards',
    slug: 'keyboards',
    description: 'Mechanical and gaming keyboards',
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=400',
  },
  {
    name: 'Mice',
    slug: 'mice',
    description: 'Precision gaming and productivity mice',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
  },
  {
    name: 'Monitors',
    slug: 'monitors',
    description: 'High refresh rate and 4K displays',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400',
  },
  {
    name: 'Cooling',
    slug: 'cooling',
    description: 'Air and liquid cooling solutions',
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=400',
  },
];

const products = [
  // Graphics Cards
  {
    name: 'NVIDIA GeForce RTX 4090',
    slug: 'nvidia-geforce-rtx-4090',
    description: 'The ultimate GPU for gamers and creators. Experience ultra-high performance with 24GB GDDR6X memory, DLSS 3, and ray tracing.',
    price: 1599.99,
    originalPrice: 1799.99,
    image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400',
    categoryId: '',
    stock: 15,
    rating: 4.9,
    reviewCount: 234,
    featured: true,
    specs: JSON.stringify({ memory: '24GB GDDR6X', boost: '2520 MHz', ports: '3x DisplayPort, 1x HDMI' }),
  },
  {
    name: 'AMD Radeon RX 7900 XTX',
    slug: 'amd-radeon-rx-7900-xtx',
    description: 'AMD flagship GPU with 24GB memory, delivering exceptional 4K gaming performance.',
    price: 999.99,
    originalPrice: 1099.99,
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=400',
    categoryId: '',
    stock: 23,
    rating: 4.7,
    reviewCount: 156,
    featured: true,
    specs: JSON.stringify({ memory: '24GB GDDR6', boost: '2500 MHz', ports: '2x DisplayPort, 1x HDMI, 1x USB-C' }),
  },
  {
    name: 'NVIDIA GeForce RTX 4070 Ti',
    slug: 'nvidia-geforce-rtx-4070-ti',
    description: 'Perfect balance of performance and value with 12GB GDDR6X memory.',
    price: 799.99,
    originalPrice: 849.99,
    image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400',
    categoryId: '',
    stock: 42,
    rating: 4.8,
    reviewCount: 312,
    featured: false,
    specs: JSON.stringify({ memory: '12GB GDDR6X', boost: '2610 MHz', ports: '3x DisplayPort, 1x HDMI' }),
  },
  // Processors
  {
    name: 'AMD Ryzen 9 7950X3D',
    slug: 'amd-ryzen-9-7950x3d',
    description: 'The world\'s fastest gaming processor with 3D V-Cache technology.',
    price: 699.99,
    originalPrice: 799.99,
    image: 'https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=400',
    categoryId: '',
    stock: 28,
    rating: 4.9,
    reviewCount: 445,
    featured: true,
    specs: JSON.stringify({ cores: 16, threads: 32, baseClock: '4.2 GHz', boostClock: '5.7 GHz' }),
  },
  {
    name: 'Intel Core i9-14900K',
    slug: 'intel-core-i9-14900k',
    description: 'Intel\'s latest flagship processor with 24 cores for ultimate performance.',
    price: 589.99,
    originalPrice: 649.99,
    image: 'https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=400',
    categoryId: '',
    stock: 35,
    rating: 4.7,
    reviewCount: 278,
    featured: true,
    specs: JSON.stringify({ cores: 24, threads: 32, baseClock: '3.2 GHz', boostClock: '6.0 GHz' }),
  },
  {
    name: 'AMD Ryzen 7 7800X3D',
    slug: 'amd-ryzen-7-7800x3d',
    description: 'Best gaming CPU with revolutionary 3D V-Cache technology.',
    price: 449.99,
    originalPrice: 499.99,
    image: 'https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=400',
    categoryId: '',
    stock: 56,
    rating: 4.9,
    reviewCount: 567,
    featured: false,
    specs: JSON.stringify({ cores: 8, threads: 16, baseClock: '4.2 GHz', boostClock: '5.0 GHz' }),
  },
  // Memory
  {
    name: 'Corsair Vengeance DDR5 32GB',
    slug: 'corsair-vengeance-ddr5-32gb',
    description: 'High-performance DDR5 memory kit with stunning RGB lighting.',
    price: 149.99,
    originalPrice: 179.99,
    image: 'https://images.unsplash.com/photo-1562976540-1502c2145186?w=400',
    categoryId: '',
    stock: 89,
    rating: 4.8,
    reviewCount: 892,
    featured: true,
    specs: JSON.stringify({ capacity: '32GB (2x16GB)', speed: '6000 MHz', timing: 'CL36' }),
  },
  {
    name: 'G.Skill Trident Z5 RGB DDR5 64GB',
    slug: 'gskill-trident-z5-rgb-ddr5-64gb',
    description: 'Premium DDR5 memory with spectacular RGB and extreme speeds.',
    price: 299.99,
    originalPrice: 349.99,
    image: 'https://images.unsplash.com/photo-1562976540-1502c2145186?w=400',
    categoryId: '',
    stock: 45,
    rating: 4.9,
    reviewCount: 234,
    featured: false,
    specs: JSON.stringify({ capacity: '64GB (2x32GB)', speed: '6400 MHz', timing: 'CL32' }),
  },
  // Storage
  {
    name: 'Samsung 990 Pro 2TB NVMe SSD',
    slug: 'samsung-990-pro-2tb-nvme-ssd',
    description: 'The fastest consumer SSD with PCIe 4.0 x4 interface.',
    price: 179.99,
    originalPrice: 229.99,
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400',
    categoryId: '',
    stock: 123,
    rating: 4.9,
    reviewCount: 1567,
    featured: true,
    specs: JSON.stringify({ capacity: '2TB', readSpeed: '7450 MB/s', writeSpeed: '6900 MB/s' }),
  },
  {
    name: 'WD Black SN850X 1TB',
    slug: 'wd-black-sn850x-1tb',
    description: 'High-performance gaming SSD with Game Mode 2.0.',
    price: 99.99,
    originalPrice: 129.99,
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400',
    categoryId: '',
    stock: 167,
    rating: 4.8,
    reviewCount: 892,
    featured: false,
    specs: JSON.stringify({ capacity: '1TB', readSpeed: '7300 MB/s', writeSpeed: '6300 MB/s' }),
  },
  // Keyboards
  {
    name: 'Razer BlackWidow V4 Pro',
    slug: 'razer-blackwidow-v4-pro',
    description: 'Premium mechanical gaming keyboard with Razer Green switches and RGB.',
    price: 229.99,
    originalPrice: 269.99,
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=400',
    categoryId: '',
    stock: 67,
    rating: 4.7,
    reviewCount: 456,
    featured: true,
    specs: JSON.stringify({ switches: 'Razer Green', layout: 'Full-size', connection: 'Wired USB' }),
  },
  {
    name: 'Keychron Q1 Pro',
    slug: 'keychron-q1-pro',
    description: 'Wireless custom mechanical keyboard with QMK/VIA support.',
    price: 199.99,
    originalPrice: 219.99,
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=400',
    categoryId: '',
    stock: 34,
    rating: 4.8,
    reviewCount: 678,
    featured: false,
    specs: JSON.stringify({ switches: 'Gateron G Pro', layout: '75%', connection: 'Bluetooth/USB' }),
  },
  // Mice
  {
    name: 'Logitech G Pro X Superlight 2',
    slug: 'logitech-g-pro-x-superlight-2',
    description: 'Ultra-lightweight wireless gaming mouse under 60g.',
    price: 159.99,
    originalPrice: 179.99,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
    categoryId: '',
    stock: 89,
    rating: 4.9,
    reviewCount: 1234,
    featured: true,
    specs: JSON.stringify({ weight: '60g', sensor: 'HERO 25K', battery: '95 hours' }),
  },
  {
    name: 'Razer DeathAdder V3 Pro',
    slug: 'razer-deathadder-v3-pro',
    description: 'Legendary ergonomic shape with cutting-edge wireless technology.',
    price: 149.99,
    originalPrice: 169.99,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
    categoryId: '',
    stock: 56,
    rating: 4.8,
    reviewCount: 567,
    featured: false,
    specs: JSON.stringify({ weight: '63g', sensor: 'Focus Pro 30K', battery: '90 hours' }),
  },
  // Monitors
  {
    name: 'LG UltraGear 27GP950-B',
    slug: 'lg-ultragear-27gp950-b',
    description: '27-inch 4K IPS gaming monitor with 144Hz and HDMI 2.1.',
    price: 699.99,
    originalPrice: 799.99,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400',
    categoryId: '',
    stock: 23,
    rating: 4.7,
    reviewCount: 345,
    featured: true,
    specs: JSON.stringify({ size: '27 inch', resolution: '4K UHD', refreshRate: '144Hz', panel: 'IPS' }),
  },
  {
    name: 'Samsung Odyssey G7 32"',
    slug: 'samsung-odyssey-g7-32',
    description: '32-inch QHD curved gaming monitor with 240Hz and 1ms response.',
    price: 549.99,
    originalPrice: 699.99,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400',
    categoryId: '',
    stock: 18,
    rating: 4.6,
    reviewCount: 456,
    featured: false,
    specs: JSON.stringify({ size: '32 inch', resolution: 'QHD', refreshRate: '240Hz', panel: 'VA' }),
  },
  // Cooling
  {
    name: 'NZXT Kraken X73 RGB',
    slug: 'nzxt-kraken-x73-rgb',
    description: '360mm AIO liquid cooler with stunning RGB and LCD display.',
    price: 299.99,
    originalPrice: 349.99,
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=400',
    categoryId: '',
    stock: 34,
    rating: 4.8,
    reviewCount: 234,
    featured: true,
    specs: JSON.stringify({ radiatorSize: '360mm', fans: '3x 120mm RGB', socket: 'Intel/AMD' }),
  },
  {
    name: 'Noctua NH-D15',
    slug: 'noctua-nh-d15',
    description: 'Premium dual-tower CPU cooler with exceptional performance.',
    price: 99.99,
    originalPrice: 119.99,
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=400',
    categoryId: '',
    stock: 78,
    rating: 4.9,
    reviewCount: 876,
    featured: false,
    specs: JSON.stringify({ type: 'Dual Tower', fans: '2x 140mm', noise: '24.6 dB(A)' }),
  },
];

async function main() {
  // Clear existing data
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.cart.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();

  // Create categories
  const createdCategories = await Promise.all(
    categories.map((category) => prisma.category.create({ data: category }))
  );

  // Create products with category IDs
  let categoryIndex = 0;
  for (const product of products) {
    const categoryIndexMod = Math.floor(categoryIndex / 3) % createdCategories.length;
    const category = createdCategories[categoryIndexMod];
    
    await prisma.product.create({
      data: {
        ...product,
        categoryId: category.id,
      },
    });
    categoryIndex++;
  }

  console.log('Seed data created successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
