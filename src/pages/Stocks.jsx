import { useContext, useEffect, useState } from "react";
import Layout from "../components/Layout";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import toast from "react-hot-toast";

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
    try {
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchStores = async () => {
    try {
      const res = await API.get("/stores");
      setStores(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchStocks = async () => {
    try {
      const url = threshold ? `/stocks?threshold=${threshold}` : "/stocks";
      const res = await API.get(url);
      setStocks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const createStock = async (e) => {
    e.preventDefault();
    try {
      await API.post("/stocks", {
        ...stockForm,
        quantity: Number(stockForm.quantity),
      });
      toast.success("Stock created successfully!");
      setStockForm({ productId: "", storeId: "", quantity: "" });
      fetchStocks();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create stock");
    }
  };

  const adjustStock = async (e) => {
    e.preventDefault();
    try {
      await API.patch("/stocks/adjust", {
        ...adjustForm,
        quantity: Number(adjustForm.quantity),
      });
      toast.success("Stock adjusted successfully!");
      setAdjustForm({ productId: "", storeId: "", quantity: "" });
      fetchStocks();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to adjust stock");
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 m-0">Stock Inventory</h1>
          <p className="text-slate-500 text-sm m-0">Monitor and adjust stock quantities across store locations.</p>
        </div>

        {user?.role === "admin" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Create Stock Card */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-base font-bold text-slate-800 m-0">Create Initial Stock</h3>
              <form onSubmit={createStock} className="space-y-3">
                <select
                  value={stockForm.productId}
                  onChange={(e) => setStockForm({ ...stockForm, productId: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:border-blue-500"
                  required
                >
                  <option value="">Select Product</option>
                  {products.map((product) => (
                    <option key={product._id} value={product._id}>
                      {product.name} ({product.sku})
                    </option>
                  ))}
                </select>

                <select
                  value={stockForm.storeId}
                  onChange={(e) => setStockForm({ ...stockForm, storeId: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:border-blue-500"
                  required
                >
                  <option value="">Select Store</option>
                  {stores.map((store) => (
                    <option key={store._id} value={store._id}>
                      {store.name}
                    </option>
                  ))}
                </select>

                <input
                  type="number"
                  placeholder="Initial Quantity"
                  value={stockForm.quantity}
                  onChange={(e) => setStockForm({ ...stockForm, quantity: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                  required
                />

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm py-2 px-4 rounded-lg border-0 cursor-pointer transition-colors"
                >
                  Create Stock
                </button>
              </form>
            </div>

            {/* Adjust Stock Card */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-base font-bold text-slate-800 m-0">Adjust Stock Count</h3>
              <form onSubmit={adjustStock} className="space-y-3">
                <select
                  value={adjustForm.productId}
                  onChange={(e) => setAdjustForm({ ...adjustForm, productId: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:border-blue-500"
                  required
                >
                  <option value="">Select Product</option>
                  {products.map((product) => (
                    <option key={product._id} value={product._id}>
                      {product.name} ({product.sku})
                    </option>
                  ))}
                </select>

                <select
                  value={adjustForm.storeId}
                  onChange={(e) => setAdjustForm({ ...adjustForm, storeId: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:border-blue-500"
                  required
                >
                  <option value="">Select Store</option>
                  {stores.map((store) => (
                    <option key={store._id} value={store._id}>
                      {store.name}
                    </option>
                  ))}
                </select>

                <input
                  type="number"
                  placeholder="Delta adjustment (+50 or -20)"
                  value={adjustForm.quantity}
                  onChange={(e) => setAdjustForm({ ...adjustForm, quantity: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                  required
                />

                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm py-2 px-4 rounded-lg border-0 cursor-pointer transition-colors"
                >
                  Adjust Stock
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Low Stock Filter Toolbar */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap items-center gap-3">
          <span className="text-sm font-semibold text-slate-700">Filter Threshold:</span>
          <input
            type="number"
            placeholder="Low stock quantity"
            value={threshold}
            onChange={(e) => setThreshold(e.target.value)}
            className="px-3 py-1.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-blue-500 w-44"
          />
          <button
            onClick={fetchStocks}
            className="bg-slate-800 hover:bg-slate-900 text-white text-sm font-medium py-1.5 px-4 rounded-lg border-0 cursor-pointer transition-colors"
          >
            Apply Filter
          </button>
        </div>

        {/* Stock Table */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                <th className="px-6 py-3.5">Product</th>
                <th className="px-6 py-3.5">SKU</th>
                <th className="px-6 py-3.5">Store</th>
                <th className="px-6 py-3.5">Location</th>
                <th className="px-6 py-3.5">Quantity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {stocks.length > 0 ? (
                stocks.map((stock) => (
                  <tr key={stock._id || stock.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-900">{stock.product?.name || "-"}</td>
                    <td className="px-6 py-4 text-slate-600 font-mono text-xs">{stock.product?.sku || "-"}</td>
                    <td className="px-6 py-4 text-slate-800 font-medium">{stock.store?.name || "-"}</td>
                    <td className="px-6 py-4 text-slate-600">{stock.store?.location || "-"}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full font-semibold text-xs ${
                        stock.quantity < 10 ? "bg-red-100 text-red-700" : "bg-emerald-100 text-emerald-700"
                      }`}>
                        {stock.quantity} units
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="px-6 py-8 text-center text-slate-400">
                    No stock records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
