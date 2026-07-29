import { Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";

import PrivateRoute from "./PrivateRoute";
import Products from "../pages/Products";
import Stores from "../pages/Stores";
import Stocks from "../pages/Stocks";
import Transfer from "../pages/Transfer";
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="/products"
        element={
          <PrivateRoute>
            <Products />
          </PrivateRoute>
        }
      />
      <Route
        path="/stores"
        element={
          <PrivateRoute>
            <Stores />
          </PrivateRoute>
        }
      />
      <Route
        path="/stocks"
        element={
          <PrivateRoute>
            <Stocks />
          </PrivateRoute>
        }
      />
      <Route
        path="/transfer"
        element={
          <PrivateRoute adminOnly>
            <Transfer />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}
