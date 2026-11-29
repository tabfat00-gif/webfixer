const products = [
  {
    id: 1,
    name: "Classic Beige Coat",
    category: "women",
    price: 89,
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=700",
    description: "Elegant beige coat for a timeless look."
  },
  {
    id: 2,
    name: "Modern White Shirt",
    category: "men",
    price: 45,
    image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=700",
    description: "A clean and versatile everyday shirt."
  },
  {
    id: 3,
    name: "Minimal Summer Dress",
    category: "women",
    price: 65,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=700",
    description: "Lightweight dress for a fresh summer style."
  },
  {
    id: 4,
    name: "Casual Street Jacket",
    category: "men",
    price: 75,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700",
    description: "A modern jacket for everyday outfits."
  },
  {
    id: 5,
    name: "Leather Handbag",
    category: "accessories",
    price: 55,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700",
    description: "A refined handbag for daily essentials."
  },
  {
    id: 6,
    name: "Classic Sneakers",
    category: "men",
    price: 59,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
    description: "Comfortable sneakers with a modern design."
  },
  {
    id: 7,
    name: "Elegant Women's Outfit",
    category: "women",
    price: 72,
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700",
    description: "A stylish outfit for everyday confidence."
  },
  {
    id: 8,
    name: "Fashion Sunglasses",
    category: "accessories",
    price: 29,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700",
    description: "A finishing touch for your look."
  }
];

// Product options — easy to customize for each store
products.forEach(product => {
  if (product.category === "men") {
    product.sizes = ["S", "M", "L", "XL", "XXL"];
    product.colors = ["Black", "White", "Navy", "Beige"];
  } else if (product.category === "women") {
    product.sizes = ["XS", "S", "M", "L", "XL"];
    product.colors = ["Black", "White", "Beige", "Pink"];
  } else {
    product.sizes = ["One Size"];
    product.colors = ["Black", "Brown", "White"];
  }
});
