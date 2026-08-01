import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import Sidebar from "../components/Sidebar";
import { useNavigate } from "react-router-dom";
import {
  HiOutlineArrowRightOnRectangle,
  HiOutlineCube,
  HiOutlineBuildingStorefront,
  HiOutlineChartBar,
  HiOutlineArrowsRightLeft,
} from "react-icons/hi2";

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <div className="flex h-screen bg-slate-100/80 overflow-hidden font-sans text-slate-800">
      {/* Reusable Sidebar Component */}
      <Sidebar onNewTransfer={() => navigate("/transfer")} />

      {/* Main Dashboard Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200/80 px-6 md:px-8 flex items-center justify-between shrink-0 shadow-xs">
          <div>
            <h1 className="text-xl font-bold text-slate-900 m-0">{user?.role || "User"} Dashboard</h1>
          </div>

          <div className="flex items-center gap-4">
            {user && (
              <div className="flex items-center gap-3 bg-slate-100 py-1.5 px-3 rounded-full">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                  {user.name ? user.name.charAt(0).toUpperCase() : "A"}
                </div>
                <div className="text-xs">
                  <p className="font-semibold text-slate-800 leading-tight m-0">
                    {user.name}
                  </p>
                  <p className="text-slate-500 capitalize leading-tight m-0">
                    {user.role}
                  </p>
                </div>
              </div>
            )}

            <button
              onClick={logout}
              className="flex items-center gap-1.5 text-xs text-red-600 hover:text-red-700 hover:bg-red-50 py-2 px-3 rounded-lg font-medium transition-colors border-0 cursor-pointer"
            >
              <HiOutlineArrowRightOnRectangle className="text-base" />
              <span>Logout</span>
            </button>
          </div>
        </header>

        {/* Dashboard Main Content Body */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
          {/* Welcome Banner */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl p-6 text-white shadow-md">
            <h2 className="text-2xl font-bold m-0 text-white">Welcome back, {user?.name || "User"}!</h2>
            <p className="text-blue-100 text-sm mt-1 m-0">
              Logged in as <span className="font-semibold uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded text-xs">{user?.role || "User"}</span>.{" "}
              {user?.role === "admin"
                ? "Monitor store stocks, manage inventory, and execute transfer requests."
                : "Browse product catalog, view store locations, and check stock availability."}
            </p>
          </div>

          {/* Quick Stats Grid */}
          <div className={`grid grid-cols-1 sm:grid-cols-2 ${user?.role === "admin" ? "lg:grid-cols-4" : "lg:grid-cols-3"} gap-5`}>
            <div
              onClick={() => navigate("/products")}
              className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4 cursor-pointer hover:border-blue-300 hover:shadow transition-all"
            >
              <div className="p-3 bg-blue-50 text-blue-600 rounded-lg text-2xl">
                <HiOutlineCube />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase m-0">Products</p>
                <h3 className="text-xl font-bold text-slate-900 m-0 mt-0.5">Manage Items</h3>
              </div>
            </div>

            <div
              onClick={() => navigate("/stores")}
              className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4 cursor-pointer hover:border-emerald-300 hover:shadow transition-all"
            >
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg text-2xl">
                <HiOutlineBuildingStorefront />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase m-0">Stores</p>
                <h3 className="text-xl font-bold text-slate-900 m-0 mt-0.5">Multi Outlets</h3>
              </div>
            </div>

            <div
              onClick={() => navigate("/stocks")}
              className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4 cursor-pointer hover:border-amber-300 hover:shadow transition-all"
            >
              <div className="p-3 bg-amber-50 text-amber-600 rounded-lg text-2xl">
                <HiOutlineChartBar />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase m-0">Stock Level</p>
                <h3 className="text-xl font-bold text-slate-900 m-0 mt-0.5">Real-time Count</h3>
              </div>
            </div>

            {user?.role === "admin" && (
              <div
                onClick={() => navigate("/transfer")}
                className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4 cursor-pointer hover:border-purple-300 hover:shadow transition-all"
              >
                <div className="p-3 bg-purple-50 text-purple-600 rounded-lg text-2xl">
                  <HiOutlineArrowsRightLeft />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase m-0">Transfers</p>
                  <h3 className="text-xl font-bold text-slate-900 m-0 mt-0.5">Movement Log</h3>
                </div>
              </div>
            )}
          </div>

          {/* Admin Features Section */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-4 m-0">
              {user?.role === "admin" ? "Admin Control Panel" : "Shopper Panel"}
            </h3>

            {user?.role === "admin" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div
                  onClick={() => navigate("/products")}
                  className="p-4 rounded-lg border border-slate-200 hover:border-blue-500 hover:shadow-md transition-all cursor-pointer bg-slate-50 hover:bg-white"
                >
                  <h4 className="font-semibold text-slate-800 m-0">Create & Manage Products</h4>
                  <p className="text-xs text-slate-500 mt-1 m-0">Add new product items, update SKUs and catalog details.</p>
                </div>

                <div
                  onClick={() => navigate("/stores")}
                  className="p-4 rounded-lg border border-slate-200 hover:border-blue-500 hover:shadow-md transition-all cursor-pointer bg-slate-50 hover:bg-white"
                >
                  <h4 className="font-semibold text-slate-800 m-0">Create & Manage Stores</h4>
                  <p className="text-xs text-slate-500 mt-1 m-0">Setup store locations and warehouse distribution hubs.</p>
                </div>

                <div
                  onClick={() => navigate("/stocks")}
                  className="p-4 rounded-lg border border-slate-200 hover:border-blue-500 hover:shadow-md transition-all cursor-pointer bg-slate-50 hover:bg-white"
                >
                  <h4 className="font-semibold text-slate-800 m-0">Adjust Inventory Stocks</h4>
                  <p className="text-xs text-slate-500 mt-1 m-0">Update stock counts across multiple store locations.</p>
                </div>

                <div
                  onClick={() => navigate("/transfer")}
                  className="p-4 rounded-lg border border-slate-200 hover:border-blue-500 hover:shadow-md transition-all cursor-pointer bg-slate-50 hover:bg-white"
                >
                  <h4 className="font-semibold text-slate-800 m-0">Stock Transfers</h4>
                  <p className="text-xs text-slate-500 mt-1 m-0">Initiate and authorize inventory movements between stores.</p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div
                  onClick={() => navigate("/products")}
                  className="p-4 rounded-lg border border-slate-200 hover:border-blue-500 transition-all cursor-pointer bg-slate-50"
                >
                  <h4 className="font-semibold text-slate-800 m-0">View Products</h4>
                  <p className="text-xs text-slate-500 mt-1 m-0">Browse full inventory product catalog.</p>
                </div>

                <div
                  onClick={() => navigate("/stocks")}
                  className="p-4 rounded-lg border border-slate-200 hover:border-blue-500 transition-all cursor-pointer bg-slate-50"
                >
                  <h4 className="font-semibold text-slate-800 m-0">View Store Stock</h4>
                  <p className="text-xs text-slate-500 mt-1 m-0">Check available stock levels in stores.</p>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}