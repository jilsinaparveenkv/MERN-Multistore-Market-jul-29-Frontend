import { useContext, useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";

export default function Stocks() {
  const { user } = useContext(AuthContext);

  const [stocks, setStocks] = useState([]);
  const [products, setProducts] = useState([]);
  const [stores, setStores] = useState([]);

  const [stockForm, setStockForm] = useState({
    productId: "",
    storeId: "",
    quantity: "",
  });

  const [adjustForm, setAdjustForm] = useState({
    productId: "",
    storeId: "",
    quantity: "",
  });

  const [threshold, setThreshold] = useState("");

  useEffect(() => {
    fetchProducts();
    fetchStores();
    fetchStocks();
  }, []);

  const fetchProducts = async () => {
    const res = await API.get("/products");
    setProducts(res.data);
  };

  const fetchStores = async () => {
    const res = await API.get("/stores");
    setStores(res.data);
  };

  const fetchStocks = async () => {
    const url = threshold ? `/stocks?threshold=${threshold}` : "/stocks";

    const res = await API.get(url);

    setStocks(res.data);
  };

  const createStock = async (e) => {
    e.preventDefault();

    try {
      await API.post("/stocks", {
        ...stockForm,
        quantity: Number(stockForm.quantity),
      });

      alert("Stock Created");

      fetchStocks();
    } catch (err) {
      alert(err.response?.data?.message);
    }
  };

  const adjustStock = async (e) => {
    e.preventDefault();

    try {
      await API.patch("/stocks/adjust", {
        ...adjustForm,
        quantity: Number(adjustForm.quantity),
      });

      alert("Stock Updated");

      fetchStocks();
    } catch (err) {
      alert(err.response?.data?.message);
    }
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <h2>Stock Management</h2>

        {user?.role === "admin" && (
          <>
            <h3>Create Initial Stock</h3>

            <form onSubmit={createStock}>
              <select
                value={stockForm.productId}
                onChange={(e) =>
                  setStockForm({
                    ...stockForm,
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
                value={stockForm.storeId}
                onChange={(e) =>
                  setStockForm({
                    ...stockForm,
                    storeId: e.target.value,
                  })
                }
              >
                <option value="">Select Store</option>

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
                value={stockForm.quantity}
                onChange={(e) =>
                  setStockForm({
                    ...stockForm,
                    quantity: e.target.value,
                  })
                }
              />

              <br />
              <br />

              <button>Create Stock</button>
            </form>

            <hr />

            <h3>Adjust Stock</h3>

            <form onSubmit={adjustStock}>
              <select
                value={adjustForm.productId}
                onChange={(e) =>
                  setAdjustForm({
                    ...adjustForm,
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
                value={adjustForm.storeId}
                onChange={(e) =>
                  setAdjustForm({
                    ...adjustForm,
                    storeId: e.target.value,
                  })
                }
              >
                <option value="">Select Store</option>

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
                placeholder="+50 or -20"
                value={adjustForm.quantity}
                onChange={(e) =>
                  setAdjustForm({
                    ...adjustForm,
                    quantity: e.target.value,
                  })
                }
              />

              <br />
              <br />

              <button>Adjust Stock</button>
            </form>

            <hr />
          </>
        )}

        <h3>Low Stock Filter</h3>

        <input
          type="number"
          placeholder="Threshold"
          value={threshold}
          onChange={(e) => setThreshold(e.target.value)}
        />

        <button onClick={fetchStocks}>Filter</button>

        <hr />

        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Product</th>
              <th>SKU</th>
              <th>Store</th>
              <th>Location</th>
              <th>Quantity</th>
            </tr>
          </thead>

          <tbody>
            {stocks.map((stock) => (
              <tr key={stock._id}>
                <td>{stock.product?.name}</td>
                <td>{stock.product?.sku}</td>
                <td>{stock.store?.name}</td>
                <td>{stock.store?.location}</td>
                <td>{stock.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
