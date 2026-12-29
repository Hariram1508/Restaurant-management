// Mock Data Service - Used when MongoDB is not available

const mockUsers = [
  {
    _id: "1",
    name: "Hari",
    email: "hari@gmail.com",
    passwordPlain: "123456",
    phone: "9876543210",
    role: "customer"
  },
  {
    _id: "2",
    name: "Admin",
    email: "admin@restaurant.com",
    passwordPlain: "admin123",
    phone: "9876500000",
    role: "admin"
  }
];

const mockMenuItems = [
  {
    _id: "1",
    foodName: "Hyderabadi Chicken Biryani",
    description: "Slow-cooked aromatic basmati rice layered with spiced tender chicken, saffron, and caramelized onions.",
    price: 300,
    category: "Rice",
    isVeg: false,
    rating: 4.9,
    prepTime: "25 min",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=700&q=80",
    available: true
  },
  {
    _id: "2",
    foodName: "Butter Chicken",
    description: "Char-grilled chicken simmered in a velvety tomato, butter, and cashew cream gravy.",
    price: 350,
    category: "North Indian",
    isVeg: false,
    rating: 4.8,
    prepTime: "20 min",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=700&q=80",
    available: true
  },
  {
    _id: "3",
    foodName: "Paneer Tikka",
    description: "Smoky tandoor-roasted cottage cheese cubes marinated in yogurt and warm Indian spices.",
    price: 250,
    category: "Appetizer",
    isVeg: true,
    rating: 4.7,
    prepTime: "15 min",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=700&q=80",
    available: true
  },
  {
    _id: "4",
    foodName: "Garlic Butter Naan",
    description: "Fluffy clay-oven flatbread brushed with roasted garlic butter and fresh coriander.",
    price: 60,
    category: "Bread",
    isVeg: true,
    rating: 4.6,
    prepTime: "10 min",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=700&q=80",
    available: true
  },
  {
    _id: "5",
    foodName: "Masala Dosa",
    description: "Crisp golden fermented crepe stuffed with spiced potato masala, served with sambar and chutneys.",
    price: 160,
    category: "South Indian",
    isVeg: true,
    rating: 4.8,
    prepTime: "15 min",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=700&q=80",
    available: true
  },
  {
    _id: "6",
    foodName: "Gulab Jamun",
    description: "Soft milk-solid dumplings fried golden and soaked in cardamom-rose sugar syrup.",
    price: 110,
    category: "Dessert",
    isVeg: true,
    rating: 4.9,
    prepTime: "10 min",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80",
    available: true
  },
  {
    _id: "7",
    foodName: "Veg Dum Biryani",
    description: "Fragrant basmati rice cooked on dum with seasonal vegetables, mint, and whole spices.",
    price: 220,
    category: "Rice",
    isVeg: true,
    rating: 4.6,
    prepTime: "22 min",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=700&q=80",
    available: true
  },
  {
    _id: "8",
    foodName: "Crispy Tandoori Prawns",
    description: "Juicy marinated prawns roasted to perfection with zesty lemon and chaat masala.",
    price: 390,
    category: "Appetizer",
    isVeg: false,
    rating: 4.8,
    prepTime: "18 min",
    image: "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=700&q=80",
    available: true
  },
  {
    _id: "9",
    foodName: "Mango Lassi",
    description: "Chilled creamy yogurt blended with ripe Alphonso mangoes and a hint of cardamom.",
    price: 120,
    category: "Beverages",
    isVeg: true,
    rating: 4.9,
    prepTime: "5 min",
    image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=700&q=80",
    available: true
  },
  {
    _id: "10",
    foodName: "Palak Paneer",
    description: "Fresh cottage cheese cubes folded into a vibrant, gently spiced spinach puree.",
    price: 260,
    category: "North Indian",
    isVeg: true,
    rating: 4.7,
    prepTime: "20 min",
    image: "https://images.unsplash.com/photo-1618449840665-9ed506d73a34?auto=format&fit=crop&w=700&q=80",
    available: true
  },
  {
    _id: "11",
    foodName: "Sambar Rice",
    description: "Comforting South Indian lentil rice simmered with tamarind, veggies, and ghee tadka.",
    price: 150,
    category: "South Indian",
    isVeg: true,
    rating: 4.5,
    prepTime: "15 min",
    image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=700&q=80",
    available: true
  },
  {
    _id: "12",
    foodName: "Filter Coffee",
    description: "Authentic South Indian brass-tumbler decoction coffee frothed to perfection.",
    price: 70,
    category: "Beverages",
    isVeg: true,
    rating: 4.9,
    prepTime: "5 min",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=700&q=80",
    available: true
  }
];

const mockOrders = [
  {
    _id: "ord1",
    orderNumber: "ORD-1001",
    user: "1",
    customerName: "Hari",
    customerEmail: "hari@gmail.com",
    items: [
      {
        menuId: "1",
        foodName: "Hyderabadi Chicken Biryani",
        price: 300,
        quantity: 1,
        image: mockMenuItems[0].image
      },
      {
        menuId: "9",
        foodName: "Mango Lassi",
        price: 120,
        quantity: 1,
        image: mockMenuItems[8].image
      }
    ],
    subtotal: 420,
    tax: 21,
    total: 441,
    orderType: "delivery",
    deliveryAddress: "14 Anna Nagar Main Rd, Chennai",
    paymentMethod: "upi",
    paymentStatus: "Paid",
    status: "Delivered",
    notes: "Less spicy please",
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
  },
  {
    _id: "ord2",
    orderNumber: "ORD-1002",
    user: "1",
    customerName: "Hari",
    customerEmail: "hari@gmail.com",
    items: [
      {
        menuId: "3",
        foodName: "Paneer Tikka",
        price: 250,
        quantity: 1,
        image: mockMenuItems[2].image
      },
      {
        menuId: "4",
        foodName: "Garlic Butter Naan",
        price: 60,
        quantity: 2,
        image: mockMenuItems[3].image
      }
    ],
    subtotal: 370,
    tax: 19,
    total: 389,
    orderType: "takeaway",
    deliveryAddress: "",
    paymentMethod: "cod",
    paymentStatus: "Pending",
    status: "Preparing",
    notes: "",
    createdAt: new Date(Date.now() - 3600000).toISOString()
  }
];

const mockBookings = [
  {
    _id: "bk1",
    bookingCode: "TBL-501",
    user: "1",
    name: "Hari",
    email: "hari@gmail.com",
    phone: "9876543210",
    date: new Date(Date.now() + 86400000).toISOString().split("T")[0],
    time: "19:30",
    guests: 4,
    tableNumber: "T-04",
    occasion: "Family Dinner",
    specialRequests: "Window seat if available",
    status: "Confirmed",
    createdAt: new Date().toISOString()
  }
];

module.exports = {
  mockUsers,
  mockMenuItems,
  mockOrders,
  mockBookings
};
