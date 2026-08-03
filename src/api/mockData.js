// src/api/mockData.js
export const products = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max',
    price: 1099.99,
    originalPrice: 1299.99,
    description: 'The latest iPhone with A17 Pro chip, titanium design, and incredible camera system.',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500',
    rating: 4.8,
    reviews: 245,
    stock: 50,
    colors: ['Space Black', 'Silver', 'Gold'],
    specifications: {
      screen: '6.7-inch OLED',
      processor: 'A17 Pro',
      storage: '256GB',
      battery: '4422mAh'
    }
  },
  {
    id: '2',
    name: 'Samsung Galaxy S24 Ultra',
    price: 999.99,
    originalPrice: 1199.99,
    description: 'Premium Android smartphone with S Pen, AI features, and professional-grade camera.',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500',
    rating: 4.7,
    reviews: 189,
    stock: 35,
    colors: ['Black', 'Gray', 'Violet'],
    specifications: {
      screen: '6.8-inch Dynamic AMOLED',
      processor: 'Snapdragon 8 Gen 3',
      storage: '512GB',
      battery: '5000mAh'
    }
  },
  {
    id: '3',
    name: 'MacBook Pro 14"',
    price: 1999.99,
    originalPrice: 2299.99,
    description: 'Powerful laptop with M3 Pro chip, stunning Liquid Retina XDR display, and all-day battery.',
    category: 'Computers',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500',
    rating: 4.9,
    reviews: 320,
    stock: 20,
    colors: ['Silver', 'Space Gray'],
    specifications: {
      display: '14.2-inch Liquid Retina XDR',
      processor: 'M3 Pro',
      memory: '18GB',
      storage: '512GB SSD'
    }
  },
  {
    id: '4',
    name: 'Sony WH-1000XM5',
    price: 349.99,
    originalPrice: 399.99,
    description: 'Industry-leading noise canceling headphones with exceptional sound quality and comfort.',
    category: 'Audio',
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500',
    rating: 4.6,
    reviews: 156,
    stock: 45,
    colors: ['Black', 'Silver'],
    specifications: {
      type: 'Over-ear',
      battery: '30 hours',
      bluetooth: '5.2',
      noiseCanceling: 'Yes'
    }
  },
  {
    id: '5',
    name: 'Nike Air Max 270',
    price: 149.99,
    originalPrice: 179.99,
    description: 'Stylish sneakers with visible Air cushioning for all-day comfort and iconic style.',
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    rating: 4.5,
    reviews: 432,
    stock: 60,
    colors: ['Black/White', 'Red/Black', 'Blue/White'],
    sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11']
  },
  {
    id: '6',
    name: 'Dyson V15 Vacuum',
    price: 699.99,
    originalPrice: 799.99,
    description: 'Powerful cordless vacuum with laser dust detection and advanced filtration system.',
    category: 'Home',
    image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=500',
    rating: 4.7,
    reviews: 98,
    stock: 15,
    colors: ['Silver/Blue'],
    specifications: {
      type: 'Cordless',
      battery: '60 minutes',
      suction: '230AW',
      weight: '3.1kg'
    }
  },
  {
    id: '7',
    name: 'iPad Pro 12.9"',
    price: 1099.99,
    originalPrice: 1199.99,
    description: 'Ultimate tablet experience with M2 chip, Liquid Retina XDR display, and Apple Pencil support.',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500',
    rating: 4.8,
    reviews: 267,
    stock: 30,
    colors: ['Silver', 'Space Gray'],
    specifications: {
      display: '12.9-inch Liquid Retina XDR',
      processor: 'M2',
      storage: '256GB',
      battery: '10 hours'
    }
  },
  {
    id: '8',
    name: 'Levi\'s Classic Jeans',
    price: 79.99,
    originalPrice: 99.99,
    description: 'Timeless denim jeans with perfect fit and durable construction for everyday wear.',
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500',
    rating: 4.3,
    reviews: 523,
    stock: 80,
    colors: ['Blue', 'Black', 'Gray'],
    sizes: ['28', '30', '32', '34', '36']
  },
    {
    id: '9',
    name: 'Nike Air Max 270 G Golf',
    price: 89.99,
    originalPrice: 99.99,
    description: 'Timeless denim jeans with perfect fit and durable construction for everyday wear.',
    category: 'Fashion',
    image: 'https://cdn.mos.cms.futurecdn.net/Y7i6oPXEDaTYpDXQvkZTqn.jpg',
    rating: 4.3,
    reviews: 523,
    stock: 80,
    colors: ['Blue', 'Black', 'Gray'],
    sizes: ['28', '30', '32', '34', '36']
  },
  {
    id: '10',
    name: ' iPhone 17 Pro Max',
    price: 1329.99,
    originalPrice: 1548.99,
    description: 'Buy Apple iPhone 17 Pro Max 256GB Deep Blue (MFYP4QL/A) with 6.7-inch Super Retina XDR Display, A17 Pro Chip, 5G Connectivity, and Advanced Camera System.',
    category: 'Electronics',
    image: 'https://media.bechtle.com/is/180712/1c4b3d4ee288fc9434f5175bf56070570/c3/-/08c7217e890e45b4bb8eddadc8b84200?version=0&x=3840&quality=75',
    rating: 4.3,
    reviews: 523,
    stock: 80,
    colors: ['Blue', 'Black', 'Gray'],
    sizes: ['28', '30', '32', '34', '36']
  },
    {
    id: '11',
    name: ' Apple iPhone Air',
    price: 679,
    originalPrice: 760,
    description: 'Buy Apple iPhone Air 256GB Space Black (MG2L4ZD/A)',
    category: 'Electronics',
    image: 'https://media.bechtle.com/is/180712/1c4b3d4ee288fc9434f5175bf56070570/c3/-/4e52195b3a6a47a5a2839cd50253f4a3?version=0&x=3840&quality=75',
    rating: 4.3,
    reviews: 523,
    stock: 80,
    colors: ['Blue', 'Black', 'Gray'],
    sizes: ['28', '30', '32', '34', '36']
  },
      {
    id: '12',
    name: ' AirPods Pro',
    price: 129,
    originalPrice: 149,
    description: 'Buy Apple AirPods Pro 2nd Generation (MGHJ4ZD/A)',
    category: 'Audio',
    image: 'https://www.apple.com/newsroom/images/product/airpods/standard/Apple-AirPods-Pro-2nd-gen-hero-220907_big.jpg.large_2x.jpg',
    rating: 4.3,
    reviews: 523,
    stock: 80,
    colors: ['Blue', 'Black', 'Gray'],
    sizes: ['28', '30', '32', '34', '36']
  },
    {
    id: '13',
    name: 'Dyson V15 Vacuum Cleaner',
    price: 38,
    originalPrice: 49,
    description: 'Dyson V15 Vacuum Cleaner. Compare prices, view price history, review and buy - KeenPriceFinder.com.',
    category: 'Home',
    image: 'https://brain-images-ssl.cdn.dixons.com/5/5/10225155/u_10225155.jpg',
    rating: 4.7,
    reviews: 98,
    stock: 15,
    colors: ['Silver/Blue'],
    specifications: {
      type: 'Cordless',
      battery: '60 minutes',
      suction: '230AW',
      weight: '3.1kg'
    }
  },
      {
    id: '14',
    name: 'Dyson V15 Detect Vacuum Cleaner',
    price: 45,
    originalPrice: 69,
    description: 'Dyson V15 Detect Animal Cordless Vacuum Cleaner - Blue & Nickel at Mark Ferretti blog.',
    category: 'Home',
    image: 'https://microless.com/cdn/products/0b16930cf0e3ddbb2ec0cbe89c1f41da-hi.jpg',
    rating: 4.7,
    reviews: 98,
    stock: 15,
    colors: ['Silver/Blue'],
    specifications: {
      type: 'Cordless',
      battery: '60 minutes',
      suction: '230AW',
      weight: '3.1kg'
    }
  },
    {
    id: '15',
    name: ' MacBook Pro 16"',
    price: 2999.99,
    originalPrice: 3299.99,
    description: 'Best MacBook Pro 16 Inch Price M2 Pro (19-core GPU), 16GB, 512GB, Space Gray MNW83LL/A',
    category: 'Computers',
    image: 'https://photos5.appleinsider.com/price_guide/macbook-pro-16-inch-2023-pp-header.png',
    rating: 3.9,
    reviews: 220,
    stock: 20,
    colors: ['Silver', 'Space Gray'],
    specifications: {
      display: '14.2-inch Liquid Retina XDR',
      processor: 'M2 Pro',
      memory: '18GB',
      storage: '512GB SSD'
    }
  },
      {
    id: '16',
    name: ' MacBook Pro M4 Max "',
    price: 2799.99,
    originalPrice: 3499.99,
    description: 'The Pinnacle of Power: 16-inch MacBook Pro M4 Max Review - AppleMagazine',
    category: 'Computers',
    image: 'https://www.apple.com/newsroom/images/2025/03/apple-introduces-the-new-macbook-air-with-the-m4-chip-and-a-sky-blue-color/article/Apple-MacBook-Air-hero-250305_big.jpg.large_2x.jpg',
    rating: 5.9,
    reviews: 420,
    stock: 25,
    colors: ['Silver', 'Space Gray'],
    specifications: {
      display: '14.2-inch Liquid Retina XDR',
      processor: 'M4 Max',
      memory: '64GB',
      storage: '1TB SSD'
    }
  },
       {
    id: '17',
    name: ' ROG Strix G18  "',
    price: 1749.99,
    originalPrice: 2499.99,
    description: 'ROG Strix G18 (G815) G815 | ROG Strix | Gaming Portáteis｜ROG - Republic of Gamers ROG Portugal',
    category: 'Computers',
    image: 'https://dlcdnwebimgs.asus.com/files/media/d5444a20-d912-40e3-9a48-bbacc1e3a4e6/v1/images/Strix_G18_KV_16x9.webp',
    rating: 3.9,
    reviews: 420,
    stock: 25,
    colors: ['Silver', 'Space Gray'],
    specifications: {
      display: '14.2-inch Liquid Retina XDR',
      processor: 'G18',
      memory: '64GB',
      storage: '1TB SSD'
    }
  }
];

// Categories
export const categories = [
  'All',
  'Electronics',
  'Computers',
  'Audio',
  'Fashion',
  'Home'
];

// Fake user for demo
export const demoUser = {
  id: '1',
  name: 'admin',
  email: 'admin@gmail.com',
  password: '123'
};