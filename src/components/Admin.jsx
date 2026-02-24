import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import "./style.css";

function Admin() {
  const [products, setProducts] = useState([]);
  const [newTitle, setNewTitle] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const navigate = useNavigate();

  const role = localStorage.getItem("role");

  // 🔐 Protect Route
  useEffect(() => {
    if (role !== "admin") {
      alert("Access Denied!");
      navigate("/login");
    }
  }, [role, navigate]);

  // Fetch Products
 useEffect(() => {
  const storedProducts = localStorage.getItem("products");

  if (storedProducts) {
    setProducts(JSON.parse(storedProducts));
  } else {
    axios.get("https://dummyjson.com/products")
      .then((res) => {
        setProducts(res.data.products);
        localStorage.setItem(
          "products",
          JSON.stringify(res.data.products)
        );
      });
  }
}, []);

  // Add Product
const handleAddProduct = () => {
  if (!newTitle || !newPrice) {
    alert("Enter product details");
    return;
  }
  const role = localStorage.getItem("role");

useEffect(() => {
  if (role !== "admin") {
    navigate("/login");
  }
}, [role, navigate]);


  const newProduct = {
    id: products.length + 1,
    title: newTitle,
    price: newPrice,
    category: "custom",
    thumbnail: "https://via.placeholder.com/150"
  };

  const updatedProducts = [...products, newProduct];

  setProducts(updatedProducts);
  localStorage.setItem("products", JSON.stringify(updatedProducts));

  setNewTitle("");
  setNewPrice("");
};


  // Delete Product
const handleDelete = (id) => {
  const updatedProducts = products.filter((p) => p.id !== id);

  setProducts(updatedProducts);
  localStorage.setItem("products", JSON.stringify(updatedProducts));
};

  return (
    <>
      <Header />

      <div style={{ padding: "20px" }}>
        <h2>Admin Dashboard</h2>

        <div style={{ marginBottom: "20px" }}>
          <input
            type="text"
            placeholder="Product Title"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />

          <input
            type="number"
            placeholder="Price"
            value={newPrice}
            onChange={(e) => setNewPrice(e.target.value)}
          />

          <button onClick={handleAddProduct}>
            Add Product
          </button>
        </div>

        <section className="products">
          {products.map((p) => (
            <div className="product" key={p.id}>
              <img src={p.thumbnail} alt={p.title} />
              <h3>{p.title}</h3>
              <p>Price: ${p.price}</p>

              <button onClick={() => handleDelete(p.id)}>
                Delete
              </button>
            </div>
          ))}
        </section>
      </div>

      <Footer />
    </>
  );
}

export default Admin;
