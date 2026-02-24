import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

function Products1() {
  const [product, setProduct] = useState([]);
  const [newTitle, setNewTitle] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const navigate = useNavigate();

const role = localStorage.getItem("role")?.toLowerCase();
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  // 🔐 Protect Route
  useEffect(() => {
    if (isLoggedIn !== "true") {
      navigate("/login");
    }
  }, [isLoggedIn, navigate]);

  // 🔥 Load Products (Permanent)
  useEffect(() => {
    const storedProducts = localStorage.getItem("products");

    if (storedProducts) {
      setProduct(JSON.parse(storedProducts));
    } else {
      axios.get("https://dummyjson.com/products")
        .then((res) => {
          setProduct(res.data.products);
          localStorage.setItem(
            "products",
            JSON.stringify(res.data.products)
          );
        });
    }
  }, []);

  // ✅ Add To Cart
  const handleAddProduct = () => {
  if (!newTitle || !newPrice) {
    alert("Enter product title and price");
    return;
  }

  const newProduct = {
    id: Date.now(),
    title: newTitle,
    price: Number(newPrice),
    category: "custom",
    thumbnail: "https://via.placeholder.com/150"
  };

  const updated = [...product, newProduct];

  setProduct(updated);
  localStorage.setItem("products", JSON.stringify(updated));

  setNewTitle("");
  setNewPrice("");
};


  // ✅ Admin Add Product (Permanent)
  {role === "admin" && (
  <div style={{ padding: "20px", background: "#f5f5f5", margin: "20px" }}>
    <h2>Add Product (Admin)</h2>

    <input
      type="text"
      placeholder="Enter Product Title"
      value={newTitle}
      onChange={(e) => setNewTitle(e.target.value)}
      style={{ marginRight: "10px", padding: "5px" }}
    />

    <input
      type="number"
      placeholder="Enter Price"
      value={newPrice}
      onChange={(e) => setNewPrice(e.target.value)}
      style={{ marginRight: "10px", padding: "5px" }}
    />

    <button
      onClick={handleAddProduct}
      style={{ padding: "6px 12px" }}
    >
      Add Product
    </button>
  </div>
)}

  // ✅ Admin Delete Product (Permanent)
  const handleDelete = (id) => {
    const updated = product.filter((p) => p.id !== id);

    setProduct(updated);
    localStorage.setItem("products", JSON.stringify(updated));
  };
console.log("ROLE IS:", role);

  return (
    <>
      <Header />
      

      {role === "admin" && (
        <div style={{ padding: "100px", background: "#eee" }}>
          <h2>Admin Panel</h2>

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
      )}

      <section className="products">
        {product.map((p) => (
          <div className="product" key={p.id}>
            <img src={p.thumbnail} alt={p.title} />
            <h3>{p.title}</h3>
            <p>Category: {p.category}</p>
            <p>Price: ${p.price}</p>

            {role === "admin" ? (
              <button onClick={() => handleDelete(p.id)}>
                Delete
              </button>
            ) : (
              <button onClick={() => handleAddToCart(p)}>
                Add to Cart
              </button>
            )}
          </div>
        ))}
      </section>

      <Footer />
    </>
  );
}

export default Products1;
