import React, { useContext } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import {
  HiOutlineSquares2X2,
  HiOutlineCube,
  HiOutlineBuildingStorefront,
  HiOutlineChartBar,
  HiOutlineArrowsRightLeft,
  HiPlus,
  HiOutlineCog6Tooth,
  HiOutlineQuestionMarkCircle,
} from "react-icons/hi2";

export default function Sidebar({
  brandTitle = "StockFlow Pro",
  brandSubtitle = "Enterprise Logistics",
  activePath,
  onNewTransfer,
  onNavigate,
  className = "",
  items,
  bottomItems,
}) {
  const { user } = useContext(AuthContext);
  const isAdmin = user?.role === "admin";
  const location = useLocation();
  const navigate = useNavigate();

  const currentPath = activePath || location.pathname;

  const defaultNavItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      path: "/dashboard",
      icon: HiOutlineSquares2X2,
    },
    {
      id: "products",
      label: "Products",
      path: "/products",
      icon: HiOutlineCube,
    },
    {
      id: "stores",
      label: "Stores",
      path: "/stores",
      icon: HiOutlineBuildingStorefront,
    },
    {
      id: "stocks",
      label: "Stocks",
      path: "/stocks",
      icon: HiOutlineChartBar,
    },
    {
      id: "transfer",
      label: "Transfer",
      path: "/transfer",
      icon: HiOutlineArrowsRightLeft,
    },
  ];

  const defaultBottomItems = [
    {
      id: "settings",
      label: "Settings",
      path: "/settings",
      icon: HiOutlineCog6Tooth,
    },
    {
      id: "support",
      label: "Support",
      path: "/support",
      icon: HiOutlineQuestionMarkCircle,
    },
  ];

  const rawNavItems = items || defaultNavItems;
  const navItems = rawNavItems.filter((item) => {
    if (item.id === "transfer" || item.path === "/transfer") {
      return isAdmin;
    }
    return true;
  });
  const secondaryItems = bottomItems || defaultBottomItems;

  const handleNewTransferClick = () => {
    if (onNewTransfer) {
      onNewTransfer();
    } else {
      navigate("/transfer");
    }
  };

  const handleItemClick = (item, e) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(item);
    }
  };

  return (
    <aside
      className={`w-64 shrink-0 h-screen bg-white border-r border-slate-200 flex flex-col justify-between select-none relative z-10 ${className}`}
    >
      {/* Top Section */}
      <div className="flex flex-col flex-1 min-h-0">
        {/* Brand Header */}
        <div className="px-6 pt-6 pb-5 border-b border-slate-100">
          <h1 className="text-xl font-bold text-slate-900 tracking-tight leading-tight m-0">
            {brandTitle}
          </h1>
          <p className="text-xs text-slate-400 font-normal mt-0.5 m-0">
            {brandSubtitle}
          </p>
        </div>

        {/* Main Navigation Links */}
        <div className="py-4 flex-1 overflow-y-auto">
          <nav className="px-3.5 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                currentPath === item.path ||
                (item.path !== "/" && item.path !== "/dashboard" && currentPath.startsWith(item.path));

              return (
                <NavLink
                  key={item.id || item.path}
                  to={item.path}
                  onClick={(e) => handleItemClick(item, e)}
                  className={`flex items-center gap-3.5 px-3.5 py-2.5 rounded-lg font-medium text-sm transition-all duration-150 no-underline ${
                    isActive
                      ? "bg-blue-600 !text-white shadow-sm font-semibold"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  <Icon
                    className={`text-lg shrink-0 ${
                      isActive ? "text-white" : "text-slate-500"
                    }`}
                  />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Action Button: + New Transfer (Admin Only) */}
        {isAdmin && (
          <>
            <div className="px-3.5 pt-2 pb-2">
              <button
                type="button"
                onClick={handleNewTransferClick}
                className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-medium text-sm py-2.5 px-4 rounded-lg shadow-sm transition-colors cursor-pointer border-0"
              >
                <HiPlus className="text-base" />
                <span>New Transfer</span>
              </button>
            </div>

            {/* Divider */}
            <div className="px-3.5 py-2">
              <div className="border-t border-slate-200"></div>
            </div>
          </>
        )}

        {/* Bottom Navigation Links */}
        <div className="px-3.5 pb-6 space-y-1.5">
          {secondaryItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPath === item.path;

            return (
              <NavLink
                key={item.id || item.path}
                to={item.path}
                onClick={(e) => handleItemClick(item, e)}
                className={`flex items-center gap-3.5 px-3.5 py-2.5 rounded-lg font-medium text-sm transition-all duration-150 no-underline ${
                  isActive
                    ? "bg-blue-600 !text-white shadow-sm font-semibold"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                <Icon
                  className={`text-lg shrink-0 ${
                    isActive ? "text-white" : "text-slate-500"
                  }`}
                />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
