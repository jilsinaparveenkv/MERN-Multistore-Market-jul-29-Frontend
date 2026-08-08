import React, { useContext } from "react";
import Sidebar from "./Sidebar";
import { AuthContext } from "../context/AuthContext";
import { HiOutlineArrowRightOnRectangle } from "react-icons/hi2";
import { useNavigate } from "react-router-dom";

export default function Layout({ children, brandTitle, brandSubtitle, onNewTransfer }) {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleNewTransfer = onNewTransfer || (() => navigate("/transfer"));

  return (
    <div className="flex h-screen bg-slate-100/80 overflow-hidden font-sans text-slate-800">
      {/* Sidebar Component */}
      <Sidebar
        brandTitle={brandTitle}
        brandSubtitle={brandSubtitle}
        onNewTransfer={handleNewTransfer}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200/80 px-6 md:px-8 flex items-center justify-between shrink-0 shadow-xs">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-bold text-slate-800 m-0">
              Welcome {user.name} {" "} {user.role} Portal
            </h2>
          </div>

          <div className="flex items-center gap-4">
            {user && (
              <div className="flex items-center gap-3 bg-slate-100 py-1.5 px-3 rounded-full">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                  {user.name ? user.name.charAt(0).toUpperCase() : "U"}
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

            {logout && (
              <button
                onClick={logout}
                className="flex items-center gap-1.5 text-xs text-red-600 hover:text-red-700 hover:bg-red-50 py-2 px-3 rounded-lg font-medium transition-colors border-0 cursor-pointer"
              >
                <HiOutlineArrowRightOnRectangle className="text-base" />
                <span>Logout</span>
              </button>
            )}
          </div>
        </header>

        {/* Dynamic Page View */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
          {children}
        </main>
      </div>
    </div>
  );
}
