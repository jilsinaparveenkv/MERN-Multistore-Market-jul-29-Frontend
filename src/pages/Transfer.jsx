import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../api/axios";

export default function Transfer() {
  const [products, setProducts] = useState([]);
  const [stores, setStores] = useState([]);

  const [formData, setFormData] = useState({
    productId: "",
    sourceStoreId: "",
    destinationStoreId: "",
    quantity: "",
  });

  useEffect(() => {
    fetchProducts();
    fetchStores();
  }, []);

  const fetchProducts = async () => {
    const res = await API.get("/products");
    setProducts(res.data);
  };

  const fetchStores = async () => {
    const res = await API.get("/stores");
    setStores(res.data);
  };

  const handleTransfer = async (e) => {
    e.preventDefault();

    try {
      await API.post("/stocks/transfer", {
        ...formData,
        quantity: Number(formData.quantity),
      });

      alert("Stock transferred successfully");

      setFormData({
        productId: "",
        sourceStoreId: "",
        destinationStoreId: "",
        quantity: "",
      });
    } catch (err) {
      alert(err.response?.data?.message || "Transfer Failed");
    }
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <h2>Transfer Stock</h2>

        <form onSubmit={handleTransfer}>
          <select
            value={formData.productId}
            onChange={(e) =>
              setFormData({
                ...formData,
                productId: e.target.value,
              })
            }
          >
            <option value="">Select Product</option>

            {products.map((product) => (
              <option key={product._id} value={product._id}>
                {product.name}
              </option>
            ))}
          </select>

          <br />
          <br />

          <select
            value={formData.sourceStoreId}
            onChange={(e) =>
              setFormData({
                ...formData,
                sourceStoreId: e.target.value,
              })
            }
          >
            <option value="">Source Store</option>

            {stores.map((store) => (
              <option key={store._id} value={store._id}>
                {store.name}
              </option>
            ))}
          </select>

          <br />
          <br />

          <select
            value={formData.destinationStoreId}
            onChange={(e) =>
              setFormData({
                ...formData,
                destinationStoreId: e.target.value,
              })
            }
          >
            <option value="">Destination Store</option>

            {stores.map((store) => (
              <option key={store._id} value={store._id}>
                {store.name}
              </option>
            ))}
          </select>

          <br />
          <br />

          <input
            type="number"
            placeholder="Quantity"
            value={formData.quantity}
            onChange={(e) =>
              setFormData({
                ...formData,
                quantity: e.target.value,
              })
            }
          />

          <br />
          <br />

          <button type="submit">Transfer Stock</button>
        </form>
      </div>
    </>
  );
}
