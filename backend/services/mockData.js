// Mock Data Service - Used when MongoDB is not available

const mockUsers = [
  {
    _id: "1",
    name: "Hari",
    email: "hari@gmail.com",
    password: "$2a$10$xyz...", // bcrypt hashed '123456'
    role: "customer"
  },
  {
    _id: "2",
    name: "Admin",
    email: "admin@restaurant.com",
    password: "$2a$10$abc...", // bcrypt hashed 'admin123'
    role: "admin"
  }
];

const mockMenuItems = [
  {
    _id: "1",
    foodName: "Chicken Biryani",
    price: 300,
    category: "Rice",
    image: "https://via.placeholder.com/250x200?text=Chicken+Biryani",
    available: true
  },
  {
    _id: "2",
    foodName: "Butter Chicken",
    price: 350,
    category: "North Indian",
    image: "https://via.placeholder.com/250x200?text=Butter+Chicken",
    available: true
  },
  {
    _id: "3",
    foodName: "Paneer Tikka",
    price: 250,
    category: "Appetizer",
    image: "https://via.placeholder.com/250x200?text=Paneer+Tikka",
    available: true
  },
  {
    _id: "4",
    foodName: "Naan",
    price: 50,
    category: "Bread",
    image: "https://via.placeholder.com/250x200?text=Naan",
    available: true
  },
  {
    _id: "5",
    foodName: "Sambar Rice",
    price: 150,
    category: "South Indian",
    image: "https://via.placeholder.com/250x200?text=Sambar+Rice",
    available: true
  },
  {
    _id: "6",
    foodName: "Gulab Jamun",
    price: 80,
    category: "Dessert",
    image: "https://via.placeholder.com/250x200?text=Gulab+Jamun",
    available: true
  }
];

module.exports = {
  mockUsers,
  mockMenuItems
};
