// import { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import API from "../api/axios";

// export default function Register() {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     role: "Shopper",
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       await API.post("/auth/register", formData);

//       alert("Registration Successful");

//       navigate("/");
//     } catch (err) {
//       alert(err.response?.data?.message || "Registration Failed");
//     }
//   };

//   return (
//     <div style={{ maxWidth: "400px", margin: "50px auto" }}>
//       <h2>Register</h2>

//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           name="name"
//           placeholder="Name"
//           value={formData.name}
//           onChange={handleChange}
//         />

//         <br />
//         <br />

//         <input
//           type="email"
//           name="email"
//           placeholder="Email"
//           value={formData.email}
//           onChange={handleChange}
//         />

//         <br />
//         <br />

//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           value={formData.password}
//           onChange={handleChange}
//         />

//         <br />
//         <br />

//         <select name="role" value={formData.role} onChange={handleChange}>
//           <option value="shopper">Shopper</option>

//           <option value="admin">Admin</option>
//         </select>

//         <br />
//         <br />

//         <button type="submit">Register</button>
//       </form>

//       <br />

//       <Link to="/">Login</Link>
//     </div>
//   );
// }



import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/axios";
import {
  HiOutlineEnvelope,
  HiOutlineLockClosed,
  HiOutlineBuildingStorefront,
  HiOutlineArrowRight,
} from "react-icons/hi2";
export default function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "Shopper",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/auth/register", formData);

      alert("Registration Successful");

      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "Registration Failed");
    }
  };

  return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 sm:p-6 relative overflow-hidden font-sans">
      {/* Background Decorative Blur Gradients */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-600/30 rounded-full blur-3xl pointer-events-none"></div>
    <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-100 p-8 sm:p-10 relative z-10">
      {/* header */}
 <div className="text-center">
  <div className="w-14 h-14 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center text-white text-2xl mx-auto p-3 shadow-lg shadow-blue-500/30"><HiOutlineBuildingStorefront /></div>
 <h2 className="text-2xl font-bold text-slate-900 tracking-tight m-0">Register</h2>
 </div>
      

      <form onSubmit={handleSubmit}>
        <div >
          <label className="text-sm font-semibold tracking-wider text-slate-700 uppercase mb-2">Name</label>
          <div className="relative flex items-center"><HiOutlineEnvelope className="absolute left-3.5 text-slate-400 text-lg pointer-events-none "/>
          <input
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
          required
                          // className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
          
          />
          </div>
          </div>
      
     

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />

        <br />
        <br />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        />

        <br />
        <br />

        <select name="role" value={formData.role} onChange={handleChange}>
          <option value="shopper">Shopper</option>

          <option value="admin">Admin</option>
        </select>

        <br />
        <br />

        <button type="submit">Register</button>
      </form>

      <br />

      <Link to="/">Login</Link>
   
    </div>
     </div>
  );
}
