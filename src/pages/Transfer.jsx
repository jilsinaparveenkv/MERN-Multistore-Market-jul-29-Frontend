import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import API from "../api/axios";
import toast from "react-hot-toast";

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

  const handleTransfer = async (e) => {
    e.preventDefault();

    if (formData.sourceStoreId === formData.destinationStoreId) {
      toast.error("Source and Destination store cannot be the same.");
      return;
    }

    try {
      await API.post("/stocks/transfer", {
        ...formData,
        quantity: Number(formData.quantity),
      });

      toast.success("Stock transferred successfully!");

      setFormData({
        productId: "",
        sourceStoreId: "",
        destinationStoreId: "",
        quantity: "",
      });
    } catch (err) {
      toast.error(err.response?.data?.message || "Transfer Failed");
    }
  };

  return (
    <Layout>
      <div className="max-w-2xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 m-0">Stock Transfer</h1>
          <p className="text-slate-500 text-sm m-0">Transfer inventory items between different store locations.</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <form onSubmit={handleTransfer} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Select Product</label>
              <select
                value={formData.productId}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    productId: e.target.value,
                  })
                }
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
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Source Store</label>
                <select
                  value={formData.sourceStoreId}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      sourceStoreId: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:border-blue-500"
                  required
                >
                  <option value="">Source Store</option>
                  {stores.map((store) => (
                    <option key={store._id} value={store._id}>
                      {store.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Destination Store</label>
                <select
                  value={formData.destinationStoreId}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      destinationStoreId: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:border-blue-500"
                  required
                >
                  <option value="">Destination Store</option>
                  {stores.map((store) => (
                    <option key={store._id} value={store._id}>
                      {store.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Transfer Quantity</label>
              <input
                type="number"
                placeholder="Quantity to transfer"
                value={formData.quantity}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    quantity: e.target.value,
                  })
                }
                className="w-full px-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                min="1"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm py-2.5 px-4 rounded-lg shadow-sm border-0 cursor-pointer transition-colors"
            >
              Execute Stock Transfer
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
}
