import { useContext, useEffect, useState } from "react";
import Layout from "../components/Layout";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function Stores() {
  const { user } = useContext(AuthContext);
  const [stores, setStores] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    location: "",
  });

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {
    try {
      const res = await API.get("/stores");
      setStores(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load stores");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/stores", formData);
      toast.success("Store created successfully!");
      setFormData({ name: "", location: "" });
      fetchStores();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create store");
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 m-0">Store Outlets</h1>
          <p className="text-slate-500 text-sm m-0">Manage multi-store locations and warehouse hubs.</p>
        </div>

        {user?.role === "admin" && (
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-base font-bold text-slate-800 mb-4 m-0">Add New Store Location</h3>
            <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-4">
              <input
                placeholder="Store Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="px-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-blue-500 min-w-[220px]"
                required
              />
              <input
                placeholder="Location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="px-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-blue-500 min-w-[220px]"
                required
              />
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm py-2 px-5 rounded-lg border-0 cursor-pointer transition-colors"
              >
                Create Store
              </button>
            </form>
          </div>
        )}

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                <th className="px-6 py-3.5">Store Name</th>
                <th className="px-6 py-3.5">Location</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {stores.length > 0 ? (
                stores.map((store) => (
                  <tr key={store._id || store.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-900">{store.name}</td>
                    <td className="px-6 py-4 text-slate-600">{store.location}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="2" className="px-6 py-8 text-center text-slate-400">
                    No store outlets found.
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
