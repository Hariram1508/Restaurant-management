import React, { useEffect, useState } from "react";
import API from "../Services/api";

function Menu() {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    try {
      const res = await API.get("/menu");
      setMenu(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching menu:", error);
      // Mock data for testing without database
      setMenu([
        {
          _id: "1",
          foodName: "Chicken Biryani",
          price: 300,
          category: "Rice",
          image: "https://via.placeholder.com/250x200?text=Chicken+Biryani"
        },
        {
          _id: "2",
          foodName: "Butter Chicken",
          price: 350,
          category: "North Indian",
          image: "https://via.placeholder.com/250x200?text=Butter+Chicken"
        },
        {
          _id: "3",
          foodName: "Paneer Tikka",
          price: 250,
          category: "Appetizer",
          image: "https://via.placeholder.com/250x200?text=Paneer+Tikka"
        },
        {
          _id: "4",
          foodName: "Naan",
          price: 50,
          category: "Bread",
          image: "https://via.placeholder.com/250x200?text=Naan"
        },
        {
          _id: "5",
          foodName: "Sambar Rice",
          price: 150,
          category: "South Indian",
          image: "https://via.placeholder.com/250x200?text=Sambar+Rice"
        },
        {
          _id: "6",
          foodName: "Gulab Jamun",
          price: 80,
          category: "Dessert",
          image: "https://via.placeholder.com/250x200?text=Gulab+Jamun"
        }
      ]);
      setLoading(false);
    }
  };

  const addToCart = (item) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existingItem = cart.find((cartItem) => cartItem._id === item._id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...item, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${item.foodName} added to cart!`);
  };

  if (loading) {
    return <div className="menu"><h1>Loading menu...</h1></div>;
  }

  return (
    <div className="menu">
      <h1>🍽️ Food Menu</h1>

      <div className="menu-grid">
        {menu.map((item) => (
          <div className="card" key={item._id}>
            <img src={item.image} alt={item.foodName} />
            <h3>{item.foodName}</h3>
            <p className="category">{item.category}</p>
            <p className="price">₹{item.price}</p>
            <button className="btn-add-cart" onClick={() => addToCart(item)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu;