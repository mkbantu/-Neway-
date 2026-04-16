export const markets = {
  rubavu: {
    id: 'rubavu',
    name: 'Rubavu Modern Market',
    location: 'Gisenyi, Western Province',
    floors: 4,
    totalStalls: 1500,
    openedDate: 'December 2025',
    managedBy: 'RICO Ltd',
  },
  nyabugogo: {
    id: 'nyabugogo',
    name: 'Nyabugogo Market',
    location: 'Kigali, Kigali City',
    floors: 3,
    totalStalls: 900,
    openedDate: null,
    managedBy: null,
  },
  kimironko: {
    id: 'kimironko',
    name: 'Kimironko Market',
    location: 'Kigali, Kigali City',
    floors: 2,
    totalStalls: 600,
    openedDate: null,
    managedBy: null,
  },
}

export const categories = [
  'All',
  'Clothes & Fashion',
  'Electronics',
  'Food & Groceries',
  'Home & Kitchen',
  'Beauty & Health',
  'Shoes & Bags',
  'Fabrics & Tailoring',
  'Phone Accessories',
]

export const sellers = [
  { id: 1, marketId: 'rubavu', shopName: 'Grace Fashion House', ownerName: 'Grace Uwimana', category: 'Clothes & Fashion', floor: 1, stall: 'A-012', phone: '+250 788 123 456', whatsapp: '250788123456', verified: true },
  { id: 2, marketId: 'rubavu', shopName: 'TechZone Rubavu', ownerName: 'Eric Niyonzima', category: 'Electronics', floor: 2, stall: 'B-034', phone: '+250 722 456 789', whatsapp: '250722456789', verified: true },
  { id: 3, marketId: 'rubavu', shopName: "Chez Marie Épicerie", ownerName: 'Marie Mukamana', category: 'Food & Groceries', floor: 1, stall: 'A-078', phone: '+250 733 789 012', whatsapp: '250733789012', verified: true },
  { id: 4, marketId: 'rubavu', shopName: 'Bella Shoes & Bags', ownerName: 'Bella Ishimwe', category: 'Shoes & Bags', floor: 3, stall: 'C-007', phone: '+250 784 321 654', whatsapp: '250784321654', verified: true },
  { id: 5, marketId: 'rubavu', shopName: 'Maison Propre', ownerName: 'Jean Claude Habimana', category: 'Home & Kitchen', floor: 2, stall: 'B-091', phone: '+250 798 654 321', whatsapp: '250798654321', verified: true },
  { id: 6, marketId: 'rubavu', shopName: 'Glam Beauty Studio', ownerName: 'Diane Umutoniwase', category: 'Beauty & Health', floor: 3, stall: 'C-045', phone: '+250 712 987 654', whatsapp: '250712987654', verified: true },
  { id: 7, marketId: 'rubavu', shopName: 'TextilePro', ownerName: 'Alphonse Tuyishime', category: 'Fabrics & Tailoring', floor: 1, stall: 'A-105', phone: '+250 788 111 222', whatsapp: '250788111222', verified: true },
  { id: 8, marketId: 'rubavu', shopName: 'iConnect Accessories', ownerName: 'Patrick Nkurunziza', category: 'Phone Accessories', floor: 2, stall: 'B-018', phone: '+250 722 333 444', whatsapp: '250722333444', verified: true },
  { id: 9, marketId: 'rubavu', shopName: 'Kids Corner', ownerName: 'Solange Nyiransabimana', category: 'Clothes & Fashion', floor: 4, stall: 'D-022', phone: '+250 733 555 666', whatsapp: '250733555666', verified: true },
  { id: 10, marketId: 'rubavu', shopName: "Homme Élégant", ownerName: 'David Mugisha', category: 'Clothes & Fashion', floor: 1, stall: 'A-033', phone: '+250 784 777 888', whatsapp: '250784777888', verified: true },
  { id: 11, marketId: 'rubavu', shopName: 'Fresh Farm Produce', ownerName: 'Vestine Uwera', category: 'Food & Groceries', floor: 1, stall: 'A-002', phone: '+250 798 999 000', whatsapp: '250798999000', verified: true },
  { id: 12, marketId: 'rubavu', shopName: 'SmartGadgets', ownerName: 'Innocent Ndayisaba', category: 'Electronics', floor: 2, stall: 'B-060', phone: '+250 712 246 810', whatsapp: '250712246810', verified: true },
]

// sellerId links each product to a seller above
export const products = [
  // Grace Fashion House
  { id: 101, sellerId: 1, marketId: 'rubavu', name: 'Kitenge Dress', category: 'Clothes & Fashion', price: 15000, emoji: '👗', tags: ['dress', 'kitenge', 'ladies'], inStock: true },
  { id: 102, sellerId: 1, marketId: 'rubavu', name: 'Ladies Summer Dress', category: 'Clothes & Fashion', price: 12000, emoji: '👗', tags: ['dress', 'summer', 'ladies'], inStock: true },
  { id: 103, sellerId: 1, marketId: 'rubavu', name: 'Kigurumi Suit', category: 'Clothes & Fashion', price: 25000, emoji: '👔', tags: ['suit', 'formal', 'ladies'], inStock: true },

  // TechZone Rubavu
  { id: 201, sellerId: 2, marketId: 'rubavu', name: 'Samsung Galaxy A15', category: 'Electronics', price: 185000, emoji: '📱', tags: ['phone', 'samsung', 'android'], inStock: true },
  { id: 202, sellerId: 2, marketId: 'rubavu', name: 'USB-C Fast Charger', category: 'Electronics', price: 8000, emoji: '🔌', tags: ['charger', 'cable', 'usb-c'], inStock: true },
  { id: 203, sellerId: 2, marketId: 'rubavu', name: 'Laptop Bag 15"', category: 'Electronics', price: 18000, emoji: '💼', tags: ['bag', 'laptop', 'accessories'], inStock: true },

  // Chez Marie
  { id: 301, sellerId: 3, marketId: 'rubavu', name: 'Cooking Oil 5L', category: 'Food & Groceries', price: 9500, emoji: '🫙', tags: ['oil', 'cooking', 'grocery'], inStock: true },
  { id: 302, sellerId: 3, marketId: 'rubavu', name: 'White Rice 5kg', category: 'Food & Groceries', price: 6000, emoji: '🍚', tags: ['rice', 'staple', 'grocery'], inStock: true },
  { id: 303, sellerId: 3, marketId: 'rubavu', name: 'Mixed Spices Pack', category: 'Food & Groceries', price: 2500, emoji: '🌶️', tags: ['spices', 'seasoning', 'grocery'], inStock: true },

  // Bella Shoes & Bags
  { id: 401, sellerId: 4, marketId: 'rubavu', name: "Women's Block Heels", category: 'Shoes & Bags', price: 22000, emoji: '👠', tags: ['shoes', 'heels', 'women'], inStock: true },
  { id: 402, sellerId: 4, marketId: 'rubavu', name: "Men's Sneakers", category: 'Shoes & Bags', price: 28000, emoji: '👟', tags: ['shoes', 'sneakers', 'men'], inStock: true },
  { id: 403, sellerId: 4, marketId: 'rubavu', name: 'Leather Handbag', category: 'Shoes & Bags', price: 35000, emoji: '👜', tags: ['bag', 'leather', 'handbag'], inStock: true },

  // Maison Propre
  { id: 501, sellerId: 5, marketId: 'rubavu', name: 'Aluminum Pot Set (3pcs)', category: 'Home & Kitchen', price: 18000, emoji: '🍳', tags: ['pot', 'kitchen', 'cookware'], inStock: true },
  { id: 502, sellerId: 5, marketId: 'rubavu', name: 'Bedsheet Set (Queen)', category: 'Home & Kitchen', price: 16000, emoji: '🛏️', tags: ['bedsheet', 'bedroom', 'home'], inStock: true },
  { id: 503, sellerId: 5, marketId: 'rubavu', name: 'Stainless Cutlery Set', category: 'Home & Kitchen', price: 9000, emoji: '🍴', tags: ['cutlery', 'kitchen', 'dining'], inStock: true },

  // Glam Beauty Studio
  { id: 601, sellerId: 6, marketId: 'rubavu', name: 'Brazilian Hair Extensions', category: 'Beauty & Health', price: 45000, emoji: '💇', tags: ['hair', 'extensions', 'beauty'], inStock: true },
  { id: 602, sellerId: 6, marketId: 'rubavu', name: 'Skin Glow Face Cream', category: 'Beauty & Health', price: 8500, emoji: '🧴', tags: ['skin', 'cream', 'beauty'], inStock: true },
  { id: 603, sellerId: 6, marketId: 'rubavu', name: 'Natural Straight Wig', category: 'Beauty & Health', price: 55000, emoji: '👱', tags: ['wig', 'hair', 'beauty'], inStock: true },

  // TextilePro
  { id: 701, sellerId: 7, marketId: 'rubavu', name: 'Kitenge Fabric (2m)', category: 'Fabrics & Tailoring', price: 7000, emoji: '🧵', tags: ['fabric', 'kitenge', 'textile'], inStock: true },
  { id: 702, sellerId: 7, marketId: 'rubavu', name: 'White Cotton Fabric (2m)', category: 'Fabrics & Tailoring', price: 5500, emoji: '🪡', tags: ['fabric', 'cotton', 'white'], inStock: true },
  { id: 703, sellerId: 7, marketId: 'rubavu', name: 'Chiffon Lace Fabric (2m)', category: 'Fabrics & Tailoring', price: 9000, emoji: '✂️', tags: ['fabric', 'lace', 'chiffon'], inStock: true },

  // iConnect Accessories
  { id: 801, sellerId: 8, marketId: 'rubavu', name: 'Phone Case (All brands)', category: 'Phone Accessories', price: 3500, emoji: '📱', tags: ['case', 'phone', 'protection'], inStock: true },
  { id: 802, sellerId: 8, marketId: 'rubavu', name: 'Tempered Glass Screen Protector', category: 'Phone Accessories', price: 2500, emoji: '🔲', tags: ['screen', 'protector', 'glass'], inStock: true },
  { id: 803, sellerId: 8, marketId: 'rubavu', name: 'Power Bank 10000mAh', category: 'Phone Accessories', price: 18000, emoji: '🔋', tags: ['power bank', 'charging', 'battery'], inStock: true },

  // Kids Corner
  { id: 901, sellerId: 9, marketId: 'rubavu', name: 'School Uniform Set', category: 'Clothes & Fashion', price: 14000, emoji: '🏫', tags: ['school', 'uniform', 'kids'], inStock: true },
  { id: 902, sellerId: 9, marketId: 'rubavu', name: "Children's Sneakers", category: 'Shoes & Bags', price: 12000, emoji: '👟', tags: ['shoes', 'kids', 'sneakers'], inStock: true },
  { id: 903, sellerId: 9, marketId: 'rubavu', name: 'School Backpack', category: 'Clothes & Fashion', price: 10000, emoji: '🎒', tags: ['bag', 'school', 'kids'], inStock: true },

  // Homme Élégant
  { id: 1001, sellerId: 10, marketId: 'rubavu', name: "Men's Business Suit", category: 'Clothes & Fashion', price: 75000, emoji: '🤵', tags: ['suit', 'men', 'formal'], inStock: true },
  { id: 1002, sellerId: 10, marketId: 'rubavu', name: 'Dress Shirt (Cotton)', category: 'Clothes & Fashion', price: 18000, emoji: '👔', tags: ['shirt', 'men', 'formal'], inStock: true },
  { id: 1003, sellerId: 10, marketId: 'rubavu', name: 'Formal Trousers', category: 'Clothes & Fashion', price: 22000, emoji: '👖', tags: ['trousers', 'men', 'formal'], inStock: true },

  // Fresh Farm Produce
  { id: 1101, sellerId: 11, marketId: 'rubavu', name: 'Fresh Tomatoes (1kg)', category: 'Food & Groceries', price: 1200, emoji: '🍅', tags: ['tomatoes', 'vegetables', 'fresh'], inStock: true },
  { id: 1102, sellerId: 11, marketId: 'rubavu', name: 'Avocados (6 pcs)', category: 'Food & Groceries', price: 2000, emoji: '🥑', tags: ['avocado', 'fruits', 'fresh'], inStock: true },
  { id: 1103, sellerId: 11, marketId: 'rubavu', name: 'Sweet Potatoes (2kg)', category: 'Food & Groceries', price: 1800, emoji: '🍠', tags: ['potato', 'vegetables', 'fresh'], inStock: true },

  // SmartGadgets
  { id: 1201, sellerId: 12, marketId: 'rubavu', name: 'Smart TV 32"', category: 'Electronics', price: 320000, emoji: '📺', tags: ['TV', 'smart', 'electronics'], inStock: true },
  { id: 1202, sellerId: 12, marketId: 'rubavu', name: 'Bluetooth Speaker', category: 'Electronics', price: 35000, emoji: '🔊', tags: ['speaker', 'bluetooth', 'audio'], inStock: true },
  { id: 1203, sellerId: 12, marketId: 'rubavu', name: 'Security Camera', category: 'Electronics', price: 48000, emoji: '📷', tags: ['camera', 'security', 'cctv'], inStock: true },
]
