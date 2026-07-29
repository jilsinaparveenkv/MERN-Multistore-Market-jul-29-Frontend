import { useContext, useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";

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
    const res = await API.get("/stores");
    setStores(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/stores", formData);

      setFormData({
        name: "",
        location: "",
      });

      fetchStores();
    } catch (err) {
      alert(err.response?.data?.message);
    }
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <h2>Stores</h2>

        {user?.role === "admin" && (
          <>
            <form onSubmit={handleSubmit}>
              <input
                placeholder="Store Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    name: e.target.value,
                  })
                }
              />

              <br />
              <br />

              <input
                placeholder="Location"
                value={formData.location}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    location: e.target.value,
                  })
                }
              />

              <br />
              <br />

              <button>Create Store</button>
            </form>

            <hr />
          </>
        )}

        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Name</th>
              <th>Location</th>
            </tr>
          </thead>

          <tbody>
            {stores.map((store) => (
              <tr key={store._id}>
                <td>{store.name}</td>
                <td>{store.location}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
