import { useContext, useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";

export default function Products() {
  const { user } = useContext(AuthContext);

  const [products, setProducts] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    sku: "",
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const res = await API.get("/products");
    setProducts(res.data);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/products", formData);

      alert("Product Created");

      setFormData({
        name: "",
        sku: "",
      });

      fetchProducts();
    } catch (err) {
      alert(err.response?.data?.message);
    }
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <h2>Products</h2>

        {user?.role === "admin" && (
          <>
            <h3>Create Product</h3>

            <form onSubmit={handleSubmit}>
              <input
                name="name"
                placeholder="Product Name"
                value={formData.name}
                onChange={handleChange}
              />

              <br />
              <br />

              <input
                name="sku"
                placeholder="SKU"
                value={formData.sku}
                onChange={handleChange}
              />

              <br />
              <br />

              <button>Create</button>
            </form>

            <hr />
          </>
        )}

        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Name</th>
              <th>SKU</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr key={product._id}>
                <td>{product.name}</td>
                <td>{product.sku}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
