import { createBrowserRouter } from "react-router";

import RootLayout from "../layouts/RootLayout";
import AuthLayout from "../layouts/AuthLayout";
import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import Login from "../pages/Authentication/Login";
import Register from "../pages/Authentication/Register";
import Orders from "../pages/Orders/Orders";
import CustomerRoute from "./CustomerRoute";
import AdminRoute from "./AdminRoute";
import Products from "../pages/Products/Products";
import AdminDashboard from "../pages/Admin/AdminDashboard";
import ManageProducts from "../pages/Admin/ManageProducts";
import AddProduct from "../pages/Admin/AddProduct";
import ProductDetails from "../pages/ProductDetails/ProductDetails";
import PrivateRoute from "./PrivateRoute";
import CartPage from "../pages/CartPage/CartPage";
import Payment from "../pages/Payment/Payment";

export const router = createBrowserRouter([
  // =========================
  // PUBLIC PAGES + LAYOUT
  // =========================
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "products", Component: Products },
      {
        path: "products/:id",
        element: (
          <PrivateRoute>
            <ProductDetails />
          </PrivateRoute>
        ),
      },
      { path: "cart", Component: CartPage },

      // Orders (customers only)
      {
        path: "orders",
        element: (
          <CustomerRoute>
            <Orders />
          </CustomerRoute>
        ),
      },
      {
        path: "checkout/:productID",
        Component: Payment,
      }
    ],
  },

  // =========================
  // AUTH PAGES (LOGIN / REGISTER)
  // =========================
  {
    path: "/",
    Component: AuthLayout,
    children: [
      { path: "login", Component: Login },
      { path: "register", Component: Register },
    ],
  },

  // =========================
  // ADMIN ROUTES
  // =========================
  {
    path: "/admin",
    Component: RootLayout, // Optional: use admin-specific layout if you want later
    children: [
      {
        path: "dashboard",
        element: (
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        ),
      },
      {
        path: "products",
        element: (
          <AdminRoute>
            <ManageProducts />
          </AdminRoute>
        ),
      },
      {
        path: "create-product",
        element: (
          <AdminRoute>
            <AddProduct />
          </AdminRoute>
        ),
      },
    ],
  },
]);
